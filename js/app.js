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
      docSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
      rotateSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>',
      arrowLeftSm: '<svg class="ico ico-sm" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>',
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
      rdTranscriptModel: null,// { parsedLines, lineWordOffsets, words, wordEls, lineEls, dStart, dEnd, aEnd, lastWi, lastLi, glossBuilt }
      showTranscript: false,  // show/hide listening transcript in Part 3-4 study
      showGloss: false,       // show/hide phrase-first Vietnamese gloss across all study parts
      showSkillAll: false,    // keep blue Skill box visible across all questions in study mode
      passageForceImage: false,// temporary switch back to original image in Part 6-7 when gloss is ON
      flipped: false,
      hintShown: false,
      hintMuted: false,       // per-card temporary hide when showSkillAll is ON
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
      studiedFilter: "all",   // 'all' | 'known' | 'missed'
      studiedSelId: null,
    };

    // Audio controller for segment playback (audioStart -> audioEnd)
    const audioCtl = {
      el: $("mp3Player"),
      endAt: null,
      onEndCb: null,
      onTickCb: null,
      playing: false,
      currentSrc: "",
      rafId: null,
      startRaf() {
        this.stopRaf();
        const step = () => {
          if (!this.playing || this.endAt == null) return;
          const t = this.el.currentTime;
          if (this.onTickCb) this.onTickCb(t);
          if (t >= this.endAt) {
            const cb = this.onEndCb;
            this.stop();
            if (cb) cb(true);
            return;
          }
          this.rafId = requestAnimationFrame(step);
        };
        this.rafId = requestAnimationFrame(step);
      },
      stopRaf() {
        if (this.rafId != null) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
      },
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
          this.startRaf();
          if (p && p.catch) {
            p.catch(() => {
              this.playing = false;
              this.stopRaf();
              if (onFail) onFail();
              showToast("Nhấn nút Phát để nghe");
            });
          }
        };
        this.el.onerror = () => {
          this.playing = false;
          this.stopRaf();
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
        this.stopRaf();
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

    function escapeHtml(s) {
      return String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    }

    // Phrase-first offline Vietnamese gloss lookup (5..2 words, then key single words)
    function normGlossTok(raw) {
      return String(raw || "")
        .replace(/^[^A-Za-zÀ-ỹ0-9'-]+|[^A-Za-zÀ-ỹ0-9'-]+$/g, "")
        .replace(/[’‘]/g, "'")
        .toLowerCase();
    }

    const GLOSS_SKIP_EASY = new Set([
      "open","opened","opening","visit","page","teeth","able","question","questions","bottom",
      "online","link","phone","email","name","call","year","week","month","today","tomorrow",
      "office","room","store","shop","school","hotel","city","world","place","part","group",
      "friend","family","money","water","food","music","movie","book","table","chair","door",
      "window","car","bus","train","plane","road","street","park","house","home","floor","wall",
      "paper","letter","number","price","free","full","large","small","short","long","fast","slow",
      "easy","hard","happy","sorry","nice","fine","true","wrong","early","late","young","old"
    ]);

    function shortGloss(v) {
      if (!v) return null;
      return String(v).split(" / ")[0].trim();
    }

    function lookupWordGloss(raw) {
      const dict = window.TOEIC_WORDS;
      if (!dict) return null;
      const w = normGlossTok(raw);
      if (!w || w.length < 4 || /^\d+$/.test(w) || GLOSS_SKIP_EASY.has(w)) return null;
      if (dict[w]) return shortGloss(dict[w]);
      if (w.endsWith("ies") && w.length > 4 && !GLOSS_SKIP_EASY.has(w.slice(0, -3) + "y") && dict[w.slice(0, -3) + "y"]) return shortGloss(dict[w.slice(0, -3) + "y"]);
      if (w.endsWith("es") && w.length > 4 && !GLOSS_SKIP_EASY.has(w.slice(0, -2)) && dict[w.slice(0, -2)]) return shortGloss(dict[w.slice(0, -2)]);
      if (w.endsWith("s") && w.length > 4 && !w.endsWith("ss") && !GLOSS_SKIP_EASY.has(w.slice(0, -1)) && dict[w.slice(0, -1)]) return shortGloss(dict[w.slice(0, -1)]);
      if (w.endsWith("ied") && w.length > 4 && dict[w.slice(0, -3) + "y"]) return shortGloss(dict[w.slice(0, -3) + "y"]);
      if (w.endsWith("ed") && w.length > 5) {
        const b = w.slice(0, -2);
        if (!GLOSS_SKIP_EASY.has(b) && dict[b]) return shortGloss(dict[b]);
        if (!GLOSS_SKIP_EASY.has(b + "e") && dict[b + "e"]) return shortGloss(dict[b + "e"]);
        if (b.length > 2 && b[b.length - 1] === b[b.length - 2] && dict[b.slice(0, -1)]) return shortGloss(dict[b.slice(0, -1)]);
      }
      if (w.endsWith("ing") && w.length > 5) {
        const b = w.slice(0, -3);
        if (!GLOSS_SKIP_EASY.has(b) && dict[b]) return shortGloss(dict[b]);
        if (!GLOSS_SKIP_EASY.has(b + "e") && dict[b + "e"]) return shortGloss(dict[b + "e"]);
        if (b.length > 2 && b[b.length - 1] === b[b.length - 2] && dict[b.slice(0, -1)]) return shortGloss(dict[b.slice(0, -1)]);
      }
      if (w.endsWith("ly") && w.length > 5 && dict[w.slice(0, -2)]) return shortGloss(dict[w.slice(0, -2)]);
      return null;
    }

    function renderGlossedHtml(text, wrapTokenFn = null) {
      const str = String(text || "");
      const tokens = str.match(/\S+/g) || [];
      if (!tokens.length) return "";
      if (!state.showGloss) {
        return tokens.map((tok, i) => (wrapTokenFn ? wrapTokenFn(tok, i) : escapeHtml(tok))).join(" ");
      }
      const phrases = window.TOEIC_PHRASES || {};
      const norms = tokens.map(normGlossTok);
      const out = [];
      let i = 0;
      while (i < tokens.length) {
        let matchedLen = 0;
        let matchedVi = null;
        const maxLen = Math.min(5, tokens.length - i);
        for (let len = maxLen; len >= 2; len--) {
          let crossesBreak = false;
          for (let k = 0; k < len - 1; k++) {
            if (/[.!?;:]$/.test(tokens[i + k])) { crossesBreak = true; break; }
          }
          if (crossesBreak) continue;
          const cand = norms.slice(i, i + len).join(" ");
          if (phrases[cand]) {
            matchedLen = len;
            matchedVi = phrases[cand];
            break;
          }
        }
        if (matchedLen > 0) {
          const inner = [];
          for (let k = 0; k < matchedLen; k++) {
            const idx = i + k;
            inner.push(wrapTokenFn ? wrapTokenFn(tokens[idx], idx) : escapeHtml(tokens[idx]));
          }
          out.push(`<ruby class="gl"><span class="gl-base">${inner.join(" ")}</span><rt>${escapeHtml(matchedVi)}</rt></ruby>`);
          i += matchedLen;
          continue;
        }
        const singleVi = lookupWordGloss(tokens[i]);
        const tokHtml = wrapTokenFn ? wrapTokenFn(tokens[i], i) : escapeHtml(tokens[i]);
        if (singleVi) {
          out.push(`<ruby class="gl"><span class="gl-base">${tokHtml}</span><rt>${escapeHtml(singleVi)}</rt></ruby>`);
        } else {
          out.push(tokHtml);
        }
        i += 1;
      }
      return out.join(" ");
    }

    function updateGlossButton() {
      const btn = $("btnGlossGlobal");
      if (!btn) return;
      btn.classList.toggle("active", state.showGloss);
      btn.title = state.showGloss
        ? "Đang bật dịch cụm từ khó (Bấm hoặc G để tắt)"
        : "Bật dịch cụm từ khó bên dưới chữ (G)";
    }

    function updateSkillGlobalButton() {
      const btn = $("btnSkillGlobal");
      if (!btn) return;
      btn.classList.toggle("active", state.showSkillAll);
      btn.title = state.showSkillAll
        ? "Đang bật hiện Skill xuyên suốt (Bấm hoặc K để tắt)"
        : "Bật hiện Skill xuyên suốt trên mọi câu (K)";
    }

    function isCardHintVisible() {
      return state.showSkillAll ? !state.hintMuted : state.hintShown;
    }

    function toggleLocalHint() {
      if (state.showSkillAll) {
        state.hintMuted = !state.hintMuted;
      } else {
        state.hintShown = !state.hintShown;
      }
      $("hintBox").classList.toggle("show", isCardHintVisible());
    }

    function renderTranscriptSlotHtml() {
      const m = state.rdTranscriptModel;
      const tSlot = $("rdTranscriptSlot");
      if (!m || !tSlot || !Array.isArray(m.parsedLines)) return;
      const prevWi = m.lastWi;
      const prevLi = m.lastLi;
      const lineHtmls = m.parsedLines.map((pl, li) => {
        const spkHtml = pl.spk ? `<span class="t-spk">${escapeHtml(pl.spk)}</span>` : "";
        const baseWi = m.lineWordOffsets[li] || 0;
        const wHtml = renderGlossedHtml(pl.body, (tok, ti) => `<span class="t-w" data-wi="${baseWi + ti}">${escapeHtml(tok)}</span>`);
        return `<div class="t-line" data-li="${li}">${spkHtml}${wHtml}</div>`;
      });
      tSlot.innerHTML = lineHtmls.join("");
      m.wordEls = Array.from(tSlot.querySelectorAll(".t-w"));
      m.lineEls = Array.from(tSlot.querySelectorAll(".t-line"));
      m.glossBuilt = state.showGloss;
      m.lastWi = -1;
      m.lastLi = -1;
      if (prevLi >= 0 && m.lineEls[prevLi]) {
        m.lineEls[prevLi].classList.add("active");
        m.lastLi = prevLi;
      }
      if (prevWi >= 0 && m.wordEls[prevWi]) {
        m.wordEls[prevWi].classList.add("w-hl");
        m.lastWi = prevWi;
      }
    }

    // Live word highlight controller for Web Speech TTS
    const ttsHl = {
      el: null,
      origText: "",
      timer: null,
      fallbackDelay: null,
      boundaryFired: false,
      cachedVoice: null,
      pickBestVoice() {
        if (!("speechSynthesis" in window)) return null;
        const voices = window.speechSynthesis.getVoices() || [];
        if (!voices.length) return this.cachedVoice;
        const enVoices = voices.filter((v) => /^en([-_]|$)/i.test(v.lang || ""));
        if (!enVoices.length) return null;

        const score = (v) => {
          const name = (v.name || "").toLowerCase();
          const lang = (v.lang || "").toLowerCase().replace("_", "-");
          let s = 0;
          if (lang === "en-us") s += 30;
          else if (lang === "en-gb") s += 24;
          else if (lang === "en-au" || lang === "en-ca") s += 16;
          else s += 5;

          if (name.includes("natural") && name.includes("online")) s += 120;
          else if (name.includes("natural") || name.includes("neural") || name.includes("enhanced") || name.includes("premium")) s += 90;

          if (/\b(ava|aria|emma|jenny|andrew|brian|guy|sonia|ryan)\b/.test(name)) s += 45;
          if (name.includes("google us english")) s += 110;
          else if (name.includes("google uk english")) s += 100;
          else if (name.includes("google") && name.includes("english")) s += 85;
          if (/\b(samantha|allison|alex|daniel|karen|moira|nicky)\b/.test(name)) s += 75;
          if (/\b(david|mark|george|hazel|zira)\b/.test(name) && !name.includes("natural")) s -= 15;
          return s;
        };

        enVoices.sort((a, b) => score(b) - score(a));
        this.cachedVoice = enVoices[0];
        return this.cachedVoice;
      },
      stop() {
        if (this.timer) { clearTimeout(this.timer); this.timer = null; }
        if (this.fallbackDelay) { clearTimeout(this.fallbackDelay); this.fallbackDelay = null; }
        this._utt = null;
        if ("speechSynthesis" in window) {
          try { window.speechSynthesis.cancel(); } catch {}
        }
        if (this.el) {
          this.el.textContent = this.origText;
          this.el = null;
          this.origText = "";
        }
        this.boundaryFired = false;
      },
      speak(spokenText, targetEl) {
        this.stop();
        if (!spokenText || !("speechSynthesis" in window)) return;
        let spans = [];
        let wordMeta = [];
        if (targetEl && targetEl.style.display !== "none" && targetEl.textContent && !targetEl.querySelector("ruby")) {
          const full = targetEl.textContent;
          const idxInFull = full.indexOf(spokenText);
          const prefix = idxInFull >= 0 ? full.slice(0, idxInFull) : "";
          const body = idxInFull >= 0 ? full.slice(idxInFull, idxInFull + spokenText.length) : full;
          const suffix = idxInFull >= 0 ? full.slice(idxInFull + spokenText.length) : "";
          this.el = targetEl;
          this.origText = full;

          let html = escapeHtml(prefix);
          let pos = 0;
          const re = /\S+/g;
          let m;
          let wi = 0;
          while ((m = re.exec(body)) !== null) {
            if (m.index > pos) html += escapeHtml(body.slice(pos, m.index));
            html += `<span class="tts-w" data-wi="${wi}">${escapeHtml(m[0])}</span>`;
            wordMeta.push({ start: m.index, end: m.index + m[0].length });
            wi++;
            pos = m.index + m[0].length;
          }
          if (pos < body.length) html += escapeHtml(body.slice(pos));
          html += escapeHtml(suffix);
          targetEl.innerHTML = html;
          spans = Array.from(targetEl.querySelectorAll(".tts-w"));
        }

        let activeWi = -1;
        const setWord = (idx) => {
          if (idx < 0 || idx >= spans.length || idx === activeWi) return;
          if (activeWi >= 0 && spans[activeWi]) spans[activeWi].classList.remove("w-hl");
          spans[idx].classList.add("w-hl");
          activeWi = idx;
        };

        const u = new SpeechSynthesisUtterance(spokenText);
        this._utt = u;
        const bestVoice = this.pickBestVoice();
        if (bestVoice) {
          u.voice = bestVoice;
          u.lang = bestVoice.lang || "en-US";
        } else {
          u.lang = "en-US";
        }
        u.rate = 0.94;
        u.pitch = 1.0;

        const clearFallback = () => {
          if (this.timer) { clearTimeout(this.timer); this.timer = null; }
          if (this.fallbackDelay) { clearTimeout(this.fallbackDelay); this.fallbackDelay = null; }
        };

        // Start weighted fallback ONLY after audio actually begins AND only if voice never emits onboundary
        u.onstart = () => {
          if (spans.length === 0) return;
          const isSingleWord = spans.length === 1;
          if (isSingleWord) {
            setWord(0);
            return;
          }
          // Wait 850ms post-onstart so Edge Natural voices' real onboundary always wins with 0ms drift
          this.fallbackDelay = setTimeout(() => {
            if (this.boundaryFired || !this.el) return;
            const weights = wordMeta.map((w) => Math.max(2, (w.end - w.start)) + 1.6);
            const scheduleNext = (idx) => {
              if (this.boundaryFired || !this.el || idx >= spans.length) return;
              setWord(idx);
              const durMs = Math.max(150, Math.min(460, Math.round(weights[idx] * 48)));
              this.timer = setTimeout(() => scheduleNext(idx + 1), durMs);
            };
            scheduleNext(0);
          }, 850);
        };
        u.onboundary = (ev) => {
          if (ev.name && ev.name !== "word") return;
          this.boundaryFired = true;
          clearFallback();
          const ci = ev.charIndex || 0;
          let found = 0;
          for (let i = 0; i < wordMeta.length; i++) {
            if (ci >= wordMeta[i].start) found = i;
            if (ci < wordMeta[i].end) break;
          }
          setWord(found);
        };
        const finish = () => {
          clearFallback();
          this._utt = null;
          if (this.el) {
            this.el.textContent = this.origText;
            this.el = null;
            this.origText = "";
          }
        };
        u.onend = finish;
        u.onerror = finish;
        window.speechSynthesis.speak(u);
      }
    };

    function clearListenHighlights() {
      const m = state.rdTranscriptModel;
      if (m) {
        if (m.lastWi >= 0 && m.wordEls[m.lastWi]) m.wordEls[m.lastWi].classList.remove("w-hl");
        if (m.lastLi >= 0 && m.lineEls[m.lastLi]) m.lineEls[m.lastLi].classList.remove("active");
        m.lastWi = -1;
        m.lastLi = -1;
      }
      document.querySelectorAll("#rdQuestionsSlot .rd-card.speaking-q").forEach((el) => el.classList.remove("speaking-q"));
      document.querySelectorAll("#frontOptions .opt-btn.speaking").forEach((el) => el.classList.remove("speaking"));
      const ft = $("frontText");
      if (ft) ft.classList.remove("speaking");
    }

    function updateTranscriptHighlight(cur) {
      const m = state.rdTranscriptModel;
      if (!m) return;
      const qCards = Array.from(document.querySelectorAll("#rdQuestionsSlot .rd-card"));
      qCards.forEach((c) => c.classList.remove("speaking-q"));

      if (cur >= m.dStart - 0.05 && cur <= m.dEnd + 0.05 && m.words.length > 0) {
        // Find word whose exact [tStart, tEnd] covers current playback time
        let wi = -1;
        for (let i = 0; i < m.words.length; i++) {
          const w = m.words[i];
          if (cur >= w.tStart && cur <= w.tEnd) { wi = i; break; }
          if (cur < w.tStart) {
            // Inside a brief pause between speaker turns -> keep previous line lit, wait on word
            wi = i > 0 ? i - 1 : 0;
            break;
          }
        }
        if (wi < 0) wi = m.words.length - 1;
        const li = m.words[wi].li;
        if (m.lastWi !== wi) {
          if (m.lastWi >= 0 && m.wordEls[m.lastWi]) m.wordEls[m.lastWi].classList.remove("w-hl");
          if (m.wordEls[wi]) m.wordEls[wi].classList.add("w-hl");
          m.lastWi = wi;
        }
        if (m.lastLi !== li) {
          if (m.lastLi >= 0 && m.lineEls[m.lastLi]) m.lineEls[m.lastLi].classList.remove("active");
          const lineEl = m.lineEls[li];
          if (lineEl) {
            lineEl.classList.add("active");
            const slot = $("rdTranscriptSlot");
            if (slot && slot.classList.contains("show")) {
              const targetTop = lineEl.offsetTop - slot.offsetTop - Math.max(20, (slot.clientHeight - lineEl.offsetHeight) / 2);
              slot.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
            }
          }
          m.lastLi = li;
        }
      } else if (cur > m.dEnd + 0.05 && cur <= m.aEnd + 0.5) {
        if (m.lastWi >= 0 && m.wordEls[m.lastWi]) m.wordEls[m.lastWi].classList.remove("w-hl");
        if (m.lastLi >= 0 && m.lineEls[m.lastLi]) m.lineEls[m.lastLi].classList.remove("active");
        m.lastWi = -1;
        m.lastLi = -1;
        if (qCards.length > 0) {
          let qi = -1;
          if (Array.isArray(m.questionTimes) && m.questionTimes.length === qCards.length) {
            for (let i = 0; i < m.questionTimes.length; i++) {
              if (cur >= m.questionTimes[i][0] && cur <= m.questionTimes[i][1] + 0.3) { qi = i; break; }
            }
          } else {
            const qr = Math.max(0, Math.min(0.9999, (cur - m.dEnd) / Math.max(1, m.aEnd - m.dEnd)));
            qi = Math.min(qCards.length - 1, Math.floor(qr * qCards.length));
          }
          if (qi >= 0 && qCards[qi]) qCards[qi].classList.add("speaking-q");
        }
      } else {
        if (m.lastWi >= 0 && m.wordEls[m.lastWi]) m.wordEls[m.lastWi].classList.remove("w-hl");
        if (m.lastLi >= 0 && m.lineEls[m.lastLi]) m.lineEls[m.lastLi].classList.remove("active");
        m.lastWi = -1;
        m.lastLi = -1;
      }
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
        showTranscript: state.showTranscript,
        showGloss: state.showGloss,
        showSkillAll: state.showSkillAll,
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
        btn.innerHTML = `<span>Part ${p}</span><span class="p-chip-cnt">${isDone && p !== state.part ? SVG.checkSm : `${known}/${cards.length}`}</span>`;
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
      state.hintMuted = false;
      state.peekCurrent = false;
      saveSession();
    }

    function selectPart(partNum, doShuffle = state.shuffleEnabled) {
      audioCtl.stop();
      ttsHl.stop();
      clearListenHighlights();
      state.rdAudioKey = "";
      state.rdTranscriptModel = null;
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
        state.showTranscript = !!sess.showTranscript;
        state.showGloss = !!sess.showGloss;
        state.showSkillAll = !!sess.showSkillAll;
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
          state.hintMuted = false;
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

    function renderStudy(autoPlay = false) {
      const deck = currentDeck();
      if (!deck) return;
      renderDeckSelect();
      renderPartBar();
      updateBlindIcons();
      updateGlossButton();
      updateSkillGlobalButton();

      const allPartCards = getPartCards(deck, state.part);
      const knownCount = allPartCards.filter((c) => state.progress[c.id]?.status === "known").length;
      const missedCount = allPartCards.filter((c) => state.progress[c.id]?.status === "missed").length;
      const deckTotal = (deck.cards || []).length;
      const deckKnown = (deck.cards || []).filter((c) => state.progress[c.id]?.status === "known").length;

      $("fcDeckTotal").textContent = `${deckKnown}/${deckTotal}`;
      const deckPct = deckTotal ? Math.round((deckKnown / deckTotal) * 100) : 0;
      if ($("sbDeckFill")) $("sbDeckFill").style.width = `${deckPct}%`;
      $("statKnown").textContent = `Đã nhớ: ${knownCount}`;
      $("statLearning").textContent = `Đang học: ${missedCount}`;
      if ($("sbStudiedCnt")) $("sbStudiedCnt").textContent = String(knownCount + missedCount);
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

      const isP34Active = rdMode && !isDone && (state.part === 3 || state.part === 4);
      $("studyStage").classList.toggle("wide", rdMode && !isDone);
      $("fcMetaRow").classList.toggle("wide", rdMode && !isDone);
      $("fcMetaRow").classList.toggle("hidden", isP34Active);
      $("readingStudy").classList.toggle("one-page", isP34Active);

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
        renderReadingCluster(autoPlay);
        return;
      }

      ttsHl.stop();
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
      $("fcAudioLbl").textContent = "Nghe (S)";

      // Front text
      const frontEl = $("frontText");
      const hasOpts = Object.keys(card.options || {}).length > 0;
      if (hideText || (card.image && hasOpts)) {
        frontEl.style.display = "none";
      } else {
        frontEl.style.display = "block";
        frontEl.innerHTML = renderGlossedHtml(card.front || `Câu ${card.q}`);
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
          const longAny = entries.some(([, v]) => String(v).length > (state.showGloss ? 28 : 34));
          optsWrap.className = "opts-wrap" + (longAny ? " single-col" : "");
        }
        entries.forEach(([k, v]) => {
          const b = document.createElement("button");
          b.className = "opt-btn";
          if (hideText) {
            b.textContent = `(${k})`;
          } else {
            b.innerHTML = `(${k}) ${renderGlossedHtml(v)}`;
          }
          b.onclick = (e) => {
            e.stopPropagation();
            optsWrap.querySelectorAll(".opt-btn").forEach((x) => x.classList.remove("picked-right", "picked-wrong"));
            if (k === card.ans) {
              b.classList.add("picked-right");
              const cid = card.id;
              setTimeout(() => {
                if (!state.flipped && state.queue[state.index]?.id === cid) toggleFlip();
              }, 240);
            } else {
              b.classList.add("picked-wrong");
            }
          };
          optsWrap.appendChild(b);
        });
      }

      const hintBox = $("hintBox");
      hintBox.textContent = card.skill || "Chưa có gợi ý";
      hintBox.classList.toggle("show", isCardHintVisible());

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

      if (autoPlay && hasMp3) {
        playFlashcardAudio(null, false);
      }
    }

    function renderReadingCluster(autoPlay = false) {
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

      const colsEl = $("rdCols");
      const topAudioSlot = $("rdTopAudioSlot");
      const leftPanel = $("rdLeftPanel");
      const tSlot = $("rdTranscriptSlot");
      const pSlot = $("rdPassageSlot");
      const clusterKey = `${state.deckId}_p${state.part}_${firstQ}_${lastQ}`;
      const transcriptLines = isListenCl
        ? (cluster.find((c) => Array.isArray(c.transcript) && c.transcript.length > 0)?.transcript || [])
        : [];
      const hasTranscript = transcriptLines.length > 0;
      const graphic = isListenCl ? (cluster.find((c) => c.graphic)?.graphic || null) : null;
      const passageImgs = isListenCl ? [] : (cluster[0].passageImages || []);
      const passageParas = isListenCl
        ? []
        : (cluster.find((c) => Array.isArray(c.passageParagraphs) && c.passageParagraphs.length > 0)?.passageParagraphs || []);
      const showGlossedPassage = !isListenCl && state.showGloss && passageParas.length > 0 && !state.passageForceImage;
      const showTranscriptPanel = isListenCl && state.showTranscript && hasTranscript;
      const showLeft = isListenCl ? (showTranscriptPanel || !!graphic) : (passageImgs.length > 0 || passageParas.length > 0);

      topAudioSlot.classList.toggle("show", isListenCl);
      leftPanel.style.display = showLeft ? "flex" : "none";
      tSlot.classList.toggle("show", showTranscriptPanel || showGlossedPassage);
      pSlot.style.display = showGlossedPassage ? "none" : "flex";
      colsEl.classList.toggle("single-col", !showLeft);
      colsEl.classList.toggle("listen-split", isListenCl && showLeft);

      if (isListenCl) {
        if (showTranscriptPanel && graphic) {
          $("rdPassageTitle").textContent = `ĐOẠN VĂN & BIỂU ĐỒ (${rangeLbl})`;
          $("rdPassageMeta").textContent = "Tự chạy chữ theo giọng đọc";
        } else if (showTranscriptPanel) {
          $("rdPassageTitle").textContent = `ĐOẠN VĂN NGHE (${rangeLbl})`;
          $("rdPassageMeta").textContent = "Tự chạy chữ theo giọng đọc";
        } else if (graphic) {
          $("rdPassageTitle").textContent = `PART ${state.part} · BIỂU ĐỒ (${rangeLbl})`;
          $("rdPassageMeta").textContent = "Hình đính kèm";
        }
      }

      const tToggleBtn = $("btnRdTranscript");
      if (tToggleBtn) tToggleBtn.classList.toggle("on", state.showTranscript);

      // Rebuild audio bar, transcript & media ONLY when entering a new cluster so clicking answers or toggling transcript keeps audio playing!
      if (state.rdAudioKey !== clusterKey) {
        audioCtl.stop();
        clearListenHighlights();
        state.rdAudioKey = clusterKey;
        state.rdTranscriptModel = null;
        state.passageForceImage = false;
        topAudioSlot.innerHTML = "";
        tSlot.innerHTML = "";
        pSlot.innerHTML = "";

        if (isListenCl) {
          const audioFile = fixMediaPath(cluster[0].audioFile);
          const aStart = cluster[0].audioStart;
          const aEnd = cluster[0].audioEnd;
          const durSec = (aStart != null && aEnd != null) ? Math.max(1, Math.round(aEnd - aStart)) : 0;
          const labelType = state.part === 3 ? "Hội thoại" : "Bài nói";

          // Build transcript word spans & exact per-line timing model for live highlight
          const dStart = cluster[0].dialogueStart != null ? cluster[0].dialogueStart : (aStart != null ? aStart + 5.5 : 0);
          const dEnd = cluster[0].dialogueEnd != null ? cluster[0].dialogueEnd : (aStart != null && aEnd != null ? aStart + Math.max(8, (aEnd - aStart) * 0.52) : dStart + 25);
          const qTimes = Array.isArray(cluster[0].questionTimes) ? cluster[0].questionTimes : null;

          if (hasTranscript) {
            const rawLineTimes = Array.isArray(cluster[0].lineTimes) && cluster[0].lineTimes.length === transcriptLines.length
              ? cluster[0].lineTimes
              : null;

            const words = [];
            const wordWeight = (tok) => {
              const letters = tok.replace(/[^A-Za-z0-9]/g, "").length;
              let w = Math.max(1.8, letters) + 1.5;
              if (/[.!?]$/.test(tok)) w += 5.5;
              else if (/[,;:]$/.test(tok)) w += 3.0;
              return w;
            };

            const parsedLines = transcriptLines.map((line) => {
              const spkMatch = String(line).match(/^([MW]\d?:)\s*(.*)$/);
              const spk = spkMatch ? spkMatch[1] : "";
              const body = spkMatch ? spkMatch[2] : String(line);
              const tokens = body.match(/\S+/g) || [];
              const wts = tokens.map(wordWeight);
              const sumW = wts.reduce((a, b) => a + b, 0) || 1;
              return { spk, body, tokens, wts, sumW };
            });

            // Compute [ls, le] per line from exact MP3 silence alignment (or proportional fallback)
            const totalAllW = parsedLines.reduce((a, p) => a + p.sumW + 4.5, 0) || 1;
            let cursorT = dStart;
            const lineWordOffsets = [];
            parsedLines.forEach((pl, li) => {
              let ls, le;
              if (rawLineTimes) {
                ls = rawLineTimes[li][0];
                le = rawLineTimes[li][1];
              } else {
                const dur = Math.max(0.5, dEnd - dStart);
                ls = cursorT;
                le = ls + dur * (pl.sumW / totalAllW);
                cursorT = le + dur * (4.5 / totalAllW);
              }
              const lDur = Math.max(0.2, le - ls);
              let acc = 0;
              lineWordOffsets.push(words.length);
              pl.tokens.forEach((tok, ti) => {
                const tStart = ls + lDur * (acc / pl.sumW);
                acc += pl.wts[ti];
                const tEnd = ls + lDur * (acc / pl.sumW);
                words.push({ li, tStart, tEnd });
              });
            });

            state.rdTranscriptModel = {
              parsedLines,
              lineWordOffsets,
              words,
              wordEls: [],
              lineEls: [],
              dStart,
              dEnd,
              aEnd: aEnd || dEnd + 20,
              questionTimes: qTimes,
              lastWi: -1,
              lastLi: -1,
              glossBuilt: null,
            };
            renderTranscriptSlotHtml();
          } else {
            state.rdTranscriptModel = {
              words: [],
              wordEls: [],
              lineEls: [],
              dStart,
              dEnd,
              aEnd: aEnd || dEnd + 20,
              questionTimes: qTimes,
              lastWi: -1,
              lastLi: -1,
            };
          }

          const bar = document.createElement("div");
          bar.className = "audio-bar";
          bar.innerHTML = `
            <button id="rdPlayBtn" class="audio-play-btn" type="button" title="Phát / Tạm dừng (S)">${SVG.playSm}</button>
            <div class="audio-info">
              <div class="audio-info-top">
                <span id="rdAudioTxt">Part ${state.part} · Đoạn ${state.readingIdx + 1}/${totalCl} · ${labelType} ${rangeLbl}</span>
                <span id="rdAudioTime">00:00 / ${fmtMMSS(durSec)}</span>
              </div>
              <div class="audio-track"><div id="rdAudioProg" class="audio-prog"></div></div>
            </div>
            ${hasTranscript ? `<button id="btnRdTranscript" class="audio-pill-toggle${state.showTranscript ? " on" : ""}" type="button" title="Hiện hoặc ẩn đoạn văn nghe (T)">${SVG.docSm}<span>Đoạn văn</span></button>` : ""}
            <span class="audio-tag">Phím S</span>`;
          topAudioSlot.appendChild(bar);

          if (hasTranscript && $("btnRdTranscript")) {
            $("btnRdTranscript").onclick = () => {
              state.showTranscript = !state.showTranscript;
              saveSession();
              renderReadingCluster(false);
            };
          }

          const triggerRdPlay = () => {
            const pb = $("rdPlayBtn");
            if (audioCtl.playing) {
              audioCtl.stop();
              clearListenHighlights();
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
            if (txt) txt.textContent = `Đang phát · Part ${state.part} · Đoạn ${state.readingIdx + 1}/${totalCl} · ${rangeLbl}`;
            audioCtl.playSegment(audioFile, aStart, aEnd, {
              onFail: () => {
                clearListenHighlights();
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
                updateTranscriptHighlight(cur);
              },
              onEnd: (finished) => {
                clearListenHighlights();
                if (pb) pb.innerHTML = SVG.playSm;
                if (finished && txt) txt.textContent = `Đã phát xong ${rangeLbl} (Bấm để nghe lại)`;
              }
            });
          };

          $("rdPlayBtn").onclick = triggerRdPlay;

          if (graphic) {
            const img = document.createElement("img");
            img.src = fixMediaPath(graphic);
            img.className = "media-img";
            img.alt = `Graphic ${rangeLbl}`;
            pSlot.appendChild(img);
          }

          if (autoPlay && audioFile && aStart != null) {
            triggerRdPlay();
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

      if (!isListenCl) {
        $("rdPassageTitle").textContent = showGlossedPassage
          ? `PART ${state.part} · ĐOẠN VĂN DỊCH CỤM (${rangeLbl})`
          : `PART ${state.part} · ĐOẠN VĂN GỐC (${rangeLbl})`;
        const metaEl = $("rdPassageMeta");
        if (state.showGloss && passageParas.length > 0) {
          metaEl.innerHTML = `<button id="btnTogglePassageImg" class="mini-link-btn" type="button">${showGlossedPassage ? "Xem ảnh gốc" : "Xem chữ dịch"}</button>`;
          $("btnTogglePassageImg").onclick = () => {
            state.passageForceImage = !state.passageForceImage;
            renderReadingCluster(false);
          };
        } else {
          metaEl.textContent = passageImgs.length > 1 ? `${passageImgs.length} trang · Cuộn để đọc` : "Đọc liền mạch câu trước & câu sau";
        }
        if (showGlossedPassage) {
          const pHtml = passageParas.map((para, idx) => {
            if (idx === 0 && /^Questions\s+\d+/i.test(para)) {
              return `<div class="p-doc-eyebrow">${escapeHtml(para)}</div>`;
            }
            const glossed = renderGlossedHtml(para, (tok) => {
              if (/^\[\d{3}\][.,!?;:]?$/.test(tok)) {
                const m = tok.match(/^(\[\d{3}\])(.*)$/);
                return `<span class="p6-blank">${escapeHtml(m[1])}</span>${escapeHtml(m[2])}`;
              }
              return escapeHtml(tok);
            });
            return `<p class="p-doc-p">${glossed}</p>`;
          }).join("");
          tSlot.innerHTML = `<div class="passage-doc">${pHtml}</div>`;
        } else {
          tSlot.innerHTML = "";
        }
      } else if (state.rdTranscriptModel && state.rdTranscriptModel.glossBuilt !== state.showGloss) {
        renderTranscriptSlotHtml();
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
          : `<span class="rd-q-title"><span class="rd-q-num">Câu ${c.q}.</span>${renderGlossedHtml(c.front || "")}</span>`;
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
          const curVis = state.showSkillAll ? cur.hint !== false : !!cur.hint;
          state.readingPicks[c.id] = { ...cur, hint: !curVis };
          saveSession();
          renderReadingCluster(false);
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
        const longOpt = entries.some(([, v]) => String(v).length > (isListenCl ? (state.showGloss ? 48 : 68) : (state.showGloss ? 28 : 32)));
        const optsWrap = document.createElement("div");
        optsWrap.className = "rd-opts" + (longOpt ? " single" : "");

        entries.forEach(([k, v]) => {
          const b = document.createElement("button");
          b.type = "button";
          let cls = "rd-opt";
          if (pick.chosen === k && k === c.ans) cls += " right";
          else if (pick.wrong === k) cls += " wrong";
          b.className = cls;
          b.innerHTML = `<span class="eq-dot">${k}</span><span>${renderGlossedHtml(v)}</span>`;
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

        const showFb = isSolved || !!pick.wrong || (state.showSkillAll ? pick.hint !== false : !!pick.hint);
        const fb = document.createElement("div");
        fb.className = "rd-feedback" + (showFb ? " show" : "");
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
      if (state.flipped) {
        playFlashcardAudio(null, true);
      } else {
        ttsHl.stop();
      }
    }

    function judgeCard(status) {
      if (state.mode !== "study" || state.queue.length === 0 || state.index >= state.queue.length) return;
      audioCtl.stop();
      ttsHl.stop();
      clearListenHighlights();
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
      state.hintMuted = false;
      state.peekCurrent = false;
      saveProgress();
      renderStudy(true);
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
        ttsHl.stop();
        if (audioCtl.playing) {
          audioCtl.stop();
          clearListenHighlights();
          $("fcAudioBtn").classList.remove("playing");
          $("fcAudioLbl").textContent = "Nghe (S)";
          return;
        }
        $("fcAudioBtn").classList.add("playing");
        $("fcAudioLbl").textContent = "Đang phát...";
        const aStart = card.audioStart;
        const aEnd = card.audioEnd;
        const audioFile = fixMediaPath(card.audioFile);
        audioCtl.playSegment(audioFile, aStart, aEnd, {
          onFail: () => {
            clearListenHighlights();
            $("fcAudioBtn").classList.remove("playing");
            $("fcAudioLbl").textContent = "Nghe (S)";
          },
          onTick: (cur) => {
            const ratio = Math.max(0, Math.min(1, (cur - aStart) / Math.max(0.5, aEnd - aStart)));
            const opts = Array.from(document.querySelectorAll("#frontOptions .opt-btn"));
            opts.forEach((o) => o.classList.remove("speaking"));
            const ft = $("frontText");
            if (ft) ft.classList.remove("speaking");

            if (card.part === 1 && opts.length > 0) {
              if (ratio >= 0.12) {
                const idx = Math.min(opts.length - 1, Math.floor(((ratio - 0.12) / 0.84) * opts.length));
                if (opts[idx]) opts[idx].classList.add("speaking");
              }
            } else if (card.part === 2) {
              if (ratio < 0.34) {
                if (ft && ft.style.display !== "none") ft.classList.add("speaking");
              } else if (opts.length > 0) {
                const idx = Math.min(opts.length - 1, Math.floor(((ratio - 0.34) / 0.62) * opts.length));
                if (opts[idx]) opts[idx].classList.add("speaking");
              }
            }
          },
          onEnd: () => {
            clearListenHighlights();
            $("fcAudioBtn").classList.remove("playing");
            $("fcAudioLbl").textContent = "Nghe lại (S)";
          }
        });
        return;
      }
      // Fallback TTS with live word-by-word highlight
      if (!("speechSynthesis" in window)) return;
      audioCtl.stop();
      clearListenHighlights();
      const text = useAnswerTts ? (card.answerText || "").replace(/^\([A-D]\)\s*/, "") : (card.tts || card.front || "");
      if (!text) return;
      const targetEl = useAnswerTts ? $("backAns") : $("frontText");
      ttsHl.speak(text, targetEl);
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

    // ========= STUDIED REVIEW MODAL & PART RESET =========
    function getStudiedPartCards() {
      const deck = currentDeck();
      if (!deck) return [];
      return getPartCards(deck, state.part)
        .filter((c) => {
          const st = state.progress[c.id]?.status;
          return st === "known" || st === "missed";
        })
        .sort((a, b) => a.q - b.q);
    }

    function resetCurrentPart(askConfirm = true) {
      const deck = currentDeck();
      if (!deck) return;
      const allPart = getPartCards(deck, state.part);
      const studiedCnt = allPart.filter((c) => {
        const st = state.progress[c.id]?.status;
        return st === "known" || st === "missed";
      }).length;
      if (askConfirm) {
        const msg = studiedCnt > 0
          ? `Đặt lại tiến độ Part ${state.part} (${studiedCnt}/${allPart.length} câu đã học) để học từ đầu?\nCác Part khác và dấu sao đánh dấu vẫn được giữ nguyên.`
          : `Đưa Part ${state.part} về thẻ đầu tiên để học từ đầu?`;
        if (!confirm(msg)) return;
      }
      audioCtl.stop();
      ttsHl.stop();
      clearListenHighlights();
      state.rdAudioKey = "";
      state.rdTranscriptModel = null;
      state.passageForceImage = false;
      state.filterMissed = false;
      allPart.forEach((c) => {
        if (state.progress[c.id]) delete state.progress[c.id].status;
        delete state.readingPicks[c.id];
      });
      saveProgress();
      closeStudiedModal();
      buildPartQueue(state.shuffleEnabled);
      renderStudy(false);
      showToast(`Đã đặt lại Part ${state.part} để học từ đầu`);
    }

    function openStudiedModal() {
      audioCtl.stop();
      ttsHl.stop();
      clearListenHighlights();
      state.studiedFilter = "all";
      const studied = getStudiedPartCards();
      state.studiedSelId = studied.length > 0 ? studied[0].id : null;
      const body = $("smBody");
      if (body) body.classList.remove("show-detail");
      $("studiedModal").classList.add("show");
      renderStudiedModal();
    }

    function closeStudiedModal() {
      const modal = $("studiedModal");
      if (!modal || !modal.classList.contains("show")) return;
      audioCtl.stop();
      ttsHl.stop();
      modal.classList.remove("show");
      const body = $("smBody");
      if (body) body.classList.remove("show-detail");
    }

    function relearnFromModal(card) {
      if (!card) return;
      const deck = currentDeck();
      if (!deck) return;
      audioCtl.stop();
      ttsHl.stop();
      clearListenHighlights();

      if (isReadingClusterMode(deck, state.part)) {
        const allPart = getPartCards(deck, state.part).slice().sort((a, b) => a.q - b.q);
        const allClusters = groupCardsByCluster(allPart);
        const targetCl = allClusters.find((cl) => cl.some((c) => c.id === card.id)) || [card];
        targetCl.forEach((c) => {
          if (state.progress[c.id]) delete state.progress[c.id].status;
          delete state.readingPicks[c.id];
        });
        const existingIdx = state.readingClusters.findIndex((cl) => cl.some((c) => c.id === card.id));
        if (existingIdx !== -1) {
          state.readingClusters.splice(existingIdx, 1);
          if (existingIdx < state.readingIdx) state.readingIdx = Math.max(0, state.readingIdx - 1);
        }
        const insertAt = Math.min(Math.max(0, state.readingIdx), state.readingClusters.length);
        state.readingClusters.splice(insertAt, 0, targetCl);
        state.readingIdx = insertAt;
        state.rdAudioKey = "";
        state.rdTranscriptModel = null;
        state.passageForceImage = false;
        saveProgress();
        saveSession();
        closeStudiedModal();
        renderStudy(false);
        const fQ = targetCl[0].q;
        const lQ = targetCl[targetCl.length - 1].q;
        showToast(fQ === lQ ? `Đã đưa Câu ${fQ} vào học lại` : `Đã đưa đoạn Câu ${fQ}-${lQ} vào học lại`);
        return;
      }

      if (state.progress[card.id]) delete state.progress[card.id].status;
      const existingIdx = state.queue.findIndex((c) => c.id === card.id);
      if (existingIdx !== -1) {
        state.queue.splice(existingIdx, 1);
        if (existingIdx < state.index) state.index = Math.max(0, state.index - 1);
      }
      const insertAt = Math.min(Math.max(0, state.index), state.queue.length);
      state.queue.splice(insertAt, 0, card);
      state.index = insertAt;
      state.flipped = false;
      state.hintShown = false;
      state.hintMuted = false;
      state.peekCurrent = false;
      saveProgress();
      saveSession();
      closeStudiedModal();
      renderStudy(false);
      showToast(`Đã đưa Câu ${card.q} vào học lại`);
    }

    function renderStudiedModal() {
      const deck = currentDeck();
      if (!deck) return;
      const allPart = getPartCards(deck, state.part);
      const studied = getStudiedPartCards();
      const knownList = studied.filter((c) => state.progress[c.id]?.status === "known");
      const missedList = studied.filter((c) => state.progress[c.id]?.status === "missed");

      $("smTitle").textContent = `Câu đã học · Part ${state.part}`;
      $("smSub").textContent = `${studied.length}/${allPart.length} câu đã học trong Part ${state.part} · Bấm vào từng câu để xem lại`;
      const resetSpan = $("btnModalResetPart").querySelector("span");
      if (resetSpan) resetSpan.textContent = `Học từ đầu Part ${state.part}`;

      $("smTabAll").textContent = `Tất cả (${studied.length})`;
      $("smTabKnown").textContent = `Đã nhớ (${knownList.length})`;
      $("smTabMissed").textContent = `Chưa nhớ (${missedList.length})`;
      $("smTabAll").classList.toggle("active", state.studiedFilter === "all");
      $("smTabKnown").classList.toggle("active", state.studiedFilter === "known");
      $("smTabMissed").classList.toggle("active", state.studiedFilter === "missed");

      const filtered = state.studiedFilter === "known"
        ? knownList
        : (state.studiedFilter === "missed" ? missedList : studied);

      const listEl = $("studiedList");
      const detailEl = $("studiedDetail");
      listEl.innerHTML = "";

      if (filtered.length === 0) {
        state.studiedSelId = null;
        const emptyMsg = studied.length === 0
          ? `Bạn chưa học xong câu nào ở Part ${state.part}. Hãy đánh dấu "Đã nhớ" hoặc "Chưa nhớ" để lưu vào danh sách xem lại.`
          : `Không có câu nào trong mục "${state.studiedFilter === "known" ? "Đã nhớ" : "Chưa nhớ"}" của Part ${state.part}.`;
        listEl.innerHTML = `<div class="sm-empty">${emptyMsg}</div>`;
        detailEl.innerHTML = `<div class="sm-empty">Chọn một câu ở danh sách bên trái để xem nội dung chi tiết, đáp án đúng và mẹo Skill.</div>`;
        return;
      }

      if (!filtered.some((c) => c.id === state.studiedSelId)) {
        state.studiedSelId = filtered[0].id;
      }

      const isClusterPart = isReadingClusterMode(deck, state.part);

      filtered.forEach((c) => {
        const st = state.progress[c.id]?.status;
        const isKnown = st === "known";
        const item = document.createElement("div");
        item.className = "sm-item" + (c.id === state.studiedSelId ? " sel" : "");
        item.setAttribute("role", "button");
        item.tabIndex = 0;

        const previewRaw = c.part === 1
          ? (c.options?.[c.ans] || c.answerText || "Câu nhìn tranh Part 1")
          : (c.part === 6
            ? `Chỗ trống [${c.q}] · ${c.options?.[c.ans] || c.answerText || ""}`
            : (c.front || `Câu ${c.q}`));

        item.innerHTML = `
          <div class="sm-item-top">
            <span class="sm-qno">Câu ${c.q}</span>
            <span class="sm-badge ${isKnown ? "known" : "missed"}">${isKnown ? "Đã nhớ" : "Chưa nhớ"}</span>
          </div>
          <div class="sm-preview">${escapeHtml(previewRaw)}</div>
          <div class="sm-item-foot">
            <span class="sm-ans-mini">Đáp án: (${escapeHtml(c.ans)})</span>
            <button type="button" class="sm-relearn-mini">${isClusterPart ? "Học lại đoạn" : "Học lại"}</button>
          </div>`;

        item.querySelector(".sm-relearn-mini").onclick = (e) => {
          e.stopPropagation();
          relearnFromModal(c);
        };
        item.onclick = () => {
          audioCtl.stop();
          ttsHl.stop();
          state.studiedSelId = c.id;
          listEl.querySelectorAll(".sm-item").forEach((el) => el.classList.remove("sel"));
          item.classList.add("sel");
          $("smBody").classList.add("show-detail");
          renderStudiedDetail(c);
        };
        item.onkeydown = (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            item.click();
          }
        };
        listEl.appendChild(item);
      });

      const selected = filtered.find((c) => c.id === state.studiedSelId) || filtered[0];
      renderStudiedDetail(selected);
    }

    function renderStudiedDetail(card) {
      const detailEl = $("studiedDetail");
      detailEl.innerHTML = "";
      if (!card) return;

      const deck = currentDeck();
      const isClusterPart = isReadingClusterMode(deck, state.part);
      const st = state.progress[card.id]?.status;
      const isKnown = st === "known";

      // Resolve cluster context (transcript / graphic / passage) for Part 3, 4, 6, 7
      let cluster = [card];
      if (isClusterPart) {
        const allPart = getPartCards(deck, state.part).slice().sort((a, b) => a.q - b.q);
        const found = groupCardsByCluster(allPart).find((cl) => cl.some((x) => x.id === card.id));
        if (found && found.length > 0) cluster = found;
      }
      const rangeLbl = cluster.length > 1
        ? `Đoạn Câu ${cluster[0].q}-${cluster[cluster.length - 1].q}`
        : `Part ${card.part}`;

      // Header bar
      const head = document.createElement("div");
      head.className = "sm-d-head";

      const titleWrap = document.createElement("div");
      titleWrap.style.cssText = "display:flex;align-items:center;gap:8px;flex-wrap:wrap;";

      const backMob = document.createElement("button");
      backMob.type = "button";
      backMob.className = "btn-ghost sm-back-mob";
      backMob.innerHTML = `${SVG.arrowLeftSm}<span>Danh sách</span>`;
      backMob.onclick = () => {
        audioCtl.stop();
        ttsHl.stop();
        $("smBody").classList.remove("show-detail");
      };
      titleWrap.appendChild(backMob);

      const title = document.createElement("div");
      title.className = "sm-d-title";
      title.textContent = `Câu ${card.q} · ${rangeLbl}`;
      titleWrap.appendChild(title);

      const badge = document.createElement("span");
      badge.className = `sm-badge ${isKnown ? "known" : "missed"}`;
      badge.textContent = isKnown ? "Đã nhớ" : "Chưa nhớ";
      titleWrap.appendChild(badge);
      head.appendChild(titleWrap);

      const acts = document.createElement("div");
      acts.className = "sm-d-acts";

      const aFile = fixMediaPath(card.audioFile || cluster[0]?.audioFile || "");
      const aStart = card.audioStart != null ? card.audioStart : cluster[0]?.audioStart;
      const aEnd = card.audioEnd != null ? card.audioEnd : cluster[0]?.audioEnd;
      const hasMp3 = card.part <= 4 && !!aFile && aStart != null && aEnd != null;

      if (hasMp3 || card.part === 5) {
        const playBtn = document.createElement("button");
        playBtn.type = "button";
        playBtn.className = "btn-ghost";
        playBtn.innerHTML = `${SVG.volSm}<span>Nghe</span>`;
        playBtn.onclick = () => {
          if (hasMp3) {
            if (audioCtl.playing) {
              audioCtl.stop();
              playBtn.innerHTML = `${SVG.volSm}<span>Nghe</span>`;
              return;
            }
            playBtn.innerHTML = `${SVG.pauseSm}<span>Đang phát...</span>`;
            audioCtl.playSegment(aFile, aStart, aEnd, {
              onFail: () => { playBtn.innerHTML = `${SVG.volSm}<span>Nghe</span>`; },
              onEnd: () => { playBtn.innerHTML = `${SVG.volSm}<span>Nghe lại</span>`; },
            });
          } else if ("speechSynthesis" in window) {
            audioCtl.stop();
            ttsHl.stop();
            const txt = (card.tts || card.front || "").replace(/_{2,}/g, " blank ");
            if (txt) ttsHl.speak(txt, null);
          }
        };
        acts.appendChild(playBtn);
      }

      const relearnBtn = document.createElement("button");
      relearnBtn.type = "button";
      relearnBtn.className = "btn-primary";
      relearnBtn.innerHTML = `${SVG.rotateSm}<span>${isClusterPart ? "Học lại đoạn này" : "Học lại câu này"}</span>`;
      relearnBtn.onclick = () => relearnFromModal(card);
      acts.appendChild(relearnBtn);

      head.appendChild(acts);
      detailEl.appendChild(head);

      // Part 1 image
      if (card.image) {
        const img = document.createElement("img");
        img.src = fixMediaPath(card.image);
        img.className = "sm-d-img";
        img.alt = `Câu ${card.q}`;
        detailEl.appendChild(img);
      }

      // Part 3-4 graphic & transcript
      if (card.part === 3 || card.part === 4) {
        const graphic = cluster.find((c) => c.graphic)?.graphic || card.graphic;
        if (graphic) {
          const gImg = document.createElement("img");
          gImg.src = fixMediaPath(graphic);
          gImg.className = "sm-d-img";
          gImg.alt = `Biểu đồ Câu ${card.q}`;
          detailEl.appendChild(gImg);
        }
        const tLines = cluster.find((c) => Array.isArray(c.transcript) && c.transcript.length > 0)?.transcript || [];
        if (tLines.length > 0) {
          const tBox = document.createElement("div");
          tBox.className = "sm-d-box";
          tBox.innerHTML = tLines.map((line) => {
            const m = String(line).match(/^([MW]\d?:)\s*(.*)$/);
            if (m) {
              return `<div><strong>${escapeHtml(m[1])}</strong> ${renderGlossedHtml(m[2])}</div>`;
            }
            return `<div>${renderGlossedHtml(line)}</div>`;
          }).join("");
          detailEl.appendChild(tBox);
        }
      }

      // Part 6-7 passage (native paragraphs preferred, else images)
      if (card.part === 6 || card.part === 7) {
        const pParas = cluster.find((c) => Array.isArray(c.passageParagraphs) && c.passageParagraphs.length > 0)?.passageParagraphs || [];
        const pImgs = cluster[0]?.passageImages || card.passageImages || [];
        if (pParas.length > 0) {
          const pBox = document.createElement("div");
          pBox.className = "sm-d-box";
          pBox.innerHTML = pParas.map((para, idx) => {
            if (idx === 0 && /^Questions\s+\d+/i.test(para)) {
              return `<div class="p-doc-eyebrow">${escapeHtml(para)}</div>`;
            }
            const glossed = renderGlossedHtml(para, (tok) => {
              if (/^\[\d{3}\][.,!?;:]?$/.test(tok)) {
                const m = tok.match(/^(\[\d{3}\])(.*)$/);
                return `<span class="p6-blank">${escapeHtml(m[1])}</span>${escapeHtml(m[2])}`;
              }
              return escapeHtml(tok);
            });
            return `<div>${glossed}</div>`;
          }).join("");
          detailEl.appendChild(pBox);
        } else if (pImgs.length > 0) {
          pImgs.forEach((src) => {
            const img = document.createElement("img");
            img.src = fixMediaPath(src);
            img.className = "sm-d-img";
            img.alt = `Đoạn văn Câu ${card.q}`;
            detailEl.appendChild(img);
          });
        }
      }

      // Question text
      const qEl = document.createElement("div");
      qEl.className = "sm-d-q";
      if (card.part === 1) {
        qEl.textContent = "Nghe 4 câu mô tả bức tranh và chọn đáp án đúng:";
      } else if (card.part === 6) {
        qEl.textContent = `Chọn từ hoặc câu điền vào chỗ trống [${card.q}]:`;
      } else {
        qEl.innerHTML = renderGlossedHtml(card.front || `Câu ${card.q}`);
      }
      detailEl.appendChild(qEl);

      // Options (read-only, correct answer highlighted green)
      const opts = Object.entries(card.options || {});
      if (opts.length > 0) {
        const optsEl = document.createElement("div");
        optsEl.className = "sm-d-opts";
        opts.forEach(([k, v]) => {
          const row = document.createElement("div");
          row.className = "sm-d-opt" + (k === card.ans ? " right" : "");
          row.innerHTML = `<span class="eq-dot">${escapeHtml(k)}</span><span>${renderGlossedHtml(v)}</span>`;
          optsEl.appendChild(row);
        });
        detailEl.appendChild(optsEl);
      }

      // Vietnamese meaning (for Part 1, 2, 5 where back face shows meaning)
      if (!isClusterPart && card.meaning) {
        const mEl = document.createElement("div");
        mEl.style.cssText = "font-size:13px;color:var(--muted);font-weight:600;";
        mEl.textContent = `Nghĩa đáp án: ${card.meaning}`;
        detailEl.appendChild(mEl);
      }

      // Blue Skill box
      if (card.skill) {
        const sEl = document.createElement("div");
        sEl.className = "rd-skill show";
        sEl.style.marginTop = "2px";
        sEl.textContent = card.skill;
        detailEl.appendChild(sEl);
      }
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
        $("secListeningLbl").textContent = `Listening (${lAns}/${lTot} · Khóa)`;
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
            // Update counts immediately on section pill & progress bar
            const allAns = Object.keys(ex.answers).length;
            $("progressFill").style.width = `${Math.round((allAns / ex.totalQuestions) * 100)}%`;
            if (isL) {
              const curLAns = ex.listeningUnits.flatMap((u) => u.questions).filter((qq) => ex.answers[qq.examNo]).length;
              $("secListeningLbl").textContent = `Listening (${curLAns}/${lTot})`;
            } else {
              const curRAns = ex.readingUnits.flatMap((u) => u.questions).filter((qq) => ex.answers[qq.examNo]).length;
              $("secReadingLbl").textContent = `Reading (${curRAns}/${rTot})`;
            }
          };
          optsWrap.appendChild(btn);
        });
        card.appendChild(optsWrap);
        qSlot.appendChild(card);
      });

      // Nav buttons: lock Prev (cannot go back) in strict Listening, allow Next (deducts remaining audio time)
      const lockListenNav = isL && ex.audioMode === "strict";
      const lastListenDone = isL && ex.unitIdx >= units.length - 1 && !!ex.playedUnits[ex.unitIdx];
      $("btnExamPrev").disabled = ex.unitIdx === 0 || lockListenNav;
      $("btnExamNext").disabled = false;
      $("btnExamNext").textContent = ex.unitIdx >= units.length - 1 ? (isL ? "Sang Reading" : "Nộp bài") : "Tiếp";
      if (isL && ex.audioMode === "strict") {
        $("btnFinishListening").style.display = (ex.unitIdx >= units.length - 1 || lastListenDone) ? "inline-flex" : "none";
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
      closeStudiedModal();
      audioCtl.stop();
      ttsHl.stop();
      clearListenHighlights();
      state.rdAudioKey = "";
      state.rdTranscriptModel = null;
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
      if ($("btnGlossGlobal")) $("btnGlossGlobal").style.display = mode === "study" ? "grid" : "none";
      if ($("btnSkillGlobal")) $("btnSkillGlobal").style.display = mode === "study" ? "grid" : "none";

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
      toggleLocalHint();
    };
    $("btnPeekText").onclick = (e) => {
      e.stopPropagation();
      state.peekCurrent = !state.peekCurrent;
      renderStudy();
    };
    if ($("btnSkillGlobal")) {
      $("btnSkillGlobal").onclick = () => {
        state.showSkillAll = !state.showSkillAll;
        state.hintShown = false;
        state.hintMuted = false;
        Object.keys(state.readingPicks).forEach((k) => {
          if (state.readingPicks[k] && "hint" in state.readingPicks[k]) {
            delete state.readingPicks[k].hint;
          }
        });
        saveSession();
        updateSkillGlobalButton();
        if (isReadingClusterMode()) {
          renderReadingCluster(false);
        } else {
          renderStudy(false);
        }
        showToast(state.showSkillAll ? "Đã bật hiện Skill xuyên suốt" : "Đã tắt hiện Skill xuyên suốt");
      };
    }
    if ($("btnGlossGlobal")) {
      $("btnGlossGlobal").onclick = () => {
        state.showGloss = !state.showGloss;
        state.passageForceImage = false;
        saveSession();
        updateGlossButton();
        if (isReadingClusterMode()) {
          renderReadingCluster(false);
        } else {
          renderStudy(false);
        }
        showToast(state.showGloss ? "Đã bật dịch cụm từ khó" : "Đã tắt dịch cụm từ");
      };
    }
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
    $("btnRetryPart").onclick = () => resetCurrentPart(false);

    // Studied Questions Modal & Sidebar Reset
    if ($("btnOpenStudied")) $("btnOpenStudied").onclick = openStudiedModal;
    if ($("btnResetPartSide")) $("btnResetPartSide").onclick = () => resetCurrentPart(true);
    if ($("btnModalResetPart")) $("btnModalResetPart").onclick = () => resetCurrentPart(true);
    if ($("btnCloseStudied")) $("btnCloseStudied").onclick = closeStudiedModal;
    if ($("studiedModal")) {
      $("studiedModal").onclick = (e) => {
        if (e.target === $("studiedModal")) closeStudiedModal();
      };
    }
    if ($("smTabAll")) $("smTabAll").onclick = () => { state.studiedFilter = "all"; renderStudiedModal(); };
    if ($("smTabKnown")) $("smTabKnown").onclick = () => { state.studiedFilter = "known"; renderStudiedModal(); };
    if ($("smTabMissed")) $("smTabMissed").onclick = () => { state.studiedFilter = "missed"; renderStudiedModal(); };

    // Cluster Study controls (Part 3, 4, 6, 7)
    $("btnRdPrev").onclick = () => {
      if (state.readingIdx <= 0) return;
      audioCtl.stop();
      clearListenHighlights();
      state.rdAudioKey = "";
      state.rdTranscriptModel = null;
      state.readingIdx -= 1;
      saveSession();
      renderStudy(true);
    };
    $("btnRdNext").onclick = () => {
      audioCtl.stop();
      clearListenHighlights();
      state.rdAudioKey = "";
      state.rdTranscriptModel = null;
      state.readingIdx += 1;
      saveSession();
      renderStudy(true);
    };
    $("btnRdShuffle").onclick = () => {
      audioCtl.stop();
      clearListenHighlights();
      state.rdAudioKey = "";
      state.rdTranscriptModel = null;
      state.shuffleEnabled = !state.shuffleEnabled;
      buildPartQueue(state.shuffleEnabled);
      renderStudy();
      showToast(state.shuffleEnabled ? `Đã bật trộn các đoạn Part ${state.part}` : `Đã chuyển Part ${state.part} sang tuần tự`);
    };
    $("btnRdFilter").onclick = () => {
      audioCtl.stop();
      clearListenHighlights();
      state.rdAudioKey = "";
      state.rdTranscriptModel = null;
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
      if (isStrictL) {
        const curUnit = units[state.exam.unitIdx];
        let deductSec = 0;
        if (!state.exam.playedUnits[state.exam.unitIdx] && curUnit && curUnit.audioStart != null && curUnit.audioEnd != null) {
          if (audioCtl.playing && audioCtl.el.currentTime >= curUnit.audioStart && audioCtl.el.currentTime <= curUnit.audioEnd) {
            deductSec = Math.max(0, Math.round(curUnit.audioEnd - audioCtl.el.currentTime));
          } else {
            deductSec = Math.max(0, Math.round(curUnit.audioEnd - curUnit.audioStart));
          }
          state.exam.playedUnits[state.exam.unitIdx] = true;
        }
        audioCtl.stop();
        if (deductSec > 0) {
          state.exam.listeningRemainSec = Math.max(0, state.exam.listeningRemainSec - deductSec);
          $("phaseTimerVal").textContent = fmtMMSS(state.exam.listeningRemainSec);
          showToast(`Chuyển câu · Trừ ${deductSec}s phần băng còn lại`);
          if (state.exam.listeningRemainSec <= 0) {
            transitionToReading(true);
            return;
          }
        }
      }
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
      if ($("studiedModal") && $("studiedModal").classList.contains("show")) {
        if (e.key === "Escape") closeStudiedModal();
        return;
      }
      if (state.mode !== "study") return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
      if (e.code === "Space") { e.preventDefault(); toggleFlip(); }
      else if (e.key === "1" || e.key === "ArrowLeft") judgeCard("missed");
      else if (e.key === "2" || e.key === "ArrowRight") judgeCard("known");
      else if (e.key.toLowerCase() === "h") {
        toggleLocalHint();
      } else if (e.key.toLowerCase() === "k") {
        if ($("btnSkillGlobal")) $("btnSkillGlobal").click();
      } else if (e.key.toLowerCase() === "s") {
        if (isReadingClusterMode() && (state.part === 3 || state.part === 4)) {
          const pb = $("rdPlayBtn");
          if (pb) pb.click();
        } else {
          playFlashcardAudio(null, state.flipped);
        }
      } else if (e.key.toLowerCase() === "f") toggleStar();
      else if (e.key.toLowerCase() === "g") {
        if ($("btnGlossGlobal")) $("btnGlossGlobal").click();
      } else if (e.key.toLowerCase() === "t") {
        if (isReadingClusterMode() && (state.part === 3 || state.part === 4)) {
          state.showTranscript = !state.showTranscript;
          saveSession();
          renderReadingCluster(false);
        } else {
          state.peekCurrent = !state.peekCurrent;
          renderStudy();
        }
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
    if ("speechSynthesis" in window) {
      ttsHl.pickBestVoice();
      window.speechSynthesis.onvoiceschanged = () => ttsHl.pickBestVoice();
    }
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
