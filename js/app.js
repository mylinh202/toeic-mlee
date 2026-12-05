const KEY_PROGRESS = "toeic_fc_progress_v1";
    const KEY_SESSION = "toeic_fc_session_v2";
    const KEY_CUSTOM_DECKS = "toeic_fc_custom_decks_v1";
    const KEY_THEME = "toeic_fc_theme_v1";
    const KEY_EXAM_ACTIVE = "toeic_exam_active_v1";
    const KEY_EXAM_HISTORY = "toeic_exam_history_v1";

    const SVG = {
      sun: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
      moon: '<svg class="ico" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
      eye: '<svg class="ico" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
      eyeOff: '<svg class="ico" viewBox="0 0 24 24"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
      checkSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>',
      lockSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
      bookSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
      playSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
      pauseSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
      flagSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
      volSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
      bulbSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
      starSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      shuffle: '<svg class="ico" viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
      order: '<svg class="ico" viewBox="0 0 24 24"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>',
      shuffleSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
      orderSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>',
    };

    const $ = (id) => document.getElementById(id);

    const state = {
      mode: "study", // 'study' | 'exam'
      decks: [],
      deckId: null,
      part: 1,
      queue: [],
      index: 0,
      readingClusters: [],    // Part 3, 4, 6, 7 clusters
      readingIdx: 0,
      readingPicks: {},       // { [cardId]: { chosen, wrong, hint } }
      rdAudioKey: "",         // active cluster key so clicking answers keeps audio playing
      flipped: false,
      hintShown: false,
      filterMissed: false,
      shuffleEnabled: true,   // true: trộn trong Part | false: tuần tự theo số câu
      blindListening: true,   // default hide Part 1-2 text for listening reflex
      peekCurrent: false,     // temporary reveal on active card
      progress: {},
      exam: null,             // active exam object
      examTimerHandle: null,
      examSaveCounter: 0,
      reviewFilter: "wrong",  // 'wrong' | 'all'
      reviewPart: 0,          // 0 = all parts
      viewingResult: null,
    };

    // Audio controller for segment playback (audioStart -> audioEnd)
    const audioCtl = {
      el: $("mp3Player"),
      endAt: null,
      onEndCb: null,
      onTickCb: null,
      playing: false,
      currentSrc: "",
      playSegment(file, start, end, { onTick, onEnd, onFail } = {}) {
        this.stop();
        if (!file || start == null || end == null) {
          if (onFail) onFail();
          if (onEnd) onEnd(false);
          return false;
        }
        this.endAt = end;
        this.onTickCb = onTick || null;
        this.onEndCb = onEnd || null;
        const doSeekPlay = () => {
          try {
            this.el.currentTime = Math.max(0, start);
          } catch {}
          const p = this.el.play();
          this.playing = true;
          if (p && p.catch) {
            p.catch(() => {
              this.playing = false;
              if (onFail) onFail();
              showToast("Nhấn nút Phát để nghe");
            });
          }
        };
        this.el.onerror = () => {
          this.playing = false;
          this.currentSrc = "";
          if (onFail) onFail();
          showToast("Không tải được file âm thanh");
        };
        if (this.currentSrc !== file || this.el.readyState < 1) {
          this.currentSrc = file;
          this.el.src = file;
          this.el.onloadedmetadata = () => {
            this.el.onloadedmetadata = null;
            doSeekPlay();
          };
          this.el.load();
        } else {
          doSeekPlay();
        }
        return true;
      },
      stop() {
        this.el.onloadedmetadata = null;
        this.el.onerror = null;
        this.el.pause();
        this.playing = false;
        this.endAt = null;
        this.onTickCb = null;
        this.onEndCb = null;
      }
    };

    audioCtl.el.addEventListener("timeupdate", () => {
      if (!audioCtl.playing || audioCtl.endAt == null) return;
      if (audioCtl.onTickCb) audioCtl.onTickCb(audioCtl.el.currentTime);
      if (audioCtl.el.currentTime >= audioCtl.endAt) {
        const cb = audioCtl.onEndCb;
        audioCtl.stop();
        if (cb) cb(true);
      }
    });

    function showToast(msg) {
      const el = $("toast");
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(el._t);
      el._t = setTimeout(() => el.classList.remove("show"), 2300);
    }

    function shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function fmtMMSS(sec) {
      sec = Math.max(0, Math.floor(sec));
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    }

    // ========= PERSISTENCE =========
    function loadProgress() {
      try { state.progress = JSON.parse(localStorage.getItem(KEY_PROGRESS) || "{}"); }
      catch { state.progress = {}; }
    }
    function saveProgress() {
      localStorage.setItem(KEY_PROGRESS, JSON.stringify(state.progress));
      saveSession();
    }
    function saveSession() {
      const payload = {
        deckId: state.deckId,
        part: state.part,
        queueIds: state.queue.map((c) => c.id),
        index: state.index,
        readingClusterIds: state.readingClusters.map((cl) => cl.map((c) => c.id)),
        readingIdx: state.readingIdx,
        readingPicks: state.readingPicks,
        filterMissed: state.filterMissed,
        shuffleEnabled: state.shuffleEnabled,
        blindListening: state.blindListening,
        updatedAt: Date.now(),
      };
      localStorage.setItem(KEY_SESSION, JSON.stringify(payload));
      const b = $("fcSavedBadge");
      if (b) {
        const now = new Date();
        b.querySelector("span").textContent = `Đã lưu ${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
      }
    }
    function loadSession() {
      try { return JSON.parse(localStorage.getItem(KEY_SESSION) || "null"); }
      catch { return null; }
    }
    function loadDecks() {
      const builtin = Array.isArray(window.BUILTIN_DECKS) ? window.BUILTIN_DECKS : [];
      let custom = [];
      try { custom = JSON.parse(localStorage.getItem(KEY_CUSTOM_DECKS) || "[]"); }
      catch { custom = []; }
      const map = new Map();
      builtin.forEach((d) => map.set(d.id, d));
      custom.forEach((d) => map.set(d.id, d));
      state.decks = Array.from(map.values());
    }
    function saveCustomDeck(deck) {
      let custom = [];
      try { custom = JSON.parse(localStorage.getItem(KEY_CUSTOM_DECKS) || "[]"); } catch {}
      custom = custom.filter((d) => d.id !== deck.id);
      custom.push(deck);
      localStorage.setItem(KEY_CUSTOM_DECKS, JSON.stringify(custom));
    }

    function fixMediaPath(p) {
      if (!p || typeof p !== "string") return p;
      if (p === "TEST 1.mp3") return "assets/audio/test1.mp3";
      if (p === "TEST 2 Audio.mp3") return "assets/audio/test2.mp3";
      if (p.startsWith("decks/images/exam/")) return "assets/images/exam/" + p.split("/").pop();
      if (p.startsWith("decks/images/")) return "assets/images/part1/" + p.split("/").pop();
      return p;
    }

    function normalizeExamPaths(ex) {
      if (!ex || typeof ex !== "object") return ex;
      const fixUnit = (u) => {
        if (!u) return;
        if (u.audioFile) u.audioFile = fixMediaPath(u.audioFile);
        if (u.image) u.image = fixMediaPath(u.image);
        if (u.graphic) u.graphic = fixMediaPath(u.graphic);
        if (Array.isArray(u.passageImages)) u.passageImages = u.passageImages.map(fixMediaPath);
        if (Array.isArray(u.questions)) {
          u.questions.forEach((q) => {
            if (q.audioFile) q.audioFile = fixMediaPath(q.audioFile);
            if (q.image) q.image = fixMediaPath(q.image);
            if (q.graphic) q.graphic = fixMediaPath(q.graphic);
            if (Array.isArray(q.passageImages)) q.passageImages = q.passageImages.map(fixMediaPath);
          });
        }
      };
      if (Array.isArray(ex.listeningUnits)) ex.listeningUnits.forEach(fixUnit);
      if (Array.isArray(ex.readingUnits)) ex.readingUnits.forEach(fixUnit);
      if (Array.isArray(ex.details)) {
        ex.details.forEach((d) => {
          if (d.audioFile) d.audioFile = fixMediaPath(d.audioFile);
        });
      }
      return ex;
    }

    function getExamHistory() {
      try {
        const list = JSON.parse(localStorage.getItem(KEY_EXAM_HISTORY) || "[]");
        return Array.isArray(list) ? list.map(normalizeExamPaths) : [];
      } catch { return []; }
    }
    function saveExamHistory(list) {
      localStorage.setItem(KEY_EXAM_HISTORY, JSON.stringify(list.slice(0, 30)));
    }
    function loadActiveExam() {
      try {
        const raw = JSON.parse(localStorage.getItem(KEY_EXAM_ACTIVE) || "null");
        return raw ? normalizeExamPaths(raw) : null;
      } catch { return null; }
    }
    function saveActiveExam() {
      if (!state.exam) {
        localStorage.removeItem(KEY_EXAM_ACTIVE);
      } else {
        state.exam.updatedAt = Date.now();
        localStorage.setItem(KEY_EXAM_ACTIVE, JSON.stringify(state.exam));
        const d = new Date();
        $("examSaveStamp").querySelector("span").textContent = `Đã lưu ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
      }
      updateExamDot();
    }
    function updateExamDot() {
      const active = loadActiveExam();
      $("examActiveDot").classList.toggle("show", !!active);
    }

    // Export / Import full progress backup
    function exportFullProgress() {
      const backup = {
        version: 2,
        author: "Mlee",
        exportedAt: new Date().toISOString(),
        progress: state.progress,
        session: loadSession(),
        activeExam: loadActiveExam(),
        examHistory: getExamHistory(),
      };
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      const dt = new Date().toISOString().slice(0, 10);
      a.download = `toeic_progress_${dt}.json`;
      a.click();
      showToast("Đã xuất file sao lưu tiến trình");
    }
    function importFullProgress(file) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (!data || typeof data.progress !== "object") {
            showToast("File tiến trình không hợp lệ");
            return;
          }
          state.progress = data.progress || {};
          localStorage.setItem(KEY_PROGRESS, JSON.stringify(state.progress));
          if (data.session) localStorage.setItem(KEY_SESSION, JSON.stringify(data.session));
          if (data.activeExam) localStorage.setItem(KEY_EXAM_ACTIVE, JSON.stringify(data.activeExam));
          if (Array.isArray(data.examHistory)) localStorage.setItem(KEY_EXAM_HISTORY, JSON.stringify(data.examHistory));
          restoreFlashcardSession();
          renderExamLobby();
          updateExamDot();
          showToast("Đã khôi phục toàn bộ tiến trình học và lịch sử thi");
        } catch {
          showToast("Lỗi đọc file sao lưu");
        }
      };
      reader.readAsText(file, "utf-8");
    }

    // ========= FLASHCARD ENGINE =========
    function currentDeck() {
      return state.decks.find((d) => d.id === state.deckId) || state.decks[0];
    }
    function getPartCards(deck, partNum) {
      return (deck.cards || []).filter((c) => Number(c.part) === Number(partNum));
    }
    function getAvailableParts(deck) {
      return Array.from(new Set((deck.cards || []).map((c) => Number(c.part)))).sort((a, b) => a - b);
    }

    function renderDeckSelect() {
      const sel = $("deckSelect");
      sel.innerHTML = "";
      state.decks.forEach((d) => {
        const opt = document.createElement("option");
        opt.value = d.id;
        opt.textContent = `${d.title} (${(d.cards || []).length})`;
        if (d.id === state.deckId) opt.selected = true;
        sel.appendChild(opt);
      });
    }

    function renderPartBar() {
      const deck = currentDeck();
      const bar = $("partBar");
      bar.innerHTML = "";
      getAvailableParts(deck).forEach((p) => {
        const cards = getPartCards(deck, p);
        const known = cards.filter((c) => state.progress[c.id]?.status === "known").length;
        const isDone = cards.length > 0 && known === cards.length;
        const btn = document.createElement("button");
        btn.className = "p-chip" + (p === state.part ? " active" : (isDone ? " done" : ""));
        btn.innerHTML = `<span>P${p}</span>${isDone && p !== state.part ? SVG.checkSm : ""}`;
        btn.title = `Part ${p} (${known}/${cards.length} đã nhớ)`;
        btn.onclick = () => selectPart(p);
        bar.appendChild(btn);
      });
    }

    function isReadingClusterMode(deck = currentDeck(), partNum = state.part) {
      const p = Number(partNum);
      if (!deck) return false;
      const cards = getPartCards(deck, p);
      if (p === 6 || p === 7) {
        return cards.some((c) => Array.isArray(c.passageImages) && c.passageImages.length > 0);
      }
      if (p === 3 || p === 4) {
        const cls = groupCardsByCluster(cards);
        return cls.length > 0 && cls.some((cl) => cl.length > 1);
      }
      return false;
    }

    function buildPartQueue(doShuffle = state.shuffleEnabled) {
      const deck = currentDeck();
      const allPart = getPartCards(deck, state.part).slice().sort((a, b) => a.q - b.q);
      if (isReadingClusterMode(deck, state.part)) {
        let clusters = groupCardsByCluster(allPart).sort((a, b) => a[0].q - b[0].q);
        if (state.filterMissed) {
          clusters = clusters.filter((cl) =>
            cl.some((c) => {
              const p = state.progress[c.id];
              return p?.status === "missed" || p?.star || p?.status !== "known";
            })
          );
        } else {
          const unlearned = clusters.filter((cl) =>
            cl.some((c) => state.progress[c.id]?.status !== "known")
          );
          clusters = unlearned.length > 0 ? unlearned : clusters;
        }
        state.readingClusters = doShuffle ? shuffle(clusters) : clusters;
        state.readingIdx = 0;
        state.queue = [];
        state.index = 0;
        saveSession();
        return;
      }

      let cards = allPart;
      if (state.filterMissed) {
        cards = cards.filter((c) => {
          const p = state.progress[c.id];
          return p?.status === "missed" || p?.star || p?.status !== "known";
        });
      } else {
        const unlearned = cards.filter((c) => state.progress[c.id]?.status !== "known");
        cards = unlearned.length > 0 ? unlearned : cards;
      }
      state.queue = doShuffle ? shuffle(cards) : cards;
      state.index = 0;
      state.readingClusters = [];
      state.readingIdx = 0;
      state.flipped = false;
      state.hintShown = false;
      state.peekCurrent = false;
      saveSession();
    }

    function selectPart(partNum, doShuffle = state.shuffleEnabled) {
      audioCtl.stop();
      state.rdAudioKey = "";
      state.part = partNum;
      buildPartQueue(doShuffle);
      renderStudy();
    }

    function restoreFlashcardSession() {
      const sess = loadSession();
      if (sess && state.decks.some((d) => d.id === sess.deckId)) {
        state.deckId = sess.deckId;
        state.part = sess.part || 1;
        state.filterMissed = !!sess.filterMissed;
        state.shuffleEnabled = sess.shuffleEnabled !== false;
        state.blindListening = sess.blindListening !== false;
        state.readingPicks = sess.readingPicks && typeof sess.readingPicks === "object" ? sess.readingPicks : {};
        const deck = currentDeck();
        const cardMap = new Map((deck.cards || []).map((c) => [c.id, c]));

        if (isReadingClusterMode(deck, state.part) && Array.isArray(sess.readingClusterIds) && sess.readingClusterIds.length > 0) {
          const restoredCl = sess.readingClusterIds
            .map((ids) => (ids || []).map((id) => cardMap.get(id)).filter(Boolean))
            .filter((cl) => cl.length > 0 && cl.every((c) => Number(c.part) === Number(state.part)));
          if (restoredCl.length > 0) {
            state.readingClusters = restoredCl;
            state.readingIdx = Math.min(Math.max(0, sess.readingIdx || 0), restoredCl.length);
            state.queue = [];
            state.index = 0;
            renderStudy();
            return;
          }
        }

        const restored = (sess.queueIds || []).map((id) => cardMap.get(id)).filter(Boolean);
        if (restored.length > 0 && restored.every((c) => Number(c.part) === Number(state.part))) {
          state.queue = restored;
          state.index = Math.min(Math.max(0, sess.index || 0), restored.length);
          state.flipped = false;
          state.hintShown = false;
          state.peekCurrent = false;
          renderStudy();
          return;
        }
      }
      if (state.decks.length > 0) {
        state.deckId = state.decks[0].id;
        selectPart(1, true);
      }
    }

    function updateBlindIcons() {
      $("blindGlobalIco").innerHTML = state.blindListening ? SVG.eyeOff : SVG.eye;
      $("btnBlindGlobal").classList.toggle("active", state.blindListening);
      $("btnBlindGlobal").title = state.blindListening
        ? "Đang ẩn chữ Part 1–2 để luyện nghe (Bấm để hiện chữ)"
        : "Đang hiện chữ Part 1–2 (Bấm để ẩn chữ luyện nghe)";
    }

    function renderStudy() {
      const deck = currentDeck();
      if (!deck) return;
      renderDeckSelect();
      renderPartBar();
      updateBlindIcons();

      const allPartCards = getPartCards(deck, state.part);
      const knownCount = allPartCards.filter((c) => state.progress[c.id]?.status === "known").length;
      const missedCount = allPartCards.filter((c) => state.progress[c.id]?.status === "missed").length;
      const deckKnown = (deck.cards || []).filter((c) => state.progress[c.id]?.status === "known").length;

      $("fcDeckTotal").textContent = `Tổng đề: ${deckKnown}/${(deck.cards || []).length} đã nhớ`;
      $("statKnown").textContent = `Đã nhớ: ${knownCount}`;
      $("statLearning").textContent = `Đang học: ${missedCount}`;
      $("btnFilterMissed").classList.toggle("active", state.filterMissed);
      $("btnShuffle").classList.toggle("active", state.shuffleEnabled);
      $("btnShuffle").innerHTML = state.shuffleEnabled ? SVG.shuffle : SVG.order;
      $("btnShuffle").title = state.shuffleEnabled
        ? "Đang trộn ngẫu nhiên (Bấm để chuyển sang tuần tự)"
        : "Đang học tuần tự theo số câu (Bấm để bật trộn)";

      const pct = allPartCards.length ? Math.round((knownCount / allPartCards.length) * 100) : 0;
      $("progressFill").style.width = `${pct}%`;

      const rdMode = isReadingClusterMode(deck, state.part);
      const isDone = rdMode
        ? (state.readingClusters.length === 0 || state.readingIdx >= state.readingClusters.length)
        : (state.queue.length === 0 || state.index >= state.queue.length);

      $("studyStage").classList.toggle("wide", rdMode && !isDone);
      $("fcMetaRow").classList.toggle("wide", rdMode && !isDone);

      if (isDone) {
        $("cardScene").style.display = "none";
        $("controlsBar").style.display = "none";
        $("readingStudy").classList.remove("show");
        $("completeBox").classList.add("show");
        $("partTitle").textContent = `Part ${state.part} · Hoàn thành (${knownCount}/${allPartCards.length})`;
        $("completeTitle").textContent = `Hoàn thành Part ${state.part}`;

        const parts = getAvailableParts(deck);
        const nextIdx = parts.indexOf(state.part) + 1;
        if (nextIdx < parts.length) {
          const nextP = parts[nextIdx];
          $("completeSub").textContent = state.shuffleEnabled
            ? `Đã xong Part ${state.part}. Sẵn sàng sang Part ${nextP} (trộn thứ tự mới).`
            : `Đã xong Part ${state.part}. Sẵn sàng sang Part ${nextP} (tuần tự).`;
          $("btnNextPart").style.display = "inline-flex";
          $("btnNextPart").querySelector("span").textContent = state.shuffleEnabled ? `Sang Part ${nextP} (đã trộn)` : `Sang Part ${nextP} (tuần tự)`;
          $("btnNextPart").onclick = () => selectPart(nextP);
          $("btnGoExamFromDone").style.display = "none";
        } else {
          $("completeSub").textContent = `Bạn đã hoàn thành toàn bộ ${deck.title}. Sẵn sàng làm bài thi thử 120 phút chuẩn TOEIC!`;
          $("btnNextPart").style.display = "none";
          $("btnGoExamFromDone").style.display = "inline-flex";
        }
        return;
      }

      if (rdMode) {
        $("cardScene").style.display = "none";
        $("controlsBar").style.display = "none";
        $("completeBox").classList.remove("show");
        $("readingStudy").classList.add("show");
        renderReadingCluster();
        return;
      }

      $("readingStudy").classList.remove("show");
      $("cardScene").style.display = "block";
      $("controlsBar").style.display = "flex";
      $("completeBox").classList.remove("show");

      const card = state.queue[state.index];
      const ordTag = state.shuffleEnabled ? "Đang trộn" : "Tuần tự";
      $("partTitle").textContent = `Part ${state.part} · Thẻ ${state.index + 1} / ${state.queue.length} · ${ordTag}`;
      $("cardInner").classList.toggle("flipped", state.flipped);

      const isStar = !!state.progress[card.id]?.star;
      [$("btnStarFront"), $("btnStarBack")].forEach((btn) => {
        btn.classList.toggle("starred", isStar);
        btn.querySelector("svg").classList.toggle("ico-filled", isStar);
      });

      const isP12 = card.part === 1 || card.part === 2;
      const hideText = isP12 && state.blindListening && !state.peekCurrent;

      // Peek toggle button on card (Part 1 & 2 only)
      const peekBtn = $("btnPeekText");
      peekBtn.style.display = isP12 ? "grid" : "none";
      $("peekTextIco").innerHTML = hideText ? SVG.eye : SVG.eyeOff;
      peekBtn.classList.toggle("active", !hideText);

      // Front image (Part 1)
      const imgEl = $("frontImg");
      if (card.image) {
        imgEl.src = card.image;
        imgEl.style.display = "block";
      } else {
        imgEl.style.display = "none";
        imgEl.removeAttribute("src");
      }

      // Real MP3 Audio pill for Listening cards (Part 1-4)
      const audioBtn = $("fcAudioBtn");
      const hasMp3 = card.part <= 4 && card.audioFile && card.audioStart != null;
      audioBtn.classList.toggle("show", hasMp3 && (hideText || card.part === 2));
      audioBtn.classList.remove("playing");
      $("fcAudioLbl").textContent = card.part === 1 ? "Nghe A–D (S)" : "Nghe câu hỏi (S)";

      // Front text
      const frontEl = $("frontText");
      const hasOpts = Object.keys(card.options || {}).length > 0;
      if (hideText || (card.image && hasOpts)) {
        frontEl.style.display = "none";
      } else {
        frontEl.style.display = "block";
        frontEl.textContent = card.front || `Câu ${card.q}`;
        frontEl.classList.toggle("compact", (card.front || "").length > 85 || !!card.image);
      }

      // Front options
      const optsWrap = $("frontOptions");
      optsWrap.innerHTML = "";
      const entries = Object.entries(card.options || {});
      if (entries.length > 0) {
        if (hideText) {
          optsWrap.className = "opts-wrap " + (entries.length === 3 ? "blind-row-3" : "blind-row");
        } else {
          const longAny = entries.some(([, v]) => String(v).length > 34);
          optsWrap.className = "opts-wrap" + (longAny ? " single-col" : "");
        }
        entries.forEach(([k, v]) => {
          const b = document.createElement("button");
          b.className = "opt-btn";
          b.textContent = hideText ? `(${k})` : `(${k}) ${v}`;
          b.onclick = (e) => {
            e.stopPropagation();
            optsWrap.querySelectorAll(".opt-btn").forEach((x) => x.classList.remove("picked-right", "picked-wrong"));
            if (k === card.ans) {
              b.classList.add("picked-right");
              setTimeout(() => { if (!state.flipped) toggleFlip(); }, 240);
            } else {
              b.classList.add("picked-wrong");
            }
          };
          optsWrap.appendChild(b);
        });
      }

      const hintBox = $("hintBox");
      hintBox.textContent = card.skill || "Chưa có gợi ý";
      hintBox.classList.toggle("show", state.hintShown);

      $("frontFoot").textContent = hideText
        ? `Q.${card.q} · Bấm S nghe băng · T hiện chữ · Space lật thẻ`
        : `Q.${card.q} · Nhấn vào thẻ hoặc Space để lật`;

      // Back face
      $("backMeta").textContent = `Q.${card.q} · Part ${card.part}`;
      $("backAns").textContent = card.answerText || `(${card.ans})`;
      $("backMeaning").textContent = card.meaning || "";
      $("backMeaning").style.display = card.meaning ? "block" : "none";
      $("backQvi").textContent = card.qVi ? `Câu hỏi: ${card.qVi}` : (isP12 && card.part === 2 ? `Câu hỏi: ${card.front}` : "");
      $("backQvi").style.display = $("backQvi").textContent ? "block" : "none";
      $("backSkill").textContent = card.skill || "";
      $("backSkill").style.display = card.skill ? "block" : "none";
    }

    function renderReadingCluster() {
      const cluster = state.readingClusters[state.readingIdx];
      if (!cluster || cluster.length === 0) return;

      const totalCl = state.readingClusters.length;
      const firstQ = cluster[0].q;
      const lastQ = cluster[cluster.length - 1].q;
      const rangeLbl = firstQ === lastQ ? `Câu ${firstQ}` : `Câu ${firstQ}-${lastQ}`;
      const solvedInCl = cluster.filter((c) => state.readingPicks[c.id]?.chosen === c.ans || state.progress[c.id]?.status === "known").length;
      const isListenCl = state.part === 3 || state.part === 4;
      const ordTag = state.shuffleEnabled ? "Đang trộn" : "Tuần tự";

      $("partTitle").textContent = `Part ${state.part} · Đoạn ${state.readingIdx + 1} / ${totalCl} · ${ordTag} (${solvedInCl}/${cluster.length})`;

      const rdEl = $("readingStudy");
      const leftPanel = $("rdLeftPanel");
      const pSlot = $("rdPassageSlot");
      const clusterKey = `${state.deckId}_p${state.part}_${firstQ}_${lastQ}`;
      const graphic = isListenCl ? (cluster.find((c) => c.graphic)?.graphic || null) : null;
      const passageImgs = isListenCl ? [] : (cluster[0].passageImages || []);
      const showLeft = isListenCl ? !!graphic : passageImgs.length > 0;

      leftPanel.style.display = showLeft ? "flex" : "none";
      rdEl.classList.toggle("single-col", !showLeft);
      rdEl.classList.toggle("listen-split", isListenCl && showLeft);

      // Rebuild audio bar & media ONLY when entering a new cluster so clicking answers doesn't cut audio!
      if (state.rdAudioKey !== clusterKey) {
        audioCtl.stop();
        state.rdAudioKey = clusterKey;
        $("rdLeftAudioSlot").innerHTML = "";
        $("rdRightAudioSlot").innerHTML = "";
        pSlot.innerHTML = "";

        if (isListenCl) {
          const audioFile = fixMediaPath(cluster[0].audioFile);
          const aStart = cluster[0].audioStart;
          const aEnd = cluster[0].audioEnd;
          const durSec = (aStart != null && aEnd != null) ? Math.max(1, Math.round(aEnd - aStart)) : 0;
          const labelType = state.part === 3 ? "Hội thoại" : "Bài nói";

          const bar = document.createElement("div");
          bar.className = "audio-bar";
          bar.innerHTML = `
            <button id="rdPlayBtn" class="audio-play-btn" type="button" title="Phát / Tạm dừng (S)">${SVG.playSm}</button>
            <div class="audio-info">
              <div class="audio-info-top">
                <span id="rdAudioTxt">${labelType} · ${rangeLbl}</span>
                <span id="rdAudioTime">00:00 / ${fmtMMSS(durSec)}</span>
              </div>
              <div class="audio-track"><div id="rdAudioProg" class="audio-prog"></div></div>
            </div>
            <span class="audio-tag">Phím S</span>`;

          const host = showLeft ? $("rdLeftAudioSlot") : $("rdRightAudioSlot");
          host.appendChild(bar);

          $("rdPlayBtn").onclick = () => {
            const pb = $("rdPlayBtn");
            if (audioCtl.playing) {
              audioCtl.stop();
              if (pb) pb.innerHTML = SVG.playSm;
              const txt = $("rdAudioTxt");
              if (txt) txt.textContent = `Tạm dừng ${labelType} ${rangeLbl}`;
              return;
            }
            if (!audioFile || aStart == null) {
              showToast("Đề này không có file MP3 kèm theo");
              return;
            }
            if (pb) pb.innerHTML = SVG.pauseSm;
            const txt = $("rdAudioTxt");
            if (txt) txt.textContent = `Đang phát ${labelType} ${rangeLbl}...`;
            audioCtl.playSegment(audioFile, aStart, aEnd, {
              onFail: () => {
                if (pb) pb.innerHTML = SVG.playSm;
                if (txt) txt.textContent = `Nhấn Phát để nghe ${labelType} ${rangeLbl}`;
              },
              onTick: (cur) => {
                const elap = Math.max(0, cur - aStart);
                const pct = Math.min(100, (elap / Math.max(1, aEnd - aStart)) * 100);
                const prog = $("rdAudioProg");
                const tEl = $("rdAudioTime");
                if (prog) prog.style.width = `${pct}%`;
                if (tEl) tEl.textContent = `${fmtMMSS(elap)} / ${fmtMMSS(durSec)}`;
              },
              onEnd: (finished) => {
                if (pb) pb.innerHTML = SVG.playSm;
                if (finished && txt) txt.textContent = `Đã phát xong ${rangeLbl} (Bấm để nghe lại)`;
              }
            });
          };

          if (graphic) {
            $("rdPassageTitle").textContent = `PART ${state.part} · BIỂU ĐỒ (${rangeLbl})`;
            $("rdPassageMeta").textContent = "Âm thanh";
            const img = document.createElement("img");
            img.src = fixMediaPath(graphic);
            img.className = "media-img";
            img.alt = `Graphic ${rangeLbl}`;
            pSlot.appendChild(img);
          }
        } else {
          $("rdPassageTitle").textContent = `PART ${state.part} · ĐOẠN VĂN GỐC (${rangeLbl})`;
          $("rdPassageMeta").textContent = passageImgs.length > 1 ? `${passageImgs.length} trang · Cuộn để đọc` : "Đọc liền mạch câu trước & câu sau";
          passageImgs.forEach((src) => {
            const img = document.createElement("img");
            img.src = fixMediaPath(src);
            img.className = "media-img";
            img.alt = `Passage ${rangeLbl}`;
            pSlot.appendChild(img);
          });
        }
      }

      $("rdQuestionsTitle").textContent = state.part === 6
        ? `${cluster.length} CHỖ TRỐNG TRONG ĐOẠN`
        : (isListenCl
          ? `${cluster.length} CÂU HỎI CỦA ${state.part === 3 ? "HỘI THOẠI" : "BÀI NÓI"} (${rangeLbl})`
          : `${cluster.length} CÂU HỎI CỦA ĐOẠN (${rangeLbl})`);
      $("rdQuestionsMeta").textContent = isListenCl
        ? "Nghe băng · Chọn đáp án để chấm & mở Skill"
        : "Chọn đáp án để chấm & mở Skill tức thì";

      const qSlot = $("rdQuestionsSlot");
      qSlot.innerHTML = "";

      cluster.forEach((c) => {
        const pick = state.readingPicks[c.id] || {};
        const isSolved = pick.chosen === c.ans;
        const isStar = !!state.progress[c.id]?.star;

        const card = document.createElement("div");
        card.className = "rd-card" + (isSolved ? " solved" : "");

        const top = document.createElement("div");
        top.className = "rd-q-top";
        const titleHtml = state.part === 6
          ? `<span class="rd-q-title"><span class="rd-q-num">Chỗ trống [${c.q}]</span></span>`
          : `<span class="rd-q-title"><span class="rd-q-num">Câu ${c.q}.</span>${c.front || ""}</span>`;
        top.innerHTML = titleHtml;

        const tools = document.createElement("div");
        tools.className = "rd-q-tools";

        const hintBtn = document.createElement("button");
        hintBtn.type = "button";
        hintBtn.className = "hint-btn";
        hintBtn.style.padding = "3px 7px";
        hintBtn.style.fontSize = "12px";
        hintBtn.innerHTML = `${SVG.bulbSm}<span>Skill</span>`;
        hintBtn.onclick = () => {
          const cur = state.readingPicks[c.id] || {};
          state.readingPicks[c.id] = { ...cur, hint: !cur.hint };
          saveSession();
          renderReadingCluster();
        };

        const starBtn = document.createElement("button");
        starBtn.type = "button";
        starBtn.className = "tool-btn" + (isStar ? " starred" : "");
        starBtn.style.width = "28px";
        starBtn.style.height = "28px";
        starBtn.title = "Đánh dấu sao";
        starBtn.innerHTML = SVG.starSm;
        starBtn.querySelector("svg").classList.toggle("ico-filled", isStar);
        starBtn.onclick = () => {
          const prev = state.progress[c.id] || {};
          state.progress[c.id] = { ...prev, star: !prev.star };
          saveProgress();
          renderStudy();
        };

        tools.appendChild(hintBtn);
        tools.appendChild(starBtn);
        top.appendChild(tools);
        card.appendChild(top);

        const entries = Object.entries(c.options || {});
        const longOpt = entries.some(([, v]) => String(v).length > 32);
        const optsWrap = document.createElement("div");
        optsWrap.className = "rd-opts" + (longOpt ? " single" : "");

        entries.forEach(([k, v]) => {
          const b = document.createElement("button");
          b.type = "button";
          let cls = "rd-opt";
          if (pick.chosen === k && k === c.ans) cls += " right";
          else if (pick.wrong === k) cls += " wrong";
          b.className = cls;
          b.innerHTML = `<span class="eq-dot">${k}</span><span>${v}</span>`;
          b.onclick = () => {
            const cur = state.readingPicks[c.id] || {};
            const prevProg = state.progress[c.id] || {};
            if (k === c.ans) {
              state.readingPicks[c.id] = { ...cur, chosen: k, wrong: null, hint: true };
              state.progress[c.id] = { ...prevProg, status: "known" };
            } else {
              state.readingPicks[c.id] = { ...cur, wrong: k, hint: true };
              if (prevProg.status !== "known") {
                state.progress[c.id] = { ...prevProg, status: "missed" };
              }
            }
            saveProgress();
            renderStudy();
          };
          optsWrap.appendChild(b);
        });
        card.appendChild(optsWrap);

        const showFb = isSolved || !!pick.hint || !!pick.wrong;
        const fb = document.createElement("div");
        fb.className = "rd-feedback" + (showFb ? " show" : "");
        if (isSolved && c.meaning) {
          const m = document.createElement("div");
          m.className = "rd-meaning";
          m.textContent = `Nghĩa: ${c.meaning}` + (c.qVi ? ` · Câu hỏi: ${c.qVi}` : "");
          fb.appendChild(m);
        }
        if (c.skill) {
          const sk = document.createElement("div");
          sk.className = "rd-skill";
          sk.textContent = c.skill;
          fb.appendChild(sk);
        }
        card.appendChild(fb);
        qSlot.appendChild(card);
      });

      $("btnRdFilter").classList.toggle("active", state.filterMissed);
      $("btnRdShuffle").innerHTML = state.shuffleEnabled
        ? `${SVG.shuffleSm}<span>Đang trộn</span>`
        : `${SVG.orderSm}<span>Tuần tự</span>`;
      $("btnRdShuffle").title = state.shuffleEnabled
        ? "Đang trộn các đoạn (Bấm để chuyển sang tuần tự)"
        : "Đang học tuần tự theo số câu (Bấm để bật trộn)";
      $("btnRdPrev").disabled = state.readingIdx <= 0;
      $("btnRdNext").textContent = state.readingIdx >= totalCl - 1
        ? `Hoàn thành Part ${state.part}`
        : `Đoạn tiếp theo (${state.readingIdx + 2}/${totalCl})`;
    }

    function toggleFlip() {
      if (state.mode !== "study" || state.queue.length === 0 || state.index >= state.queue.length) return;
      state.flipped = !state.flipped;
      $("cardInner").classList.toggle("flipped", state.flipped);
    }

    function judgeCard(status) {
      if (state.mode !== "study" || state.queue.length === 0 || state.index >= state.queue.length) return;
      audioCtl.stop();
      const card = state.queue[state.index];
      const prev = state.progress[card.id] || {};
      state.progress[card.id] = { ...prev, status };

      if (status === "missed") {
        state.queue.push(card);
        showToast("Đã đưa về cuối Part để ôn lại");
      }
      state.index += 1;
      state.flipped = false;
      state.hintShown = false;
      state.peekCurrent = false;
      saveProgress();
      renderStudy();
    }

    function toggleStar(e) {
      if (e) e.stopPropagation();
      const card = state.queue[state.index];
      if (!card) return;
      const prev = state.progress[card.id] || {};
      state.progress[card.id] = { ...prev, star: !prev.star };
      saveProgress();
      renderStudy();
    }

    function playFlashcardAudio(e, useAnswerTts = false) {
      if (e) e.stopPropagation();
      const card = state.queue[state.index];
      if (!card) return;
      if (!useAnswerTts && card.part <= 4 && card.audioFile && card.audioStart != null) {
        if (audioCtl.playing) {
          audioCtl.stop();
          $("fcAudioBtn").classList.remove("playing");
          $("fcAudioLbl").textContent = card.part === 1 ? "Nghe A–D (S)" : "Nghe câu hỏi (S)";
          return;
        }
        $("fcAudioBtn").classList.add("playing");
        $("fcAudioLbl").textContent = "Đang phát...";
        audioCtl.playSegment(card.audioFile, card.audioStart, card.audioEnd, {
          onEnd: () => {
            $("fcAudioBtn").classList.remove("playing");
            $("fcAudioLbl").textContent = "Nghe lại (S)";
          }
        });
        return;
      }
      // Fallback TTS
      if (!("speechSynthesis" in window)) return;
      const text = useAnswerTts ? (card.answerText || "").replace(/^\([A-D]\)\s*/, "") : (card.tts || card.front || "");
      if (!text) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.96;
      window.speechSynthesis.speak(u);
    }

    function exportPartCsv() {
      const deck = currentDeck();
      const cards = getPartCards(deck, state.part);
      const esc = (s) => `"${String(s || "").replace(/"/g, '""')}"`;
      const rows = [["Question", "Answer", "Meaning", "Skill"].join(",")];
      cards.forEach((c) => {
        const front = c.front + (c.options && Object.keys(c.options).length ? " " + Object.entries(c.options).map(([k, v]) => `(${k}) ${v}`).join(" | ") : "");
        rows.push([esc(front), esc(c.answerText), esc(c.meaning), esc(c.skill)].join(","));
      });
      const blob = new Blob(["\uFEFF" + rows.join("\n")], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${deck.id}_part${state.part}.csv`;
      a.click();
      showToast(`Đã xuất ${deck.id}_part${state.part}.csv`);
    }

    // ========= TOEIC MOCK EXAM ENGINE =========
    // Standard TOEIC scaled score approximation (0..100 raw -> 5..495)
    function scaleToeicSection(raw, isListening) {
      if (raw <= 0) return 5;
      if (isListening) {
        if (raw >= 93) return 495;
        if (raw <= 6) return 5;
        return Math.min(495, Math.max(5, Math.round(((raw - 5) * 5.5) / 5) * 5));
      } else {
        if (raw >= 97) return 495;
        if (raw <= 9) return 5;
        return Math.min(495, Math.max(5, Math.round(((raw - 8) * 5.4) / 5) * 5));
      }
    }

    function groupCardsByCluster(cards) {
      const map = new Map();
      cards.forEach((c) => {
        const gid = c.groupId || c.id;
        if (!map.has(gid)) map.set(gid, []);
        map.get(gid).push(c);
      });
      // Sort cards inside each cluster by original q
      map.forEach((arr) => arr.sort((a, b) => a.q - b.q));
      return Array.from(map.values());
    }

    function buildMixedExamUnits(sourceId) {
      let chosenDecks = [];
      if (sourceId === "mix_1_2") {
        const d1 = state.decks.find((d) => d.id === "test1") || state.decks[0];
        const d2 = state.decks.find((d) => d.id === "test2") || state.decks[1] || d1;
        chosenDecks = d1.id === d2.id ? [d1] : [d1, d2];
      } else {
        const single = state.decks.find((d) => d.id === sourceId) || state.decks[0];
        chosenDecks = [single];
      }

      const pickMixedClusters = (part, targetCount) => {
        if (chosenDecks.length === 1) {
          const cl = groupCardsByCluster(getPartCards(chosenDecks[0], part));
          return cl;
        }
        const [d1, d2] = chosenDecks;
        const c1 = shuffle(groupCardsByCluster(getPartCards(d1, part)));
        const c2 = shuffle(groupCardsByCluster(getPartCards(d2, part)));

        if (part === 7) {
          // Pair by cluster size (2, 3, 4, 5) so sum is ALWAYS exact 54!
          const bySize = (list) => {
            const m = new Map();
            list.forEach((g) => {
              const s = g.length;
              if (!m.has(s)) m.set(s, []);
              m.get(s).push(g);
            });
            return m;
          };
          const m1 = bySize(c1), m2 = bySize(c2);
          const sizes = Array.from(new Set([...m1.keys(), ...m2.keys()])).sort((a, b) => a - b);
          const picked = [];
          sizes.forEach((sz) => {
            const a1 = m1.get(sz) || [];
            const a2 = m2.get(sz) || [];
            const need = Math.max(a1.length, a2.length);
            const half1 = Math.floor(need / 2) + (Math.random() < 0.5 && need % 2 ? 1 : 0);
            const take1 = Math.min(half1, a1.length);
            const take2 = Math.min(need - take1, a2.length);
            picked.push(...shuffle([...a1.slice(0, take1), ...a2.slice(0, take2)]));
          });
          return picked;
        }

        const half1 = Math.floor(targetCount / 2) + (Math.random() < 0.5 && targetCount % 2 ? 1 : 0);
        const take1 = Math.min(half1, c1.length);
        const take2 = Math.min(targetCount - take1, c2.length);
        return shuffle([...c1.slice(0, take1), ...c2.slice(0, take2)]);
      };

      const targets = { 1: 6, 2: 25, 3: 13, 4: 10, 5: 30, 6: 4, 7: 15 };
      const listeningUnits = [];
      const readingUnits = [];
      let examNo = 1;

      [1, 2, 3, 4].forEach((p) => {
        const clusters = pickMixedClusters(p, targets[p]);
        clusters.forEach((cl) => {
          const qs = cl.map((c) => ({
            examNo: examNo++,
            origId: c.id,
            origQ: c.q,
            part: c.part,
            ans: c.ans,
            front: c.front,
            options: c.options || {},
            answerText: c.answerText || "",
            meaning: c.meaning || "",
            skill: c.skill || "",
            image: c.image || null,
            graphic: c.graphic || null,
            audioFile: c.audioFile || null,
            audioStart: c.audioStart,
            audioEnd: c.audioEnd,
            tts: c.tts || "",
          }));
          listeningUnits.push({
            part: p,
            questions: qs,
            image: qs[0].image,
            graphic: qs.find((x) => x.graphic)?.graphic || null,
            audioFile: qs[0].audioFile,
            audioStart: qs[0].audioStart,
            audioEnd: qs[0].audioEnd,
          });
        });
      });

      [5, 6, 7].forEach((p) => {
        const clusters = pickMixedClusters(p, targets[p]);
        clusters.forEach((cl) => {
          const qs = cl.map((c) => ({
            examNo: examNo++,
            origId: c.id,
            origQ: c.q,
            part: c.part,
            ans: c.ans,
            front: c.front,
            options: c.options || {},
            answerText: c.answerText || "",
            meaning: c.meaning || "",
            skill: c.skill || "",
            passageImages: c.passageImages || [],
          }));
          readingUnits.push({
            part: p,
            questions: qs,
            passageImages: qs[0].passageImages || [],
          });
        });
      });

      return { listeningUnits, readingUnits, totalQuestions: examNo - 1 };
    }

    function renderExamLobby() {
      const sel = $("examSourceSelect");
      sel.innerHTML = "";
      if (state.decks.length >= 2) {
        const opt = document.createElement("option");
        opt.value = "mix_1_2";
        opt.textContent = "Đề tổng hợp Test 1 & Test 2 (200 câu)";
        sel.appendChild(opt);
      }
      state.decks.forEach((d) => {
        const opt = document.createElement("option");
        opt.value = d.id;
        opt.textContent = `${d.title} (${(d.cards || []).length} câu)`;
        sel.appendChild(opt);
      });

      const active = loadActiveExam();
      const banner = $("resumeBanner");
      const startBtn = $("btnStartExam");
      if (active) {
        banner.classList.add("show");
        const ansCount = Object.keys(active.answers || {}).length;
        const secName = active.section === "listening" ? "Phần 1 · Listening" : "Phần 2 · Reading";
        const rem = active.section === "listening" ? fmtMMSS(active.listeningRemainSec) : fmtMMSS(active.readingRemainSec);
        $("resumeDesc").textContent = `${active.title} · ${secName} · Đã làm ${ansCount}/${active.totalQuestions} câu · Còn ${rem}`;
        const pct = Math.max(3, Math.round((ansCount / Math.max(1, active.totalQuestions)) * 100));
        if ($("resumeFill")) $("resumeFill").style.width = `${pct}%`;
        startBtn.className = "btn-outline-brand";
        startBtn.querySelector("span").textContent = "Tạo bài thi mới";
      } else {
        banner.classList.remove("show");
        startBtn.className = "btn-primary";
        startBtn.querySelector("span").textContent = "Bắt đầu thi 120 phút";
      }

      const hist = getExamHistory();
      const hCard = $("historyCard");
      const hList = $("historyList");
      if (hist.length > 0) {
        hCard.style.display = "flex";
        $("historyCount").textContent = `${hist.length} lần thi`;
        hList.innerHTML = "";
        hist.forEach((h, i) => {
          const row = document.createElement("div");
          row.className = "hist-row";
          const dt = new Date(h.finishedAt).toLocaleString("vi-VN", { hour12: false, day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
          row.innerHTML = `
            <div>
              <div style="font-weight:700;">${h.title}</div>
              <div style="font-size:12px;color:var(--muted);">${dt} · Đúng ${h.totalRight}/${h.totalQuestions} (Nghe ${h.lScore} · Đọc ${h.rScore})</div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="hist-score">${h.totalScore}</span>
              ${h.details ? `<button class="btn-ghost" data-hidx="${i}">Xem lại</button>` : ""}
            </div>`;
          const btn = row.querySelector("button");
          if (btn) btn.onclick = () => showExamResult(h);
          hList.appendChild(row);
        });
      } else {
        hCard.style.display = "none";
      }
    }

    function startNewExam() {
      const src = $("examSourceSelect").value;
      const audioMode = $("examAudioMode").value;
      const built = buildMixedExamUnits(src);
      const title = src === "mix_1_2" ? "TOEIC Trộn Test 1 & Test 2" : (state.decks.find((d) => d.id === src)?.title || "TOEIC Mock");
      state.exam = {
        id: "exam_" + Date.now(),
        title,
        audioMode,
        startedAt: Date.now(),
        section: "listening",       // 'listening' | 'reading'
        listeningLocked: false,
        unitIdx: 0,
        listeningRemainSec: 45 * 60,
        readingRemainSec: 75 * 60,
        answers: {},                // { [examNo]: 'A'|'B'|'C'|'D' }
        flags: {},                  // { [examNo]: true }
        playedUnits: {},            // { [unitIdx]: true }
        listeningUnits: built.listeningUnits,
        readingUnits: built.readingUnits,
        totalQuestions: built.totalQuestions,
      };
      saveActiveExam();
      enterExamRoom();
    }

    function resumeSavedExam() {
      const saved = loadActiveExam();
      if (!saved) return;
      state.exam = saved;
      enterExamRoom();
    }

    function enterExamRoom() {
      $("examLobby").style.display = "none";
      $("examResult").classList.remove("show");
      $("examRoom").classList.add("show");
      startExamTimer();
      renderExamUnit(true);
    }

    function leaveExamRoomToLobby() {
      stopExamTimer();
      audioCtl.stop();
      if (state.exam) saveActiveExam();
      $("examRoom").classList.remove("show");
      $("examResult").classList.remove("show");
      $("examLobby").style.display = "flex";
      renderExamLobby();
    }

    function startExamTimer() {
      stopExamTimer();
      state.examSaveCounter = 0;
      state.examTimerHandle = setInterval(() => {
        if (!state.exam || state.mode !== "exam") return;
        if (state.exam.section === "listening") {
          state.exam.listeningRemainSec = Math.max(0, state.exam.listeningRemainSec - 1);
          $("phaseTimerVal").textContent = fmtMMSS(state.exam.listeningRemainSec);
          if (state.exam.listeningRemainSec <= 0) {
            transitionToReading(true);
            return;
          }
        } else {
          state.exam.readingRemainSec = Math.max(0, state.exam.readingRemainSec - 1);
          $("phaseTimerVal").textContent = fmtMMSS(state.exam.readingRemainSec);
          if (state.exam.readingRemainSec <= 0) {
            submitExam(true);
            return;
          }
        }
        state.examSaveCounter++;
        if (state.examSaveCounter >= 5) {
          state.examSaveCounter = 0;
          saveActiveExam();
        }
      }, 1000);
    }

    function stopExamTimer() {
      if (state.examTimerHandle) {
        clearInterval(state.examTimerHandle);
        state.examTimerHandle = null;
      }
    }

    function transitionToReading(autoByTime = false) {
      if (!state.exam || state.exam.section === "reading") return;
      audioCtl.stop();
      state.exam.section = "reading";
      state.exam.listeningLocked = true;
      state.exam.unitIdx = 0;
      saveActiveExam();
      showToast(autoByTime ? "Hết 45 phút Nghe — đã khóa Listening và mở 75 phút Reading" : "Đã khóa Listening — bắt đầu 75 phút Reading");
      renderExamUnit(false);
    }

    function getCurrentExamUnits() {
      return state.exam.section === "listening" ? state.exam.listeningUnits : state.exam.readingUnits;
    }

    function renderExamUnit(autoPlayAudio = false) {
      const ex = state.exam;
      if (!ex) return;
      const isL = ex.section === "listening";
      const units = getCurrentExamUnits();
      ex.unitIdx = Math.max(0, Math.min(ex.unitIdx, units.length - 1));
      const unit = units[ex.unitIdx];

      // Section pills & locks
      const lPill = $("secListeningPill");
      const rPill = $("secReadingPill");
      const lAns = ex.listeningUnits.flatMap((u) => u.questions).filter((q) => ex.answers[q.examNo]).length;
      const rAns = ex.readingUnits.flatMap((u) => u.questions).filter((q) => ex.answers[q.examNo]).length;
      const lTot = ex.listeningUnits.flatMap((u) => u.questions).length;
      const rTot = ex.readingUnits.flatMap((u) => u.questions).length;

      if (isL) {
        lPill.className = "sec-pill active";
        $("secListeningLbl").textContent = `Listening (${lAns}/${lTot})`;
        rPill.className = "sec-pill locked";
        $("secReadingIco").innerHTML = SVG.lockSm;
        $("secReadingLbl").textContent = "Reading (Khóa)";
        $("phaseTimerVal").textContent = fmtMMSS(ex.listeningRemainSec);
        $("btnSubmitExam").style.display = "none";
        // Allow transitioning to Reading once user reaches the final listening unit (or anytime in practice audio mode)
        $("btnFinishListening").style.display = (ex.unitIdx >= units.length - 1 || ex.audioMode === "practice") ? "inline-flex" : "none";
      } else {
        lPill.className = "sec-pill done";
        $("secListeningLbl").textContent = `Listening (Đã khóa · ${lAns}/${lTot})`;
        rPill.className = "sec-pill active";
        $("secReadingIco").innerHTML = SVG.bookSm;
        $("secReadingLbl").textContent = `Reading (${rAns}/${rTot})`;
        $("phaseTimerVal").textContent = fmtMMSS(ex.readingRemainSec);
        $("btnFinishListening").style.display = "none";
        $("btnSubmitExam").style.display = "inline-flex";
      }

      // Progress bar on top
      const totalAns = Object.keys(ex.answers).length;
      $("progressFill").style.width = `${Math.round((totalAns / ex.totalQuestions) * 100)}%`;

      // Layout: split when Part 1 (photo), graphic (P3-4), or passages (P6-7)
      const hasLeftMedia = isL ? (!!unit.image || !!unit.graphic) : (unit.passageImages && unit.passageImages.length > 0);
      $("examWorkArea").classList.toggle("split", hasLeftMedia);
      $("examLeftPanel").style.display = hasLeftMedia ? "flex" : "none";
      $("leftAudioSlot").innerHTML = "";
      $("rightAudioSlot").innerHTML = "";
      $("leftMediaSlot").innerHTML = "";

      const qRange = unit.questions.length === 1
        ? `Câu ${unit.questions[0].examNo}`
        : `Câu ${unit.questions[0].examNo}–${unit.questions[unit.questions.length - 1].examNo}`;

      // Build audio player for Listening
      audioCtl.stop();
      if (isL) {
        const audioHost = hasLeftMedia ? $("leftAudioSlot") : $("rightAudioSlot");
        const alreadyPlayed = !!ex.playedUnits[ex.unitIdx];
        const canPlay = ex.audioMode === "practice" || !alreadyPlayed;
        const durSec = (unit.audioEnd != null && unit.audioStart != null) ? Math.max(1, Math.round(unit.audioEnd - unit.audioStart)) : 0;

        const bar = document.createElement("div");
        bar.className = "audio-bar";
        bar.innerHTML = `
          <button id="examPlayBtn" class="audio-play-btn" type="button" ${canPlay ? "" : "disabled"}>${SVG.playSm}</button>
          <div class="audio-info">
            <div class="audio-info-top">
              <span id="examAudioTxt">${alreadyPlayed && ex.audioMode === "strict" ? "Đã phát xong 1 lượt (chuẩn thi thật)" : `Audio Part ${unit.part} · ${qRange}`}</span>
              <span id="examAudioTime">00:00 / ${fmtMMSS(durSec)}</span>
            </div>
            <div class="audio-track"><div id="examAudioProg" class="audio-prog"></div></div>
          </div>
          <span class="audio-tag">${ex.audioMode === "strict" ? "1 lượt" : "Luyện nghe"}</span>`;
        audioHost.appendChild(bar);

        const triggerPlay = () => {
          if (ex.audioMode === "strict" && ex.playedUnits[ex.unitIdx]) return;
          const playBtn = $("examPlayBtn");
          if (audioCtl.playing) {
            if (ex.audioMode === "practice") {
              audioCtl.stop();
              playBtn.innerHTML = SVG.playSm;
            }
            return;
          }
          if (!unit.audioFile || unit.audioStart == null) {
            showToast("Bộ đề này không có file MP3 kèm theo");
            return;
          }
          playBtn.innerHTML = SVG.pauseSm;
          $("examAudioTxt").textContent = `Đang phát ${qRange}...`;
          audioCtl.playSegment(unit.audioFile, unit.audioStart, unit.audioEnd, {
            onFail: () => {
              const pb = $("examPlayBtn");
              if (pb) pb.innerHTML = SVG.playSm;
              const txt = $("examAudioTxt");
              if (txt) txt.textContent = `Nhấn nút Phát để nghe ${qRange}`;
            },
            onTick: (cur) => {
              const elap = Math.max(0, cur - unit.audioStart);
              const pct = Math.min(100, (elap / Math.max(1, unit.audioEnd - unit.audioStart)) * 100);
              const prog = $("examAudioProg");
              const tEl = $("examAudioTime");
              if (prog) prog.style.width = `${pct}%`;
              if (tEl) tEl.textContent = `${fmtMMSS(elap)} / ${fmtMMSS(durSec)}`;
            },
            onEnd: (finished) => {
              if (!finished) return;
              ex.playedUnits[ex.unitIdx] = true;
              saveActiveExam();
              const pb = $("examPlayBtn");
              if (pb) {
                pb.innerHTML = SVG.playSm;
                if (ex.audioMode === "strict") pb.disabled = true;
              }
              const txt = $("examAudioTxt");
              if (txt) txt.textContent = `Đã phát xong ${qRange}`;
              // In strict mode, auto advance cleanly to next listening unit
              if (ex.audioMode === "strict" && state.mode === "exam" && state.exam === ex && ex.section === "listening") {
                if (ex.unitIdx < units.length - 1) {
                  setTimeout(() => {
                    if (state.exam === ex && ex.section === "listening") {
                      ex.unitIdx += 1;
                      saveActiveExam();
                      renderExamUnit(true);
                    }
                  }, 1200);
                } else {
                  $("btnFinishListening").style.display = "inline-flex";
                  $("btnExamNext").disabled = false;
                  showToast("Đã hết băng Listening — nhấn Sang Reading để tiếp tục");
                }
              }
            }
          });
        };

        $("examPlayBtn").onclick = triggerPlay;
        if (autoPlayAudio && canPlay && unit.audioFile) {
          setTimeout(triggerPlay, 250);
        }
      }

      // Render left media if any
      if (hasLeftMedia) {
        if (isL) {
          $("leftPanelTitle").textContent = unit.image ? `PART 1 · ${qRange}` : `PART ${unit.part} · HÌNH ĐÍNH KÈM`;
          $("leftPanelMeta").textContent = "Đề gốc";
          const img = document.createElement("img");
          img.src = unit.image || unit.graphic;
          img.className = "media-img" + (unit.image ? " part1-exam" : "");
          $("leftMediaSlot").appendChild(img);
        } else {
          $("leftPanelTitle").textContent = `PART ${unit.part} · ĐOẠN VĂN ${qRange}`;
          $("leftPanelMeta").textContent = `${unit.passageImages.length} trang`;
          unit.passageImages.forEach((src) => {
            const img = document.createElement("img");
            img.src = src;
            img.className = "media-img";
            $("leftMediaSlot").appendChild(img);
          });
        }
      }

      // Render questions on right panel
      $("rightPanelTitle").textContent = `PART ${unit.part} · ${qRange}`;
      $("rightPanelMeta").textContent = unit.part <= 2 ? "Nghe băng & chọn đáp án (giấu chữ chuẩn TOEIC)" : "Chọn A, B, C hoặc D";

      const qSlot = $("examQuestionsSlot");
      qSlot.innerHTML = "";
      unit.questions.forEach((q) => {
        const card = document.createElement("div");
        card.className = "eq-card";
        const isBlind = q.part === 1 || q.part === 2; // Strictly hidden in mock exam just like real TOEIC
        const isFlagged = !!ex.flags[q.examNo];
        const qText = isBlind
          ? (q.part === 1 ? "Nghe 4 câu mô tả tranh và chọn đáp án đúng." : "Nghe câu hỏi và 3 câu trả lời, chọn đáp án phù hợp nhất.")
          : (q.part === 6 ? `Chọn đáp án điền vào chỗ trống [${q.origQ}] trong đoạn văn.` : q.front);

        const head = document.createElement("div");
        head.className = "eq-head";
        head.innerHTML = `<span><span class="eq-num">${q.examNo}.</span>${qText}</span>`;
        if (!isL) {
          const fBtn = document.createElement("button");
          fBtn.className = "flag-btn" + (isFlagged ? " flagged" : "");
          fBtn.type = "button";
          fBtn.title = "Gắn cờ kiểm tra lại";
          fBtn.innerHTML = SVG.flagSm;
          fBtn.onclick = () => {
            ex.flags[q.examNo] = !ex.flags[q.examNo];
            fBtn.classList.toggle("flagged", !!ex.flags[q.examNo]);
            saveActiveExam();
            renderOmr();
          };
          head.appendChild(fBtn);
        }
        card.appendChild(head);

        const optsWrap = document.createElement("div");
        const keys = q.part === 2 ? ["A", "B", "C"] : ["A", "B", "C", "D"];
        optsWrap.className = "eq-opts" + (isBlind ? (keys.length === 3 ? " blind-grid-3" : " blind-grid") : "");

        keys.forEach((k) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "eq-opt" + (ex.answers[q.examNo] === k ? " picked" : "");
          if (isBlind) {
            btn.textContent = `(${k})`;
          } else {
            btn.innerHTML = `<span class="eq-dot">${k}</span><span>${q.options[k] || ""}</span>`;
          }
          btn.onclick = () => {
            ex.answers[q.examNo] = k;
            saveActiveExam();
            optsWrap.querySelectorAll(".eq-opt").forEach((x) => x.classList.remove("picked"));
            btn.classList.add("picked");
            renderOmr();
            // Update counts
            const allAns = Object.keys(ex.answers).length;
            $("progressFill").style.width = `${Math.round((allAns / ex.totalQuestions) * 100)}%`;
          };
          optsWrap.appendChild(btn);
        });
        card.appendChild(optsWrap);
        qSlot.appendChild(card);
      });

      // Nav buttons: lock both Prev & Next during Listening (strict mode) so audio paces the exam
      const lockListenNav = isL && ex.audioMode === "strict";
      const lastListenDone = isL && ex.unitIdx >= units.length - 1 && !!ex.playedUnits[ex.unitIdx];
      $("btnExamPrev").disabled = ex.unitIdx === 0 || lockListenNav;
      $("btnExamNext").disabled = lockListenNav && !lastListenDone;
      $("btnExamNext").textContent = ex.unitIdx >= units.length - 1 ? (isL ? "Sang Reading" : "Nộp bài") : "Tiếp";
      if (isL && ex.audioMode === "strict") {
        $("btnFinishListening").style.display = lastListenDone ? "inline-flex" : "none";
      }

      renderOmr();
      $("examLeftPanel").scrollTop = 0;
      $("examRightPanel").scrollTop = 0;
    }

    function renderOmr() {
      const ex = state.exam;
      if (!ex) return;
      const isL = ex.section === "listening";
      const units = getCurrentExamUnits();
      const allQs = units.flatMap((u, uIdx) => u.questions.map((q) => ({ q, uIdx })));
      const done = allQs.filter(({ q }) => ex.answers[q.examNo]).length;
      $("omrTitle").textContent = isL ? "Phiếu Nghe (1–100)" : "Phiếu Đọc (101–200)";
      $("omrCount").textContent = `${done}/${allQs.length}`;

      const grid = $("omrGrid");
      grid.innerHTML = "";
      allQs.forEach(({ q, uIdx }) => {
        const b = document.createElement("button");
        b.type = "button";
        const isCur = uIdx === ex.unitIdx;
        const isAns = !!ex.answers[q.examNo];
        const isFlag = !!ex.flags[q.examNo];
        b.className = "omr-btn" + (isCur ? " cur" : (isFlag ? " flag" : (isAns ? " ans" : ""))) + (isL && ex.audioMode === "strict" && !isCur ? " locked-cell" : "");
        b.textContent = q.examNo;
        b.onclick = () => {
          if (isL && ex.audioMode === "strict") {
            if (uIdx !== ex.unitIdx) showToast("Đang làm bài Nghe — tự chuyển câu theo audio");
            return;
          }
          ex.unitIdx = uIdx;
          saveActiveExam();
          renderExamUnit(isL);
        };
        grid.appendChild(b);
      });
    }

    function submitExam(autoByTime = false) {
      const ex = state.exam;
      if (!ex) return;
      if (!autoByTime) {
        const rQs = ex.readingUnits.flatMap((u) => u.questions);
        const unanswered = rQs.filter((q) => !ex.answers[q.examNo]).length;
        if (unanswered > 0 && !confirm(`Còn ${unanswered} câu Reading chưa chọn. Bạn chắc chắn muốn nộp bài?`)) {
          return;
        }
      }
      stopExamTimer();
      audioCtl.stop();

      const allQs = [...ex.listeningUnits.flatMap((u) => u.questions), ...ex.readingUnits.flatMap((u) => u.questions)];
      let lRight = 0, rRight = 0;
      const partStats = {};
      for (let p = 1; p <= 7; p++) partStats[p] = { right: 0, total: 0 };

      const details = allQs.map((q) => {
        const chosen = ex.answers[q.examNo] || "";
        const ok = chosen === q.ans;
        partStats[q.part].total++;
        if (ok) {
          partStats[q.part].right++;
          if (q.part <= 4) lRight++; else rRight++;
        }
        return {
          examNo: q.examNo,
          part: q.part,
          front: q.front,
          chosen,
          ans: q.ans,
          ok,
          answerText: q.answerText,
          chosenText: chosen && q.options[chosen] ? `(${chosen}) ${q.options[chosen]}` : (chosen ? `(${chosen})` : "Bỏ trống"),
          skill: q.skill,
          meaning: q.meaning,
          audioFile: q.audioFile || null,
          audioStart: q.audioStart,
          audioEnd: q.audioEnd,
        };
      });

      const lScore = scaleToeicSection(lRight, true);
      const rScore = scaleToeicSection(rRight, false);
      const resultObj = {
        id: ex.id,
        title: ex.title,
        finishedAt: Date.now(),
        totalQuestions: allQs.length,
        totalRight: lRight + rRight,
        lRight,
        rRight,
        lScore,
        rScore,
        totalScore: lScore + rScore,
        usedSec: (45 * 60 - ex.listeningRemainSec) + (75 * 60 - ex.readingRemainSec),
        partStats,
        details,
      };

      const hist = getExamHistory();
      hist.unshift(resultObj);
      saveExamHistory(hist);

      state.exam = null;
      saveActiveExam();
      showExamResult(resultObj);
    }

    function showExamResult(res) {
      state.viewingResult = res;
      state.reviewFilter = "wrong";
      state.reviewPart = 0;
      $("examLobby").style.display = "none";
      $("examRoom").classList.remove("show");
      $("examResult").classList.add("show");

      $("resTotal").textContent = res.totalScore;
      $("resLScore").textContent = res.lScore;
      $("resRScore").textContent = res.rScore;
      $("resLSub").textContent = `Listening (${res.lRight}/100)`;
      $("resRSub").textContent = `Reading (${res.rRight}/100)`;
      const h = Math.floor(res.usedSec / 3600);
      const m = Math.floor((res.usedSec % 3600) / 60);
      $("resMeta").textContent = `Đúng ${res.totalRight}/${res.totalQuestions} câu · Thời gian: ${h}g ${m}p`;

      renderReviewList();
    }

    function renderReviewList() {
      const res = state.viewingResult;
      if (!res) return;

      const pWrap = $("resPartStats");
      pWrap.innerHTML = "";
      for (let p = 1; p <= 7; p++) {
        const st = res.partStats[p] || { right: 0, total: 0 };
        const el = document.createElement("div");
        el.className = "p-stat" + (state.reviewPart === p ? " active" : "");
        el.innerHTML = `<div class="pn">P${p}</div><div class="pv">${st.right}/${st.total}</div>`;
        el.onclick = () => {
          state.reviewPart = state.reviewPart === p ? 0 : p;
          renderReviewList();
        };
        pWrap.appendChild(el);
      }

      const list = $("resReviewList");
      list.innerHTML = "";
      const items = (res.details || []).filter((d) => {
        if (state.reviewFilter === "wrong" && d.ok) return false;
        if (state.reviewPart && d.part !== state.reviewPart) return false;
        return true;
      });

      if (items.length === 0) {
        list.innerHTML = `<div style="text-align:center;color:var(--muted);padding:24px;font-size:13.5px;">Không có câu nào trong bộ lọc này.</div>`;
        return;
      }

      items.forEach((d) => {
        const card = document.createElement("div");
        card.className = "rev-card";
        const top = document.createElement("div");
        top.className = "rev-top";
        top.innerHTML = `
          <span>Q.${d.examNo} · Part ${d.part} · ${d.front || ""}</span>
          <div class="rev-badges">
            ${d.ok ? "" : `<span class="b-wrong">Chọn: ${d.chosenText}</span>`}
            <span class="b-right">Đúng: ${d.answerText || `(${d.ans})`}</span>
          </div>`;

        if (d.audioFile && d.audioStart != null) {
          const playB = document.createElement("button");
          playB.className = "btn-ghost";
          playB.style.padding = "2px 8px";
          playB.innerHTML = `${SVG.volSm}<span>Nghe</span>`;
          playB.onclick = () => audioCtl.playSegment(d.audioFile, d.audioStart, d.audioEnd);
          top.querySelector(".rev-badges").appendChild(playB);
        }
        card.appendChild(top);

        if (d.meaning) {
          const mEl = document.createElement("div");
          mEl.style.cssText = "font-size:12.5px;color:var(--muted);";
          mEl.textContent = `Nghĩa: ${d.meaning}`;
          card.appendChild(mEl);
        }
        if (d.skill) {
          const sEl = document.createElement("div");
          sEl.className = "rev-skill";
          sEl.textContent = d.skill;
          card.appendChild(sEl);
        }
        list.appendChild(card);
      });
    }

    // ========= MODE SWITCHING & IMPORT =========
    function switchMode(mode) {
      audioCtl.stop();
      state.rdAudioKey = "";
      if (state.mode === "exam" && state.exam && mode === "study") {
        stopExamTimer();
        saveActiveExam();
      }
      state.mode = mode;
      $("tabStudy").classList.toggle("active", mode === "study");
      $("tabExam").classList.toggle("active", mode === "exam");
      $("viewStudy").classList.toggle("active", mode === "study");
      $("viewExam").classList.toggle("active", mode === "exam");
      $("deckSelect").style.display = mode === "study" ? "inline-block" : "none";
      $("btnBlindGlobal").style.display = mode === "study" ? "grid" : "none";

      if (mode === "study") {
        renderStudy();
      } else {
        $("examRoom").classList.remove("show");
        $("examResult").classList.remove("show");
        $("examLobby").style.display = "flex";
        $("progressFill").style.width = "0%";
        renderExamLobby();
      }
    }

    function importJsonFiles(files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            if (!parsed || !Array.isArray(parsed.cards) || parsed.cards.length === 0) {
              showToast(`File ${file.name} không đúng cấu trúc deck JSON`);
              return;
            }
            if (!parsed.id) parsed.id = file.name.replace(/\.json$/i, "");
            if (!parsed.title) parsed.title = parsed.id;
            saveCustomDeck(parsed);
            loadDecks();
            state.deckId = parsed.id;
            const parts = getAvailableParts(parsed);
            selectPart(parts[0] || 1, true);
            renderExamLobby();
            showToast(`Đã nạp ${parsed.title} (${parsed.cards.length} thẻ)`);
          } catch {
            showToast(`Lỗi đọc JSON: ${file.name}`);
          }
        };
        reader.readAsText(file, "utf-8");
      });
    }

    function applyTheme(dark) {
      document.body.classList.toggle("dark", dark);
      $("themeIcon").innerHTML = dark ? SVG.sun : SVG.moon;
      localStorage.setItem(KEY_THEME, dark ? "dark" : "light");
    }

    // ========= EVENT WIRING =========
    $("tabStudy").onclick = () => switchMode("study");
    $("tabExam").onclick = () => switchMode("exam");
    $("btnGoExamFromDone").onclick = () => switchMode("exam");

    $("cardInner").onclick = () => toggleFlip();
    $("btnHint").onclick = (e) => {
      e.stopPropagation();
      state.hintShown = !state.hintShown;
      $("hintBox").classList.toggle("show", state.hintShown);
    };
    $("btnPeekText").onclick = (e) => {
      e.stopPropagation();
      state.peekCurrent = !state.peekCurrent;
      renderStudy();
    };
    $("btnBlindGlobal").onclick = () => {
      state.blindListening = !state.blindListening;
      state.peekCurrent = false;
      saveSession();
      renderStudy();
      showToast(state.blindListening ? "Đã ẩn chữ Part 1–2 để luyện tai" : "Đã hiện chữ Part 1–2 để ôn nhanh");
    };
    $("fcAudioBtn").onclick = (e) => playFlashcardAudio(e, false);
    $("btnSpeakFront").onclick = (e) => playFlashcardAudio(e, false);
    $("btnSpeakBack").onclick = (e) => playFlashcardAudio(e, true);
    $("btnStarFront").onclick = toggleStar;
    $("btnStarBack").onclick = toggleStar;
    $("btnMiss").onclick = () => judgeCard("missed");
    $("btnGot").onclick = () => judgeCard("known");

    $("btnShuffle").onclick = () => {
      state.shuffleEnabled = !state.shuffleEnabled;
      buildPartQueue(state.shuffleEnabled);
      renderStudy();
      showToast(state.shuffleEnabled ? `Đã bật trộn thứ tự Part ${state.part}` : `Đã chuyển sang tuần tự (Q.${state.queue[0]?.q || ""}+)`);
    };
    $("btnFilterMissed").onclick = () => {
      state.filterMissed = !state.filterMissed;
      buildPartQueue(state.shuffleEnabled);
      renderStudy();
      showToast(state.filterMissed ? "Đang lọc thẻ chưa nhớ" : "Hiện tất cả thẻ trong Part");
    };
    $("deckSelect").onchange = (e) => {
      state.deckId = e.target.value;
      const parts = getAvailableParts(currentDeck());
      selectPart(parts[0] || 1);
    };
    $("btnRetryPart").onclick = () => {
      audioCtl.stop();
      state.rdAudioKey = "";
      state.filterMissed = false;
      getPartCards(currentDeck(), state.part).forEach((c) => {
        if (state.progress[c.id]) state.progress[c.id].status = undefined;
        delete state.readingPicks[c.id];
      });
      saveProgress();
      buildPartQueue(state.shuffleEnabled);
      renderStudy();
    };

    // Cluster Study controls (Part 3, 4, 6, 7)
    $("btnRdPrev").onclick = () => {
      if (state.readingIdx <= 0) return;
      audioCtl.stop();
      state.rdAudioKey = "";
      state.readingIdx -= 1;
      saveSession();
      renderStudy();
    };
    $("btnRdNext").onclick = () => {
      audioCtl.stop();
      state.rdAudioKey = "";
      state.readingIdx += 1;
      saveSession();
      renderStudy();
    };
    $("btnRdShuffle").onclick = () => {
      audioCtl.stop();
      state.rdAudioKey = "";
      state.shuffleEnabled = !state.shuffleEnabled;
      buildPartQueue(state.shuffleEnabled);
      renderStudy();
      showToast(state.shuffleEnabled ? `Đã bật trộn các đoạn Part ${state.part}` : `Đã chuyển Part ${state.part} sang tuần tự`);
    };
    $("btnRdFilter").onclick = () => {
      audioCtl.stop();
      state.rdAudioKey = "";
      state.filterMissed = !state.filterMissed;
      buildPartQueue(state.shuffleEnabled);
      renderStudy();
      showToast(state.filterMissed ? "Đang lọc các đoạn còn câu chưa thuộc" : "Hiện tất cả đoạn trong Part");
    };

    // Popover & Backup
    $("btnProgressMenu").onclick = (e) => {
      e.stopPropagation();
      $("progressPopover").classList.toggle("show");
    };
    document.addEventListener("click", () => $("progressPopover").classList.remove("show"));
    $("btnExportProgress").onclick = exportFullProgress;
    $("btnImportProgress").onclick = () => $("progressInput").click();
    $("progressInput").onchange = (e) => {
      if (e.target.files?.[0]) importFullProgress(e.target.files[0]);
      e.target.value = "";
    };
    $("btnExportCsv").onclick = exportPartCsv;
    $("btnTheme").onclick = () => applyTheme(!document.body.classList.contains("dark"));

    // Deck JSON Import
    $("btnImport").onclick = () => $("fileInput").click();
    $("fileInput").onchange = (e) => {
      if (e.target.files?.length) importJsonFiles(e.target.files);
      e.target.value = "";
    };
    window.addEventListener("dragover", (e) => { e.preventDefault(); $("dropOverlay").classList.add("show"); });
    window.addEventListener("dragleave", (e) => { if (e.target === $("dropOverlay")) $("dropOverlay").classList.remove("show"); });
    window.addEventListener("drop", (e) => {
      e.preventDefault();
      $("dropOverlay").classList.remove("show");
      if (e.dataTransfer?.files?.length) importJsonFiles(e.dataTransfer.files);
    });

    // Exam Events
    $("btnStartExam").onclick = startNewExam;
    $("btnResumeExam").onclick = resumeSavedExam;
    $("btnDiscardExam").onclick = () => {
      if (confirm("Xóa bài thi đang làm dở?")) {
        state.exam = null;
        saveActiveExam();
        renderExamLobby();
      }
    };
    $("btnPauseExit").onclick = leaveExamRoomToLobby;
    $("secReadingPill").onclick = () => {
      if (state.exam && state.exam.section === "listening") {
        showToast("Phần Reading đang khóa trong 45 phút Listening");
      }
    };
    $("secListeningPill").onclick = () => {
      if (state.exam && state.exam.section === "reading") {
        showToast("Phần Listening đã khóa vĩnh viễn theo chuẩn TOEIC");
      }
    };
    $("btnFinishListening").onclick = () => {
      if (confirm("Chuyển sang Chặng 2 Reading (75 phút)? Phần Listening sẽ khóa vĩnh viễn.")) {
        transitionToReading(false);
      }
    };
    $("btnSubmitExam").onclick = () => submitExam(false);
    $("btnExamPrev").onclick = () => {
      if (!state.exam || state.exam.unitIdx <= 0) return;
      if (state.exam.section === "listening" && state.exam.audioMode === "strict") return;
      state.exam.unitIdx -= 1;
      saveActiveExam();
      renderExamUnit(state.exam.section === "listening");
    };
    $("btnExamNext").onclick = () => {
      if (!state.exam) return;
      const units = getCurrentExamUnits();
      const isStrictL = state.exam.section === "listening" && state.exam.audioMode === "strict";
      if (isStrictL && (state.exam.unitIdx < units.length - 1 || !state.exam.playedUnits[state.exam.unitIdx])) return;
      if (state.exam.unitIdx < units.length - 1) {
        state.exam.unitIdx += 1;
        saveActiveExam();
        renderExamUnit(state.exam.section === "listening");
      } else if (state.exam.section === "listening") {
        if (confirm("Đã đến cuối phần Listening. Chuyển sang Chặng 2 Reading (75 phút)?")) {
          transitionToReading(false);
        }
      } else {
        submitExam(false);
      }
    };
    $("btnBackToLobby").onclick = leaveExamRoomToLobby;
    $("btnBackToStudy").onclick = () => switchMode("study");
    $("btnRevWrong").onclick = () => { state.reviewFilter = "wrong"; renderReviewList(); };
    $("btnRevAll").onclick = () => { state.reviewFilter = "all"; renderReviewList(); };

    // Keyboard Shortcuts (Study mode)
    window.addEventListener("keydown", (e) => {
      if (state.mode !== "study") return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
      if (e.code === "Space") { e.preventDefault(); toggleFlip(); }
      else if (e.key === "1" || e.key === "ArrowLeft") judgeCard("missed");
      else if (e.key === "2" || e.key === "ArrowRight") judgeCard("known");
      else if (e.key.toLowerCase() === "h") {
        state.hintShown = !state.hintShown;
        $("hintBox").classList.toggle("show", state.hintShown);
      } else if (e.key.toLowerCase() === "s") {
        if (isReadingClusterMode() && (state.part === 3 || state.part === 4)) {
          const pb = $("rdPlayBtn");
          if (pb) pb.click();
        } else {
          playFlashcardAudio(null, state.flipped);
        }
      } else if (e.key.toLowerCase() === "f") toggleStar();
      else if (e.key.toLowerCase() === "t") {
        state.peekCurrent = !state.peekCurrent;
        renderStudy();
      } else if (e.key === "Enter" && $("completeBox").classList.contains("show") && $("btnNextPart").style.display !== "none") {
        $("btnNextPart").click();
      }
    });

    // Save state cleanly before unload
    window.addEventListener("beforeunload", () => {
      if (state.mode === "study") saveSession();
      if (state.exam) saveActiveExam();
    });

    // Init
    loadProgress();
    loadDecks();
    applyTheme(localStorage.getItem(KEY_THEME) === "dark");
    restoreFlashcardSession();
    updateExamDot();

    // PWA: Service Worker & Install prompt (works over HTTPS / GitHub Pages)
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }
    let deferredInstallPrompt = null;
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      const btn = $("btnInstallApp");
      if (btn) btn.style.display = "grid";
    });
    if ($("btnInstallApp")) {
      $("btnInstallApp").onclick = async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        $("btnInstallApp").style.display = "none";
      };
    }
