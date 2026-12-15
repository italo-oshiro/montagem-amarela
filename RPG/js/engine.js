/* ==========================================================================
   engine.js — Motor do RPG, Rolagem d20, Sanidade na UI e Save Local
   ========================================================================== */

(function () {
  const SAVE_KEY = "montagem_amarela_save_v1";
  const { ARCHETYPES, ITEMS, CLUES, SCENES, ATTR_LABELS } = window.StoryData;

  let selectedArchetypeId = ARCHETYPES[0].id;
  let selectedBonusAttr = "per";
  let glitchTimer = null;
  let pendingNextScene = null;

  let state = null;

  // Referências DOM
  const $ = (id) => document.getElementById(id);

  const screenSetup = $("screen-setup");
  const screenGame = $("screen-game");
  const archetypeList = $("archetype-list");
  const bonusAttrList = $("bonus-attr-list");
  const inputPlayerName = $("input-player-name");

  const sceneAct = $("scene-act");
  const sceneLocation = $("scene-location");
  const sceneText = $("scene-text");
  const feedbackBanner = $("feedback-banner");
  const choicesContainer = $("choices-container");
  const endingPanel = $("ending-panel");
  const endingBadge = $("ending-badge");
  const endingTitle = $("ending-title");
  const endingStats = $("ending-stats");

  const sheetName = $("sheet-name");
  const sheetArchetype = $("sheet-archetype");
  const hpBar = $("hp-bar");
  const hpValue = $("hp-value");
  const sanityBar = $("sanity-bar");
  const sanityValue = $("sanity-value");
  const sanityStateLabel = $("sanity-state-label");

  const listItems = $("list-items");
  const listClues = $("list-clues");
  const countItems = $("count-items");
  const countClues = $("count-clues");
  const rollHistoryEl = $("roll-history");

  // Modais
  const modalDice = $("modal-dice");
  const diceCheckLabel = $("dice-check-label");
  const diceTitle = $("dice-title");
  const diceVisual = $("dice-visual");
  const diceNumber = $("dice-number");
  const diceBreakdown = $("dice-breakdown");
  const diceOutcome = $("dice-outcome");
  const btnDiceContinue = $("btn-dice-continue");

  const modalInspect = $("modal-inspect");
  const inspectType = $("inspect-type");
  const inspectTitle = $("inspect-title");
  const inspectDesc = $("inspect-desc");
  const inspectEffect = $("inspect-effect");

  const modalConfirm = $("modal-confirm");

  /* ========================================================================
     INICIALIZAÇÃO
     ======================================================================== */
  function init() {
    renderSetupOptions();
    bindEvents();

    const saved = loadState();
    if (saved && saved.currentScene && SCENES[saved.currentScene]) {
      state = saved;
      if (!state.flags) state.flags = {};
      showGameScreen();
      renderAll();
    } else {
      showSetupScreen();
    }
  }

  function renderSetupOptions() {
    archetypeList.innerHTML = "";
    ARCHETYPES.forEach((arch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `archetype-card${arch.id === selectedArchetypeId ? " selected" : ""}`;
      btn.innerHTML = `
        <div class="archetype-name">${arch.name}</div>
        <div class="archetype-desc">${arch.desc}</div>
        <div class="archetype-item">Item inicial: ${ITEMS[arch.startItem].name}</div>
        <div class="archetype-stats">
          RAZ +${arch.stats.raz} · PER +${arch.stats.per} · VON +${arch.stats.von} · FIS +${arch.stats.fis}<br>
          Vida ${arch.maxHp} · Sanidade ${arch.maxSanity}
        </div>
      `;
      btn.addEventListener("click", () => {
        window.GameAudio.playClick();
        selectedArchetypeId = arch.id;
        renderSetupOptions();
      });
      archetypeList.appendChild(btn);
    });

    bonusAttrList.innerHTML = "";
    Object.entries(ATTR_LABELS).forEach(([key, label]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `bonus-btn${key === selectedBonusAttr ? " selected" : ""}`;
      btn.textContent = `${label} (+1)`;
      btn.addEventListener("click", () => {
        window.GameAudio.playClick();
        selectedBonusAttr = key;
        renderSetupOptions();
      });
      bonusAttrList.appendChild(btn);
    });
  }

  function bindEvents() {
    $("btn-start-game").addEventListener("click", startNewGame);
    $("btn-play-again").addEventListener("click", () => {
      window.GameAudio.playClick();
      clearSave();
      showSetupScreen();
    });

    $("btn-audio").addEventListener("click", () => {
      const muted = window.GameAudio.toggleMute();
      $("audio-label").textContent = muted ? "Som: Mudo" : "Som: Ligado";
      $("btn-audio").setAttribute("aria-pressed", String(muted));
    });

    $("btn-restart").addEventListener("click", () => {
      window.GameAudio.playClick();
      modalConfirm.classList.remove("hidden");
    });

    $("btn-confirm-cancel").addEventListener("click", () => {
      window.GameAudio.playClick();
      modalConfirm.classList.add("hidden");
    });

    $("btn-confirm-ok").addEventListener("click", () => {
      window.GameAudio.playClick();
      modalConfirm.classList.add("hidden");
      clearSave();
      showSetupScreen();
    });

    $("tab-items").addEventListener("click", () => switchTab("items"));
    $("tab-clues").addEventListener("click", () => switchTab("clues"));

    $("btn-inspect-close").addEventListener("click", () => {
      window.GameAudio.playClick();
      modalInspect.classList.add("hidden");
    });

    btnDiceContinue.addEventListener("click", () => {
      window.GameAudio.playClick();
      modalDice.classList.add("hidden");
      if (pendingNextScene) {
        const next = pendingNextScene;
        pendingNextScene = null;
        goToScene(next, true);
      }
    });
  }

  /* ========================================================================
     FLUXO DE TELAS E SAVE
     ======================================================================== */
  function showSetupScreen() {
    screenSetup.classList.remove("hidden");
    screenGame.classList.add("hidden");
    document.body.className = "sanity-high";
    if (glitchTimer) clearInterval(glitchTimer);
  }

  function showGameScreen() {
    screenSetup.classList.add("hidden");
    screenGame.classList.remove("hidden");
  }

  function startNewGame() {
    window.GameAudio.unlock();
    window.GameAudio.playClick();

    const arch = ARCHETYPES.find((a) => a.id === selectedArchetypeId) || ARCHETYPES[0];
    const name = inputPlayerName.value.trim() || "Artur Mendes";

    const stats = { ...arch.stats };
    stats[selectedBonusAttr] += 1;

    state = {
      name,
      archetypeName: arch.name,
      stats,
      hp: arch.maxHp,
      maxHp: arch.maxHp,
      sanity: arch.maxSanity,
      maxSanity: arch.maxSanity,
      items: [arch.startItem],
      clues: [],
      flags: {},
      rollHistory: [],
      currentScene: "intro_entrada",
      lastFeedback: null,
      lastFeedbackDanger: false
    };

    saveState();
    showGameScreen();
    renderAll();
  }

  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignora se localStorage estiver bloqueado
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function clearSave() {
    state = null;
    try {
      localStorage.removeItem(SAVE_KEY);
    } catch (_) {}
  }

  /* ========================================================================
     NAVEGAÇÃO DE CENAS E EFEITOS
     ======================================================================== */
  function goToScene(sceneId, applyEffects = true) {
    const scene = SCENES[sceneId];
    if (!scene) return;

    state.currentScene = sceneId;
    state.lastFeedback = null;
    state.lastFeedbackDanger = false;

    if (applyEffects && scene.onEnter) {
      const fx = scene.onEnter;

      if (typeof fx.hp === "number") {
        state.hp = Math.max(0, Math.min(state.maxHp, state.hp + fx.hp));
        if (fx.hp < 0) state.lastFeedbackDanger = true;
      }

      if (typeof fx.sanity === "number") {
        state.sanity = Math.max(0, Math.min(state.maxSanity, state.sanity + fx.sanity));
        if (fx.sanity < 0) state.lastFeedbackDanger = true;
      }

      if (fx.addItem) {
        const toAdd = Array.isArray(fx.addItem) ? fx.addItem : [fx.addItem];
        toAdd.forEach((id) => {
          if (ITEMS[id] && !state.items.includes(id)) state.items.push(id);
        });
      }

      if (fx.addClue) {
        const toAdd = Array.isArray(fx.addClue) ? fx.addClue : [fx.addClue];
        toAdd.forEach((id) => {
          if (CLUES[id] && !state.clues.includes(id)) state.clues.push(id);
        });
      }

      if (fx.setFlag) {
        const toSet = Array.isArray(fx.setFlag) ? fx.setFlag : [fx.setFlag];
        if (!state.flags) state.flags = {};
        toSet.forEach((flag) => {
          state.flags[flag] = true;
        });
      }

      if (fx.feedback) {
        state.lastFeedback = fx.feedback;
      }
    }

    // Gatilhos automáticos de derrota (Vida = 0 ou Sanidade = 0)
    if (state.sanity <= 0 && sceneId !== "final_loucura") {
      state.sanity = 0;
      state.currentScene = "final_loucura";
      state.lastFeedback = "Sua Sanidade chegou a 0. Carcosa reclama sua mente.";
      state.lastFeedbackDanger = true;
    } else if (state.hp <= 0 && sceneId !== "final_ruim") {
      state.hp = 0;
      state.currentScene = "final_ruim";
      state.lastFeedback = "Sua Vida chegou a 0 nos bastidores do teatro.";
      state.lastFeedbackDanger = true;
    }

    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ========================================================================
     RENDERIZAÇÃO COMPLETA E EFEITOS DE SANIDADE
     ======================================================================== */
  function renderAll() {
    renderSheet();
    renderInventory();
    renderRollHistory();
    renderScene();
    applySanityEffects();
  }

  function renderSheet() {
    sheetName.textContent = state.name;
    sheetArchetype.textContent = state.archetypeName;

    const hpPct = Math.round((state.hp / state.maxHp) * 100);
    hpBar.style.width = `${hpPct}%`;
    hpValue.textContent = `${state.hp} / ${state.maxHp}`;

    const sanPct = Math.round((state.sanity / state.maxSanity) * 100);
    sanityBar.style.width = `${sanPct}%`;
    sanityValue.textContent = `${state.sanity} / ${state.maxSanity}`;

    if (sanPct >= 70) sanityStateLabel.textContent = "Lúcido";
    else if (sanPct >= 35) sanityStateLabel.textContent = "Abalado";
    else if (sanPct > 0) sanityStateLabel.textContent = "Perturbado";
    else sanityStateLabel.textContent = "Perdido";

    $("attr-raz").textContent = `+${state.stats.raz}`;
    $("attr-per").textContent = `+${state.stats.per}`;
    $("attr-von").textContent = `+${state.stats.von}`;
    $("attr-fis").textContent = `+${state.stats.fis}`;
  }

  function renderInventory() {
    countItems.textContent = state.items.length;
    countClues.textContent = state.clues.length;

    listItems.innerHTML = "";
    if (state.items.length === 0) {
      listItems.innerHTML = `<li class="dossier-empty">Nenhum item carregado.</li>`;
    } else {
      state.items.forEach((id) => {
        const item = ITEMS[id];
        if (!item) return;
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dossier-item-btn";
        btn.innerHTML = `<span>${item.name}</span><span class="mono muted">ver</span>`;
        btn.addEventListener("click", () => openInspect("ITEM", item));
        li.appendChild(btn);
        listItems.appendChild(li);
      });
    }

    listClues.innerHTML = "";
    if (state.clues.length === 0) {
      listClues.innerHTML = `<li class="dossier-empty">Nenhuma pista registrada ainda.</li>`;
    } else {
      state.clues.forEach((id) => {
        const clue = CLUES[id];
        if (!clue) return;
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dossier-item-btn";
        btn.innerHTML = `<span>${clue.name}</span><span class="mono muted">ler</span>`;
        btn.addEventListener("click", () => openInspect("PISTA", clue));
        li.appendChild(btn);
        listClues.appendChild(li);
      });
    }
  }

  function renderRollHistory() {
    rollHistoryEl.innerHTML = "";
    if (state.rollHistory.length === 0) {
      rollHistoryEl.innerHTML = `<li class="muted">Nenhuma rolagem realizada ainda.</li>`;
      return;
    }

    state.rollHistory.forEach((entry) => {
      const li = document.createElement("li");
      const cls = entry.ok ? "roll-ok" : "roll-fail";
      li.innerHTML = `<span class="${cls}">[${entry.label}]</span> d20(${entry.raw}) + ${entry.mod} = <strong>${entry.total}</strong> vs CD ${entry.dc}`;
      rollHistoryEl.appendChild(li);
    });
  }

  function renderScene() {
    const scene = SCENES[state.currentScene];
    sceneAct.textContent = scene.act;
    sceneLocation.textContent = scene.location;
    sceneText.innerHTML = scene.text;

    if (state.lastFeedback) {
      feedbackBanner.textContent = state.lastFeedback;
      feedbackBanner.className = `feedback-banner${state.lastFeedbackDanger ? " danger" : ""}`;
    } else {
      feedbackBanner.className = "feedback-banner hidden";
    }

    choicesContainer.innerHTML = "";

    if (scene.ending) {
      const totalClues = Object.keys(CLUES).length;
      endingPanel.classList.remove("hidden");
      endingBadge.textContent = scene.ending.badge;
      endingBadge.className = `ending-badge ${scene.ending.type}`;
      endingTitle.textContent = scene.ending.title;
      endingStats.textContent = `Pistas reunidas: ${state.clues.length}/${totalClues} · Vida final: ${state.hp}/${state.maxHp} · Sanidade final: ${state.sanity}/${state.maxSanity}`;
      return;
    }

    endingPanel.classList.add("hidden");
    const sanRatio = state.sanity / state.maxSanity;
    const flags = state.flags || {};

    scene.choices.forEach((choice) => {
      if (choice.requireItem && !state.items.includes(choice.requireItem)) return;
      if (choice.hideIfItem && state.items.includes(choice.hideIfItem)) return;
      if (choice.requireClues && state.clues.length < choice.requireClues) return;
      if (choice.requireFlag) {
        const reqs = Array.isArray(choice.requireFlag) ? choice.requireFlag : [choice.requireFlag];
        if (reqs.some((f) => !flags[f])) return;
      }
      if (choice.hideIfFlag) {
        const hides = Array.isArray(choice.hideIfFlag) ? choice.hideIfFlag : [choice.hideIfFlag];
        if (hides.some((f) => flags[f])) return;
      }
      if (choice.hallucination && sanRatio > 0.7 && state.currentScene !== "palco_confronto") return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `choice-btn${choice.hallucination ? " hallucination-choice" : ""}`;

      let tagHtml = "";
      if (choice.check) {
        const attrName = ATTR_LABELS[choice.check.attr];
        const hasBonus = choice.check.bonusItem && state.items.includes(choice.check.bonusItem);
        const bonusTxt = hasBonus ? " +2 Item" : "";
        tagHtml = `<span class="choice-tag">${attrName} CD ${choice.check.dc}${bonusTxt}</span>`;
      } else if (choice.tag) {
        tagHtml = `<span class="choice-tag item-tag">${choice.tag}</span>`;
      } else if (choice.requireItem) {
        tagHtml = `<span class="choice-tag item-tag">${ITEMS[choice.requireItem].name}</span>`;
      } else if (choice.requireClues) {
        tagHtml = `<span class="choice-tag item-tag">${choice.requireClues}+ Pistas</span>`;
      }

      btn.innerHTML = `${tagHtml}<span>${choice.label}</span>`;
      btn.addEventListener("click", () => handleChoice(choice));
      choicesContainer.appendChild(btn);
    });
  }

  function applySanityEffects() {
    const ratio = state.sanity / state.maxSanity;
    window.GameAudio.updateSanity(ratio);

    document.body.classList.remove("sanity-high", "sanity-low", "sanity-critical");
    if (ratio >= 0.7) {
      document.body.classList.add("sanity-high");
    } else if (ratio >= 0.35) {
      document.body.classList.add("sanity-low");
    } else {
      document.body.classList.add("sanity-critical");
    }

    if (glitchTimer) {
      clearInterval(glitchTimer);
      glitchTimer = null;
    }

    const glitchWords = Array.from(sceneText.querySelectorAll(".glitch-word"));
    if (glitchWords.length > 0 && ratio < 0.7) {
      glitchWords.forEach((el) => {
        el.dataset.original = el.textContent;
      });

      glitchTimer = setInterval(() => {
        const target = glitchWords[Math.floor(Math.random() * glitchWords.length)];
        if (!target || !target.dataset.glitch) return;
        target.textContent = target.dataset.glitch;
        setTimeout(() => {
          if (target.dataset.original) target.textContent = target.dataset.original;
        }, 550);
      }, ratio < 0.35 ? 2100 : 3800);
    }
  }

  /* ========================================================================
     ESCOLHAS E TESTE DE D20
     ======================================================================== */
  function handleChoice(choice) {
    window.GameAudio.playClick();

    if (choice.setFlag) {
      const toSet = Array.isArray(choice.setFlag) ? choice.setFlag : [choice.setFlag];
      if (!state.flags) state.flags = {};
      toSet.forEach((flag) => {
        state.flags[flag] = true;
      });
    }

    if (!choice.check) {
      goToScene(choice.next, true);
      return;
    }

    openDiceModal(choice);
  }

  function openDiceModal(choice) {
    const { attr, dc, bonusItem, success, fail } = choice.check;
    const attrMod = state.stats[attr] || 0;
    const itemBonus = bonusItem && state.items.includes(bonusItem) ? 2 : 0;
    const totalMod = attrMod + itemBonus;

    diceCheckLabel.textContent = `TESTE DE ${ATTR_LABELS[attr].toUpperCase()} · CD ${dc}`;
    diceTitle.textContent = choice.label;
    diceBreakdown.classList.add("hidden");
    diceOutcome.classList.add("hidden");
    btnDiceContinue.classList.add("hidden");
    diceVisual.classList.add("rolling");
    modalDice.classList.remove("hidden");

    window.GameAudio.playDiceRoll();

    let ticks = 0;
    const rollAnim = setInterval(() => {
      diceNumber.textContent = String(Math.floor(Math.random() * 20) + 1);
      ticks++;
      if (ticks >= 11) {
        clearInterval(rollAnim);
        finalizeDiceRoll(attr, dc, attrMod, itemBonus, totalMod, success, fail);
      }
    }, 55);
  }

  function finalizeDiceRoll(attr, dc, attrMod, itemBonus, totalMod, successScene, failScene) {
    diceVisual.classList.remove("rolling");

    const raw = Math.floor(Math.random() * 20) + 1;
    const total = raw + totalMod;
    diceNumber.textContent = String(raw);

    const isCrit = raw === 20;
    const isCritFail = raw === 1;
    const passed = isCrit || (!isCritFail && total >= dc);

    const bonusStr = itemBonus > 0 ? ` + ${itemBonus} (Item)` : "";
    diceBreakdown.textContent = `d20 (${raw}) + ${ATTR_LABELS[attr]} (${attrMod})${bonusStr} = ${total} vs CD ${dc}`;
    diceBreakdown.classList.remove("hidden");

    if (isCrit) {
      diceOutcome.textContent = "CRÍTICO NATURAL (20)! +1 Sanidade";
      diceOutcome.className = "dice-outcome crit";
      state.sanity = Math.min(state.maxSanity, state.sanity + 1);
      window.GameAudio.playOutcome("crit");
    } else if (isCritFail) {
      diceOutcome.textContent = "FALHA CRÍTICA (1)!";
      diceOutcome.className = "dice-outcome fail";
      window.GameAudio.playOutcome("fail");
    } else if (passed) {
      diceOutcome.textContent = "SUCESSO NO TESTE";
      diceOutcome.className = "dice-outcome success";
      window.GameAudio.playOutcome("success");
    } else {
      diceOutcome.textContent = "FALHA NO TESTE";
      diceOutcome.className = "dice-outcome fail";
      window.GameAudio.playOutcome("fail");
    }

    state.rollHistory.unshift({
      label: ATTR_LABELS[attr].slice(0, 3).toUpperCase(),
      raw,
      mod: totalMod,
      total,
      dc,
      ok: passed
    });
    if (state.rollHistory.length > 12) state.rollHistory.pop();

    pendingNextScene = passed ? successScene : failScene;
    btnDiceContinue.classList.remove("hidden");
    saveState();
  }

  /* ========================================================================
     ABAS E MODAL DE INSPEÇÃO
     ======================================================================== */
  function switchTab(tab) {
    window.GameAudio.playClick();
    const isItems = tab === "items";
    $("tab-items").classList.toggle("active", isItems);
    $("tab-clues").classList.toggle("active", !isItems);
    $("tab-items").setAttribute("aria-selected", String(isItems));
    $("tab-clues").setAttribute("aria-selected", String(!isItems));
    $("panel-items").classList.toggle("hidden", !isItems);
    $("panel-clues").classList.toggle("hidden", isItems);
  }

  function openInspect(typeLabel, obj) {
    window.GameAudio.playClick();
    inspectType.textContent = typeLabel;
    inspectTitle.textContent = obj.name;
    inspectDesc.textContent = obj.desc;
    if (obj.effect) {
      inspectEffect.textContent = `Efeito: ${obj.effect}`;
      inspectEffect.classList.remove("hidden");
    } else {
      inspectEffect.classList.add("hidden");
    }
    modalInspect.classList.remove("hidden");
  }

  init();
})();
