/**
 * Study Quest Studio — Multi-Subject Core Engine
 * Supports: Listening, MCQ (2x2 & stack), Fill-in, Picture-Fill (real PDF crops),
 * Inline Cloze, Reading Passages, Writing 4-Step Mindmap, Speaking Frames,
 * Knowledge Hub with 2-way jumps, 3D Flashcards + Match Game, Merriam-Webster Dict,
 * Study Plan + Timer, Mistake Notebook & LocalStorage Auto-Save.
 */
window.SQEngine = (() => {
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  let SUBJECT = null;
  let RESULTS = {};
  let EXERCISE_GROUPS = {};
  let FOCUS_MODE = true;
  let CURRENT_SEC = null;
  let K_FOCUS_MODE = true;
  let CURRENT_K_ID = null;
  let V_FOCUS_MODE = true;
  let CURRENT_V_ID = null;
  let LAST_RETURN_Q_ID = null;
  let LAST_RETURN_SEC = null;
  let fcList = [], fcIdx = 0;
  let matchSel = null, matchDone = 0;
  let timerSecs = 1200, timerInt = null;
  let toastTimer = null;

  function norm(s) {
    return (s || '').toLowerCase().trim().replace(/\s+/g, ' ').replace(/[’‘]/g, "'");
  }
  function stripTags(html) {
    return (html || '').replace(/<[^>]+>/g, '');
  }
  function escAttr(s) {
    return JSON.stringify(s || '').replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = document.getElementById('savedToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  }

  // ==================== LOCALSTORAGE AUTO-SAVE ====================
  function stateKey() { return `sq_answers_${SUBJECT.id}`; }

  function saveAnswers() {
    if (!SUBJECT) return;
    const data = { inputs: {}, radios: {}, textareas: {} };
    document.querySelectorAll('#wsMainMount input[type="text"]').forEach(el => {
      if (el.id && el.value) data.inputs[el.id] = el.value;
    });
    document.querySelectorAll('#wsMainMount input[type="radio"]:checked').forEach(el => {
      data.radios[el.name] = el.value;
    });
    document.querySelectorAll('#wsMainMount textarea').forEach(el => {
      if (el.id && el.value) data.textareas[el.id] = el.value;
    });
    localStorage.setItem(stateKey(), JSON.stringify(data));
    showToast('💾 Đã tự động lưu bài làm');
  }

  function restoreAnswers() {
    try {
      const raw = localStorage.getItem(stateKey());
      if (!raw) return;
      const data = JSON.parse(raw);
      Object.entries(data.inputs || {}).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
      });
      Object.entries(data.radios || {}).forEach(([name, val]) => {
        const el = document.querySelector(`input[name="${name}"][value="${val}"]`);
        if (el) el.checked = true;
      });
      Object.entries(data.textareas || {}).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) { el.value = val; countWords(id.replace('ta-', '')); }
      });
    } catch (e) {}
  }

  function resetSubjectAnswers() {
    if (!confirm(`Xóa toàn bộ bài làm đã lưu của môn "${SUBJECT.name}"?`)) return;
    localStorage.removeItem(stateKey());
    loadSubject(SUBJECT.id);
    showToast('🧹 Đã làm mới bài làm');
  }

  // ==================== LOAD & RENDER SUBJECT ====================
  function loadSubject(subjectId) {
    const sub = window.SQ_SUBJECTS[subjectId];
    if (!sub) { console.error('Subject not found:', subjectId); return; }
    SUBJECT = sub;
    RESULTS = {};
    EXERCISE_GROUPS = {};
    CURRENT_SEC = sub.sections[0]?.id ? `sec-${sub.sections[0].id}` : null;
    localStorage.setItem('sq_active_subject', subjectId);

    // Apply theme accent
    if (sub.theme?.primary) document.documentElement.style.setProperty('--primary', sub.theme.primary);
    if (sub.theme?.accent) document.documentElement.style.setProperty('--accent', sub.theme.accent);

    // Header brand & tabs
    document.title = `${sub.title} — Study Quest Studio`;
    document.getElementById('brandIcon').textContent = sub.icon || '🚀';
    document.getElementById('brandTitle').textContent = sub.title;
    document.getElementById('brandSub').textContent = sub.subtitle;

    const tabMap = sub.tabs || {};
    document.querySelectorAll('#mainTabs .tab-btn').forEach(btn => {
      const key = btn.dataset.tkey;
      if (tabMap[key]) btn.textContent = tabMap[key];
    });

    renderSidebar();
    renderWorksheetSections();
    renderKnowledge();
    initFlashcards();
    renderStudyPlan();
    restoreAnswers();
    updateTotals();
    renderReport();

    // Sync switcher
    const sw = document.getElementById('subjectSwitcher');
    if (sw) sw.value = subjectId;
    goTab('tab-worksheet');
    if (CURRENT_SEC) focusSection(CURRENT_SEC);
  }

  function getTotalGradableCount() {
    let n = 0;
    Object.values(SUBJECT.questions || {}).forEach(arr => n += arr.length);
    return n;
  }

  function renderSidebar() {
    const nav = document.getElementById('wsNavList');
    nav.innerHTML = SUBJECT.sections.map((sec, idx) => {
      const qArr = SUBJECT.questions?.[sec.id];
      let pillText = '';
      if (qArr) pillText = `0/${qArr.length}`;
      else if (sec.type === 'writing') pillText = `${(SUBJECT.writing || []).length} bài`;
      else if (sec.type === 'speaking') {
        const p1 = (SUBJECT.speaking?.part1 || []).reduce((a, g) => a + g.qs.length, 0);
        const p2 = (SUBJECT.speaking?.part2 || []).length;
        pillText = `${p1 + p2} câu`;
      }
      return `<button class="ws-nav-item ${idx === 0 ? 'active' : ''}" data-sec="sec-${sec.id}">
        <span>${sec.navLabel}</span>
        <span class="ws-score-pill" id="pill-${sec.id}">${pillText}</span>
      </button>`;
    }).join('');

    nav.querySelectorAll('.ws-nav-item').forEach(btn => {
      btn.addEventListener('click', () => focusSection(btn.dataset.sec));
    });
  }

  function renderWorksheetSections() {
    const main = document.getElementById('wsMainMount');
    main.innerHTML = SUBJECT.sections.map((sec, idx) => {
      const prevSec = idx > 0 ? SUBJECT.sections[idx - 1] : null;
      const nextSec = idx < SUBJECT.sections.length - 1 ? SUBJECT.sections[idx + 1] : null;
      const isGradable = Boolean(SUBJECT.questions?.[sec.id]?.length);
      const shortcutBtn = sec.knowledgeShortcut
        ? `<button class="btn btn-amber btn-sm" onclick="SQEngine.jumpToKnowledge('${sec.knowledgeShortcut.kId}','sec-${sec.id}','sec-${sec.id}')">${sec.knowledgeShortcut.label}</button>`
        : '';
      const gradeBtn = isGradable
        ? `<button class="btn btn-primary btn-sm" onclick="SQEngine.gradeSection('${sec.id}')">✅ Chấm bài</button><button class="btn btn-outline btn-sm" onclick="SQEngine.resetSection('${sec.id}')" title="Xóa đáp án phần này để làm lại">🔄 Refresh</button>`
        : '';

      return `<div class="card ws-section ${idx > 0 && FOCUS_MODE ? 'hidden-focus' : ''}" id="sec-${sec.id}">
        <div class="card-title">
          <span>${sec.title}</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">${shortcutBtn}${gradeBtn}</div>
        </div>
        <div id="mount-${sec.id}"></div>
        <div class="sec-footer-nav">
          ${prevSec ? `<button class="btn btn-outline btn-sm" onclick="SQEngine.focusSection('sec-${prevSec.id}')">⬅ ${prevSec.navLabel}</button>` : '<span></span>'}
          ${nextSec
            ? `<button class="btn btn-outline btn-sm" onclick="SQEngine.focusSection('sec-${nextSec.id}')">Tiếp theo: ${nextSec.navLabel} ➡</button>`
            : `<button class="btn btn-purple btn-sm" onclick="SQEngine.gradeAll();SQEngine.goTab('tab-report');">🏆 Chấm & Xem Báo Cáo Tổng</button>`}
        </div>
      </div>`;
    }).join('');

    // Populate each section content
    SUBJECT.sections.forEach(sec => {
      if (sec.type === 'listening') renderListeningSection(sec.id);
      else if (sec.type === 'questions') renderQuestionsSection(sec.id, sec.hasCloze);
      else if (sec.type === 'reading') renderReadingSection(sec.id);
      else if (sec.type === 'writing') renderWritingSection(sec.id);
      else if (sec.type === 'speaking') renderSpeakingSection(sec.id);
    });

    // Attach auto-save listeners
    main.addEventListener('change', saveAnswers);
    main.addEventListener('blur', (e) => {
      if (e.target.matches('input[type="text"], textarea')) saveAnswers();
    }, true);
  }

  function renderListeningSection(secId) {
    const root = document.getElementById(`mount-${secId}`);
    const L = SUBJECT.listening;
    if (!L) return;
    const savedKey = localStorage.getItem('sq_gemini_key') || '';
    root.innerHTML = `
      <div class="voice-studio">
        <div class="vs-bar">
          <button class="btn btn-primary" id="playListeningBtn">▶ Nghe bài (Gemini Voice)</button>
          <button class="btn btn-outline btn-sm" id="rewindListeningBtn">⏪ -5s</button>
          <button class="btn btn-outline btn-sm" id="toggleTranscriptBtn">📄 Transcript</button>
          <button class="btn btn-teal btn-sm" id="dlListeningWavBtn">⬇ Tải .wav</button>
          <button class="btn btn-outline btn-sm" id="toggleVoiceSettingsBtn">⚙️ Cài đặt Giọng</button>
        </div>
        <div id="listeningStatus" style="font-size:0.8rem;color:#4338ca;margin-top:8px;font-weight:700;"></div>
        <audio id="listeningAudioEl" controls style="width:100%;margin-top:10px;display:none;"></audio>
        <div class="vs-settings" id="voiceSettingsDrawer">
          <div style="display:flex;flex-wrap:wrap;gap:9px;align-items:center;">
            <input type="password" id="geminiKeyInput" class="inp-text" style="max-width:250px;padding:7px 11px;font-size:0.82rem;" placeholder="Gemini API Key..." value="${savedKey}" />
            <button class="btn btn-purple btn-sm" id="saveGeminiKeyBtn">💾 Lưu Key</button>
            <select id="voiceSelect" class="sel">
              <option value="Aoede">Aoede (Nữ ấm áp)</option>
              <option value="Kore">Kore (Nữ trẻ trung)</option>
              <option value="Zephyr">Zephyr (Nữ trong trẻo)</option>
              <option value="Leda">Leda (Nữ dịu dàng)</option>
              <option value="Puck">Puck (Nam năng động)</option>
              <option value="Fenrir">Fenrir (Nam trầm ấm)</option>
            </select>
            <select id="modelSelect" class="sel">
              <option value="gemini-2.5-flash-preview-tts">Gemini 2.5 Flash TTS</option>
              <option value="gemini-2.5-pro-preview-tts">Gemini 2.5 Pro TTS</option>
            </select>
            <select id="rateSelect" class="sel">
              <option value="0.85">0.85x (Chậm)</option>
              <option value="1.0" selected>1.0x (Chuẩn)</option>
              <option value="1.1">1.1x (Nhanh)</option>
            </select>
          </div>
        </div>
        <div id="transcriptBox" class="passage" style="display:none;margin-top:12px;margin-bottom:0;font-size:0.88rem;max-width:100%;">${L.transcriptHtml}</div>
      </div>
      <table class="nice">
        <tr><th style="width:36%;">Information</th><th>Fill in the missing information</th></tr>
        ${L.tableRows.map(row => row.staticValue
          ? `<tr><td>${row.label}</td><td>${row.staticValue}</td></tr>`
          : `<tr><td><b>${row.label}</b></td><td>
              <div class="q-box" id="box-${row.qId}" style="margin:0;padding:10px 12px;">
                <input type="text" class="inp-text" id="inp-${row.qId}" placeholder="Type answer..." autocomplete="off" />
                <div class="fb-note" id="fb-${row.qId}"></div>
              </div>
            </td></tr>`).join('')}
      </table>
    `;

    document.getElementById('toggleVoiceSettingsBtn').addEventListener('click', () => {
      document.getElementById('voiceSettingsDrawer').classList.toggle('show');
    });
    document.getElementById('saveGeminiKeyBtn').addEventListener('click', () => {
      const k = document.getElementById('geminiKeyInput').value.trim();
      localStorage.setItem('sq_gemini_key', k);
      const ghk = document.getElementById('ghGeminiKey');
      if (ghk) ghk.value = k;
      document.getElementById('listeningStatus').textContent = k ? '✅ Đã lưu Gemini API Key!' : 'Đã xóa Key.';
    });
    document.getElementById('playListeningBtn').addEventListener('click', async () => {
      const rate = parseFloat(document.getElementById('rateSelect').value || '1.0');
      const st = document.getElementById('listeningStatus');
      const cached = await SQAudio.playSmartAudio(L.id, L.script, rate, st, SUBJECT.lang);
      if (cached) {
        const aEl = document.getElementById('listeningAudioEl');
        aEl.src = cached.url; aEl.playbackRate = rate; aEl.style.display = 'block';
      }
    });
    document.getElementById('rewindListeningBtn').addEventListener('click', () => {
      const aEl = document.getElementById('listeningAudioEl');
      if (aEl.src) aEl.currentTime = Math.max(0, aEl.currentTime - 5);
    });
    document.getElementById('dlListeningWavBtn').addEventListener('click', async () => {
      const st = document.getElementById('listeningStatus');
      const cache = SQAudio.getCache();
      const cached = cache[L.id] || await SQAudio.playSmartAudio(L.id, L.script, 1.0, st, SUBJECT.lang);
      if (cached?.blob) SQExporter.triggerDownload(cached.blob, `${L.id}.wav`);
      else alert('Hãy mở ⚙️ Cài đặt Giọng và nhập Gemini API Key trước để tạo file .wav!');
    });
    document.getElementById('toggleTranscriptBtn').addEventListener('click', () => {
      const tb = document.getElementById('transcriptBox');
      tb.style.display = tb.style.display === 'block' ? 'none' : 'block';
    });
  }

  function renderQuestionListHtml(list, secId, keyPrefix = '') {
    let html = '';
    let inPicGrid = false;
    const base = SUBJECT.assetsBase || '';

    // Group non-cloze items by their exercise group banner so each exercise can be graded independently
    const groups = [];
    let currentGroup = null;
    list.forEach(item => {
      if (item.isCloze) return;
      if (item.group || !currentGroup) {
        const gIdx = groups.length + 1;
        const gKey = `${secId}_${keyPrefix}ex${gIdx}`;
        currentGroup = { key: gKey, secId, title: item.group || '', items: [] };
        groups.push(currentGroup);
      }
      currentGroup.items.push(item);
    });

    groups.forEach(grp => {
      EXERCISE_GROUPS[grp.key] = {
        secId: grp.secId,
        ids: grp.items.map(it => it.id),
        label: stripTags(grp.title).split('\n')[0].slice(0, 60) || grp.secId.toUpperCase()
      };
      const count = grp.items.length;
      if (grp.title) {
        html += `<div class="group-banner">
          <div class="group-banner-top">
            <div class="group-banner-title">${grp.title}</div>
            <div class="group-banner-actions">
              <span class="ex-score-pill" id="ex-pill-${grp.key}">0/${count}</span>
              <button class="btn btn-primary btn-sm" onclick="SQEngine.gradeExercise('${grp.key}')">✅ Chấm bài</button>
              <button class="btn btn-outline btn-sm" onclick="SQEngine.resetExercise('${grp.key}')" title="Xóa đáp án bài tập này để làm lại">🔄 Refresh</button>
            </div>
          </div>
        </div>`;
      }

      // Use compact 2-column grid for short fill-in or short 2-choice MCQ exercises (zero wasted right-side whitespace)
      const hasPic = grp.items.some(it => it.isPic);
      const useTwoCol = !hasPic && grp.items.length >= 2 && grp.items.every(it => {
        const qLen = stripTags(it.q || '').length;
        if (it.type === 'fill' || it.type === 'keyword') return qLen <= 68;
        if (it.type === 'mcq') return !it.stack && it.opts?.length === 2 && qLen <= 60;
        return false;
      });
      if (useTwoCol) html += `<div class="q-grid-2">`;

      inPicGrid = false;
      grp.items.forEach(item => {
        if (item.isPic) {
          if (!inPicGrid) { html += `<div class="pic-grid">`; inPicGrid = true; }
          const imgSrc = item.img || `${base}${item.id}.jpg`;
          html += `<div class="pic-card" id="box-${item.id}">
            <img src="${imgSrc}" alt="Picture ${item.id}" loading="lazy" />
            <div class="pic-hint">${item.q}</div>
            <input type="text" class="inp-text" id="inp-${item.id}" placeholder="Type word..." autocomplete="off" />
            <div class="fb-note" id="fb-${item.id}"></div>
          </div>`;
          return;
        }
        if (inPicGrid) { html += `</div>`; inPicGrid = false; }
        const qPlainLen = stripTags(item.q || '').length;
        const isInlineFill = (item.type === 'fill' || item.type === 'keyword') && qPlainLen > 0 && qPlainLen <= 28;
        html += `<div class="q-box ${isInlineFill ? 'q-inline' : ''}" id="box-${item.id}">`;
        if (isInlineFill) {
          html += `<div class="q-inline-row"><div class="q-head">${item.q}</div><input type="text" class="inp-text" id="inp-${item.id}" placeholder="Type answer..." autocomplete="off" /></div>`;
        } else {
          if (item.q) html += `<div class="q-head">${item.q}</div>`;
          if (item.type === 'mcq') {
            html += `<div class="opt-grid ${item.stack ? 'stack' : ''}">`;
            item.opts.forEach((opt, idx) => {
              html += `<label class="opt-label">
                <input type="radio" name="q_${item.id}" value="${idx}" />
                <span class="opt-badge">${LETTERS[idx]}</span>
                <span class="opt-text">${opt}</span>
              </label>`;
            });
            html += `</div>`;
          } else if (item.type === 'fill' || item.type === 'keyword') {
            html += `<input type="text" class="inp-text" id="inp-${item.id}" placeholder="Type your answer..." autocomplete="off" />`;
          }
        }
        html += `<div class="fb-note" id="fb-${item.id}"></div></div>`;
      });
      if (inPicGrid) { html += `</div>`; inPicGrid = false; }
      if (useTwoCol) html += `</div>`;

      html += `<div class="ex-grade-bar">
        <span class="ex-warn-msg" id="ex-warn-${grp.key}" style="display:none;color:#b45309;background:#fef3c7;border:1px solid #fcd34d;border-radius:8px;padding:4px 10px;font-size:0.79rem;font-weight:800;"></span>
        <span style="font-size:0.82rem;font-weight:800;color:#475569;">Chấm riêng bài tập này:</span>
        <span class="ex-score-pill" id="ex-pill-bot-${grp.key}">0/${count}</span>
        <button class="btn btn-primary btn-sm" onclick="SQEngine.gradeExercise('${grp.key}')">✅ Chấm bài</button>
        <button class="btn btn-outline btn-sm" onclick="SQEngine.resetExercise('${grp.key}')" title="Xóa đáp án bài tập này để làm lại">🔄 Refresh</button>
      </div>`;
    });

    return html;
  }

  function renderGeminiPlayerHtml(pid, label) {
    const cfg = SQAudio.getGeminiConfig();
    return `
      <div class="sample-audio-box" id="gplayer-${pid}">
        <div class="vs-bar">
          <span style="font-weight:800;font-size:0.84rem;color:#312e81;">🎙️ ${label}</span>
          <select id="gp-offvoice-${pid}" class="sel" title="Chọn giọng đọc AI tích hợp sẵn">
            <option value="aria" ${cfg.offlineVoice === 'aria' ? 'selected' : ''}>👩 Aria (Nữ Mỹ kể chuyện)</option>
            <option value="emma" ${cfg.offlineVoice === 'emma' ? 'selected' : ''}>👧 Emma (Nữ Mỹ rõ âm)</option>
            <option value="andrew" ${cfg.offlineVoice === 'andrew' ? 'selected' : ''}>👨 Andrew (Nam Mỹ trầm ấm)</option>
          </select>
          <select id="gp-rate-${pid}" class="sel" title="Tốc độ đọc">
            <option value="0.85" ${cfg.rate === 0.85 ? 'selected' : ''}>0.85x (Chậm)</option>
            <option value="1" ${cfg.rate === 1 ? 'selected' : ''}>1.0x (Vừa)</option>
            <option value="1.05" ${cfg.rate === 1.05 ? 'selected' : ''}>1.05x (Chuẩn B1)</option>
            <option value="1.15" ${cfg.rate === 1.15 ? 'selected' : ''}>1.15x (Nhanh)</option>
          </select>
          <button class="btn btn-purple btn-sm" id="gp-play-${pid}">▶ Phát</button>
          <button class="btn btn-amber btn-sm" id="gp-pause-${pid}" style="display:none;">⏸ Tạm dừng</button>
          <button class="btn btn-rose btn-sm" id="gp-stop-${pid}" style="display:none;">⏹ Dừng</button>
          <button class="btn btn-outline btn-sm" id="gp-cfgbtn-${pid}" title="Dùng Gemini API Key (tùy chọn)">⚙️ Gemini Key</button>
        </div>
        <div class="sample-audio-status" id="gp-status-${pid}">Chọn giọng đọc phía trên và bấm ▶ Phát (đã tích hợp sẵn 3 giọng chuẩn B1 • 1.05x).</div>
        <audio id="gp-audio-${pid}" controls style="width:100%;margin-top:8px;display:none;"></audio>
        <div class="vs-settings" id="gp-drawer-${pid}">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <input type="password" id="gp-key-${pid}" class="inp-text" style="max-width:250px;padding:7px 11px;font-size:0.82rem;" placeholder="Dán Gemini API Key (tùy chọn)..." value="${cfg.key}" />
            <button class="btn btn-teal btn-sm" id="gp-save-${pid}">💾 Lưu Key</button>
            <select id="gp-voice-${pid}" class="sel">
              <option value="Aoede" ${cfg.voice === 'Aoede' ? 'selected' : ''}>Gemini: Aoede (Nữ ấm áp)</option>
              <option value="Kore" ${cfg.voice === 'Kore' ? 'selected' : ''}>Gemini: Kore (Nữ tự nhiên)</option>
              <option value="Zephyr" ${cfg.voice === 'Zephyr' ? 'selected' : ''}>Gemini: Zephyr (Nữ trong trẻo)</option>
              <option value="Leda" ${cfg.voice === 'Leda' ? 'selected' : ''}>Gemini: Leda (Nữ dịu dàng)</option>
              <option value="Puck" ${cfg.voice === 'Puck' ? 'selected' : ''}>Gemini: Puck (Nam năng động)</option>
              <option value="Fenrir" ${cfg.voice === 'Fenrir' ? 'selected' : ''}>Gemini: Fenrir (Nam trầm ấm)</option>
            </select>
            <select id="gp-model-${pid}" class="sel">
              <option value="gemini-2.5-flash-preview-tts" ${cfg.model === 'gemini-2.5-flash-preview-tts' ? 'selected' : ''}>Gemini 2.5 Flash TTS</option>
              <option value="gemini-2.5-pro-preview-tts" ${cfg.model === 'gemini-2.5-pro-preview-tts' ? 'selected' : ''}>Gemini 2.5 Pro TTS</option>
            </select>
          </div>
        </div>
      </div>`;
  }

  function bindGeminiPlayer(pid, audioId, text) {
    const playBtn = document.getElementById(`gp-play-${pid}`);
    const pauseBtn = document.getElementById(`gp-pause-${pid}`);
    const stopBtn = document.getElementById(`gp-stop-${pid}`);
    const cfgBtn = document.getElementById(`gp-cfgbtn-${pid}`);
    const drawer = document.getElementById(`gp-drawer-${pid}`);
    const statusEl = document.getElementById(`gp-status-${pid}`);
    const audioEl = document.getElementById(`gp-audio-${pid}`);
    const keyInp = document.getElementById(`gp-key-${pid}`);
    const saveBtn = document.getElementById(`gp-save-${pid}`);
    const offVoiceSel = document.getElementById(`gp-offvoice-${pid}`);
    const voiceSel = document.getElementById(`gp-voice-${pid}`);
    const modelSel = document.getElementById(`gp-model-${pid}`);
    const rateSel = document.getElementById(`gp-rate-${pid}`);
    if (!playBtn) return;

    const resetBtns = () => {
      pauseBtn.style.display = 'none';
      stopBtn.style.display = 'none';
      pauseBtn.textContent = '⏸ Tạm dừng';
    };

    const startPlayback = async () => {
      const k = keyInp.value.trim() || SQAudio.getGeminiConfig().key;
      const rateVal = parseFloat(rateSel.value || '1.05');
      SQAudio.setGeminiConfig({
        key: k,
        voice: voiceSel.value,
        offlineVoice: offVoiceSel.value,
        model: modelSel.value,
        rate: rateVal
      });
      const res = await SQAudio.playGeminiVoice(audioId, text, {
        key: k,
        voice: voiceSel.value,
        offlineVoice: offVoiceSel.value,
        model: modelSel.value,
        rate: rateVal,
        statusEl,
        audioEl,
        strictGemini: true,
        subjectId: SUBJECT.id,
        lang: SUBJECT.lang
      });
      if (res?.needsKey) {
        drawer.classList.add('show');
        keyInp.focus();
      } else if (res) {
        pauseBtn.style.display = 'inline-flex';
        stopBtn.style.display = 'inline-flex';
        pauseBtn.textContent = '⏸ Tạm dừng';
      }
    };

    cfgBtn.addEventListener('click', () => drawer.classList.toggle('show'));
    saveBtn.addEventListener('click', () => {
      const k = keyInp.value.trim();
      SQAudio.setGeminiConfig({
        key: k,
        voice: voiceSel.value,
        offlineVoice: offVoiceSel.value,
        model: modelSel.value,
        rate: parseFloat(rateSel.value || '1.05')
      });
      const ghk = document.getElementById('ghGeminiKey');
      if (ghk) ghk.value = k;
      statusEl.textContent = k ? '✅ Đã lưu Gemini API Key!' : 'Đã xóa Key (dùng 3 giọng AI tích hợp sẵn).';
    });

    offVoiceSel.addEventListener('change', () => {
      SQAudio.setGeminiConfig({ offlineVoice: offVoiceSel.value });
      document.querySelectorAll('[id^="gp-offvoice-"]').forEach(el => el.value = offVoiceSel.value);
      if (audioEl.src && !audioEl.paused) startPlayback();
    });

    [voiceSel, modelSel, rateSel].forEach(sel => {
      sel.addEventListener('change', () => {
        const rateVal = parseFloat(rateSel.value || '1.05');
        SQAudio.setGeminiConfig({
          voice: voiceSel.value,
          model: modelSel.value,
          rate: rateVal
        });
        document.querySelectorAll('[id^="gp-rate-"]').forEach(el => el.value = rateSel.value);
        if (audioEl.src) {
          audioEl.playbackRate = keyInp.value.trim() ? rateVal : Math.max(0.5, Math.min(2.0, rateVal / 1.05));
        }
      });
    });

    playBtn.addEventListener('click', startPlayback);

    pauseBtn.addEventListener('click', () => {
      const state = SQAudio.togglePause(audioEl);
      if (state === 'paused') {
        pauseBtn.textContent = '▶ Tiếp tục';
        statusEl.textContent = '⏸ Đã tạm dừng.';
      } else if (state === 'playing') {
        pauseBtn.textContent = '⏸ Tạm dừng';
        statusEl.textContent = '🔊 Đang tiếp tục phát...';
      }
    });

    stopBtn.addEventListener('click', () => {
      SQAudio.stop(audioEl);
      resetBtns();
      statusEl.textContent = '⏹ Đã dừng phát.';
    });

    audioEl.addEventListener('ended', () => {
      resetBtns();
      statusEl.textContent = '✅ Đã phát xong bài đọc.';
    });
  }

  function renderQuestionsSection(secId, hasCloze) {
    const root = document.getElementById(`mount-${secId}`);
    const list = SUBJECT.questions?.[secId] || [];
    let html = renderQuestionListHtml(list, secId);

    if (hasCloze && SUBJECT.clozePassages) {
      const passages = SUBJECT.clozePassages.filter(p => p.sectionId === secId);
      if (passages.length) {
        html += `<div class="group-banner">Complete the passages with the words in the Word Bank</div>`;
        passages.forEach(p => {
          const pIds = [...p.template.matchAll(/\{\{([^|}]+)\|/g)].map(m => m[1]);
          const gKey = `${secId}_cloze_${p.id}`;
          EXERCISE_GROUPS[gKey] = { secId, ids: pIds, label: `Cloze (${p.id})` };
          const rendered = p.template.replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, (_, qid, num) =>
            `<input type="text" class="cloze-inp" id="inp-${qid}" placeholder="(${num})" autocomplete="off" />`
          );
          html += `
            <div class="word-bank">${p.wordBank.map(w => `<span class="wb-chip">${w}</span>`).join('')}</div>
            <div class="cloze-box" id="cloze-${p.id}">
              ${rendered}
              <div class="cloze-fb-list" id="cfb-${p.id}"></div>
              <div class="ex-grade-bar" style="margin:14px 0 0;">
                <span class="ex-warn-msg" id="ex-warn-${gKey}" style="display:none;color:#b45309;background:#fef3c7;border:1px solid #fcd34d;border-radius:8px;padding:4px 10px;font-size:0.79rem;font-weight:800;"></span>
                <span class="ex-score-pill" id="ex-pill-${gKey}">0/${pIds.length}</span>
                <button class="btn btn-primary btn-sm" onclick="SQEngine.gradeExercise('${gKey}')">✅ Chấm bài</button>
                <button class="btn btn-outline btn-sm" onclick="SQEngine.resetExercise('${gKey}')" title="Xóa đáp án đoạn này để làm lại">🔄 Refresh</button>
              </div>
            </div>`;
        });
      }
    }
    root.innerHTML = html;
  }

  function renderReadingSection(secId) {
    const root = document.getElementById(`mount-${secId}`);
    const list = SUBJECT.questions?.[secId] || [];
    const passages = SUBJECT.readingPassages || [];
    root.innerHTML = passages.map((p, idx) => {
      const fig = p.image
        ? `<figure class="vg-img-wrap"><img src="${p.image}" alt="${p.title}" /><figcaption>${p.caption || ''}</figcaption></figure>`
        : '';
      const qSlice = p.questionSlice ? list.slice(p.questionSlice[0], p.questionSlice[1]) : [];
      const playerHtml = renderGeminiPlayerHtml(`read_${p.id}`, 'Nghe bài đọc (Gemini Voice)');
      return `<div class="passage"><h4>${p.title}</h4>${playerHtml}${fig}${p.html}</div>` + renderQuestionListHtml(qSlice, secId, `p${idx}_`);
    }).join('');

    passages.forEach(p => {
      const plain = stripTags(p.html).replace(/\s+/g, ' ').trim();
      bindGeminiPlayer(`read_${p.id}`, `reading_${p.id}`, plain);
    });
  }

  function renderWritingSection(secId) {
    const root = document.getElementById(`mount-${secId}`);
    const list = SUBJECT.writing || [];
    root.innerHTML = list.map(w => {
      if (Array.isArray(w.ideas) && w.ideas.length) {
        const tabsHtml = w.ideas.map((idea, idx) =>
          `<button class="idea-tab ${idx === 0 ? 'active' : ''}" onclick="SQEngine.selectWritingIdea('${w.id}', '${idea.id}', this)">${idea.tabLabel}</button>`
        ).join('');

        const infographicHtml = `
          <div class="w-infographic">
            <div class="wi-title">🗺️ INFORMATIVE PARAGRAPH ROADMAP (Grade 4 — CCSS W.4.2 Standard)
              <span class="bi-vi">(Sơ đồ chuẩn viết đoạn văn cung cấp thông tin lớp 4: Mở bài rõ ý → Lịch sử thực tế → Phong tục cụ thể → Gia đình em → Kết bài khẳng định ý nghĩa)</span>
            </div>
            <div class="wi-arc">
              <div class="wi-stage ws-1">
                <div class="wi-stage-num">1. TOPIC</div>
                <div class="wi-stage-name">🎯 Clear Topic Sentence</div>
                <div class="wi-stage-desc">Name the holiday clearly + state when or why it matters.</div>
                <div class="bi-vi">(Giới thiệu rõ tên ngày lễ, thời điểm và ý nghĩa — không viết như quảng cáo)</div>
              </div>
              <div class="wi-stage ws-2">
                <div class="wi-stage-num">2. HISTORY</div>
                <div class="wi-stage-name">📜 Real Historical Fact</div>
                <div class="wi-stage-desc">Explain how or when it began with a true, specific fact.</div>
                <div class="bi-vi">(Nêu mốc thời gian / nguồn gốc lịch sử có thật, cụ thể)</div>
              </div>
              <div class="wi-stage ws-3">
                <div class="wi-stage-num">3. DETAILS</div>
                <div class="wi-stage-name">🏮 Traditions &amp; Facts</div>
                <div class="wi-stage-desc">Describe what people do using precise words &amp; linking words.</div>
                <div class="bi-vi">(Mô tả phong tục phổ biến bằng từ vựng chuẩn và từ nối tự nhiên)</div>
              </div>
              <div class="wi-stage ws-4">
                <div class="wi-stage-num">4. MY FAMILY</div>
                <div class="wi-stage-name">👨‍👩‍👧 How I Celebrate</div>
                <div class="wi-stage-desc">Give a real example of your own family or school tradition.</div>
                <div class="bi-vi">(Kể ví dụ thực tế về cách gia đình hoặc trường của con đón lễ)</div>
              </div>
              <div class="wi-stage ws-5">
                <div class="wi-stage-num">5. CONCLUDE</div>
                <div class="wi-stage-name">🏛️ Concluding Statement</div>
                <div class="wi-stage-desc">Wrap up by tying back to the holiday's meaning and value.</div>
                <div class="bi-vi">(Khẳng định lại giá trị/ý nghĩa của ngày lễ, liên kết về câu chủ đề)</div>
              </div>
            </div>

            <div style="font-weight:900;font-size:0.84rem;color:#312e81;margin-bottom:6px;">⚡ THE 3-STEP INFORMATIVE THINKING ENGINE (Fact → Precise Words → Clear Sentence):
              <span class="bi-vi">(Chuỗi tư duy 3 bước để biến thông tin thật thành câu văn tiếng Anh chuẩn mực, tự nhiên)</span>
            </div>
            <div class="wi-engine">
              <div class="wi-step st-idea">
                <div class="wi-step-lbl">💡 Step 1: Real Fact / Idea</div>
                Pick a true fact or custom.<br/><i>"banh chung is square and stands for Earth"</i>
                <div class="bi-vi">(Chọn 1 sự thật hoặc phong tục có thật)</div>
              </div>
              <div class="wi-arrow">➜</div>
              <div class="wi-step st-word">
                <div class="wi-step-lbl">🔑 Step 2: Precise Words</div>
                Choose accurate domain words:<br/><b>symbolize • gratitude • ancestors • traditional</b>
                <div class="bi-vi">(Chọn từ vựng chủ đề văn hóa chuẩn xác)</div>
              </div>
              <div class="wi-arrow">➜</div>
              <div class="wi-step st-sent">
                <div class="wi-step-lbl">✨ Step 3: Informative Sentence</div>
                Link ideas smoothly:<br/><b>"For example, families make square banh chung, which symbolizes the Earth and shows gratitude to ancestors."</b>
                <div class="bi-vi">(Ghép thành câu thông tin rõ ràng, mạch lạc, tự nhiên)</div>
              </div>
            </div>

            <div class="wi-vs">
              <div class="wi-vs-bad"><b>⚠️ Informative Traps to Avoid:</b> Don't write like a travel ad (<i>"Ready, set, hunt!"</i>), don't invent fake traditions, and avoid stiff adult clichés (<i>"Furthermore...", "In conclusion..."</i>).<span class="bi-vi">(Tránh viết kiểu quảng cáo, tránh bịa phong tục, và tránh từ nối khô cứng)</span></div>
              <div class="wi-vs-good"><b>🌟 Fact vs. Opinion &amp; Natural Linking Words:</b> Stick to <b>real facts</b> in Parts 1–3, then share your real experience in Part 4! Use smooth Grade 4 links: <i>For example, Another tradition, During this time, Also, Because of this...</i><span class="bi-vi">(Phần 1–3 tập trung sự thật khách quan; nối ý mượt bằng For example, Another tradition, During this time...)</span></div>
            </div>
          </div>`;

        const renderVidCard = (v, isSkill = false) => {
          const m = (v.url || '').match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
          const thumbUrl = m ? `https://i.ytimg.com/vi/${m[1]}/mqdefault.jpg` : '';
          return `<a class="w-vid-card${isSkill ? ' skill' : ''}" href="${v.url}" target="_blank" rel="noopener noreferrer">
            <div class="w-vid-thumb">
              ${thumbUrl ? `<img src="${thumbUrl}" alt="${v.title}" loading="lazy" />` : ''}
              <div class="w-vid-play"><span>▶</span></div>
            </div>
            <div class="w-vid-meta">
              <div class="w-vid-title">${v.title}</div>
              <div class="w-vid-ch">🎬 ${v.channel} • English</div>
            </div>
          </a>`;
        };

        const skillVideosHtml = (w.skillVideos && w.skillVideos.length) ? `
          <div class="w-skill-vid-bar">
            <b style="color:#0369a1;">🎬 How to Write an Informative Paragraph (Grade 4 English Videos):</b>
            <span class="bi-vi">(Video tiếng Anh hướng dẫn chuẩn cách viết đoạn văn Informative lớp 4)</span>
            <div class="w-vid-row">
              ${w.skillVideos.map(v => renderVidCard(v, true)).join('')}
            </div>
          </div>` : '';

        const renderHolidaySvg = (id) => {
          const scenes = {
            tet: `<svg viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g-tet" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef2f2"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient></defs><rect width="220" height="124" fill="url(#g-tet)"/><path d="M0 18 Q55 35 110 15" stroke="#7c2d12" stroke-width="4" fill="none"/><circle cx="32" cy="24" r="7" fill="#f472b6"/><circle cx="52" cy="28" r="6" fill="#fb7185"/><circle cx="76" cy="22" r="7" fill="#f472b6"/><circle cx="96" cy="18" r="5" fill="#fda4af"/><rect x="26" y="60" width="54" height="50" rx="6" fill="#15803d" stroke="#14532d" stroke-width="2"/><line x1="26" y1="85" x2="80" y2="85" stroke="#fde047" stroke-width="3"/><line x1="53" y1="60" x2="53" y2="110" stroke="#fde047" stroke-width="3"/><text x="53" y="121" font-size="8" font-weight="800" text-anchor="middle" fill="#14532d">Bánh Chưng</text><rect x="100" y="54" width="38" height="54" rx="5" fill="#dc2626" stroke="#991b1b" stroke-width="2"/><path d="M100 66 L119 78 L138 66" fill="none" stroke="#facc15" stroke-width="2"/><circle cx="119" cy="84" r="9" fill="#facc15"/><text x="119" y="87" font-size="9" font-weight="900" text-anchor="middle" fill="#b91c1c">Lì Xì</text><ellipse cx="176" cy="52" rx="18" ry="22" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/><line x1="176" y1="12" x2="176" y2="30" stroke="#b91c1c" stroke-width="2"/><rect x="167" y="28" width="18" height="5" rx="2" fill="#facc15"/><rect x="167" y="72" width="18" height="5" rx="2" fill="#facc15"/><line x1="176" y1="77" x2="176" y2="96" stroke="#facc15" stroke-width="3"/></svg>`,
            midautumn: `<svg viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g-mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="100%" stop-color="#312e81"/></linearGradient></defs><rect width="220" height="124" fill="url(#g-mid)"/><circle cx="172" cy="36" r="24" fill="#fde047"/><circle cx="164" cy="31" r="4" fill="#facc15" opacity=".5"/><circle cx="28" cy="22" r="2" fill="#fff"/><circle cx="62" cy="16" r="1.8" fill="#fef08a"/><circle cx="122" cy="24" r="2" fill="#fff"/><polygon points="62,32 70,54 94,54 75,68 82,91 62,77 42,91 49,68 30,54 54,54" fill="#ef4444" stroke="#facc15" stroke-width="2.5"/><line x1="62" y1="91" x2="62" y2="115" stroke="#fde047" stroke-width="2.5"/><circle cx="136" cy="88" r="20" fill="#d97706" stroke="#fef08a" stroke-width="2"/><circle cx="136" cy="88" r="13" fill="none" stroke="#fef08a" stroke-width="1.5" stroke-dasharray="3 2"/><text x="136" y="118" font-size="8" font-weight="800" text-anchor="middle" fill="#fef08a">Mooncake &amp; Star Lantern</text></svg>`,
            hungkings: `<svg viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g-hk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fffbeb"/><stop offset="100%" stop-color="#fed7aa"/></linearGradient></defs><rect width="220" height="124" fill="url(#g-hk)"/><path d="M18 52 Q110 18 202 52 L188 58 L32 58 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2"/><path d="M40 36 Q110 12 180 36 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/><rect x="48" y="58" width="124" height="44" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><rect x="58" y="58" width="10" height="44" fill="#991b1b"/><rect x="152" y="58" width="10" height="44" fill="#991b1b"/><rect x="80" y="70" width="26" height="24" rx="4" fill="#15803d" stroke="#14532d" stroke-width="1.5"/><circle cx="128" cy="82" r="12" fill="#ffffff" stroke="#d97706" stroke-width="2"/><text x="110" y="116" font-size="8.5" font-weight="800" text-anchor="middle" fill="#7c2d12">Hung Temple • Earth &amp; Sky Cakes</text></svg>`,
            teachersday: `<svg viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="124" fill="#ecfdf5"/><rect x="16" y="14" width="118" height="72" rx="6" fill="#065f46" stroke="#92400e" stroke-width="4"/><text x="75" y="45" font-size="11" font-weight="900" text-anchor="middle" fill="#fef08a">Nov 20th</text><text x="75" y="62" font-size="9" font-weight="700" text-anchor="middle" fill="#ffffff">Thank You, Teachers!</text><polygon points="154,104 176,62 198,104" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/><circle cx="166" cy="54" r="9" fill="#f43f5e"/><circle cx="184" cy="52" r="9" fill="#fb7185"/><circle cx="176" cy="40" r="9" fill="#facc15"/><circle cx="176" cy="56" r="6" fill="#fb923c"/><text x="110" y="115" font-size="8.5" font-weight="800" text-anchor="middle" fill="#065f46">Vietnamese Teachers' Day (20/11)</text></svg>`,
            childrensday: `<svg viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g-cd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#dcfce7"/></linearGradient></defs><rect width="220" height="124" fill="url(#g-cd)"/><ellipse cx="48" cy="40" rx="16" ry="20" fill="#ef4444"/><line x1="48" y1="60" x2="54" y2="96" stroke="#64748b" stroke-width="1.5"/><ellipse cx="78" cy="34" rx="16" ry="20" fill="#facc15"/><line x1="78" y1="54" x2="72" y2="96" stroke="#64748b" stroke-width="1.5"/><ellipse cx="106" cy="44" rx="15" ry="19" fill="#3b82f6"/><line x1="106" y1="63" x2="94" y2="96" stroke="#64748b" stroke-width="1.5"/><path d="M134 86 Q156 76 172 86 Q188 76 206 86 L206 54 Q188 44 172 54 Q156 44 134 54 Z" fill="#ffffff" stroke="#4f46e5" stroke-width="2"/><line x1="172" y1="54" x2="172" y2="86" stroke="#4f46e5" stroke-width="1.8"/><text x="110" y="115" font-size="8.5" font-weight="800" text-anchor="middle" fill="#0369a1">June 1st • Joy, Books &amp; Care</text></svg>`,
            nationalday: `<svg viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="124" fill="#eff6ff"/><rect x="36" y="18" width="148" height="82" rx="6" fill="#da251d" stroke="#991b1b" stroke-width="2"/><polygon points="110,33 116,52 136,52 120,63 126,82 110,70 94,82 100,63 84,52 104,52" fill="#ffff00"/><text x="110" y="116" font-size="8.5" font-weight="800" text-anchor="middle" fill="#991b1b">Vietnam National Day • Sept 2, 1945</text></svg>`,
            christmas: `<svg viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g-xm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs><rect width="220" height="124" fill="url(#g-xm)"/><polygon points="110,16 74,56 146,56" fill="#16a34a"/><polygon points="110,38 64,82 156,82" fill="#15803d"/><polygon points="110,60 56,102 164,102" fill="#166534"/><rect x="102" y="102" width="16" height="14" fill="#78350f"/><polygon points="110,8 113,15 120,15 114,19 116,26 110,22 104,26 106,19 100,15 107,15" fill="#facc15"/><circle cx="96" cy="52" r="4" fill="#ef4444"/><circle cx="122" cy="64" r="4" fill="#facc15"/><circle cx="92" cy="84" r="4" fill="#60a5fa"/><circle cx="128" cy="88" r="4" fill="#f43f5e"/><rect x="34" y="92" width="24" height="22" rx="3" fill="#ef4444"/><line x1="46" y1="92" x2="46" y2="114" stroke="#facc15" stroke-width="3"/><rect x="164" y="94" width="22" height="20" rx="3" fill="#3b82f6"/><line x1="175" y1="94" x2="175" y2="114" stroke="#fde047" stroke-width="3"/></svg>`,
            halloween: `<svg viewBox="0 0 220 124" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g-hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#312e81"/><stop offset="100%" stop-color="#581c87"/></linearGradient></defs><rect width="220" height="124" fill="url(#g-hw)"/><circle cx="174" cy="34" r="20" fill="#fef08a"/><ellipse cx="102" cy="76" rx="36" ry="28" fill="#ea580c" stroke="#9a3412" stroke-width="2"/><rect x="97" y="40" width="10" height="10" rx="2" fill="#15803d"/><polygon points="84,68 92,62 96,72" fill="#fef08a"/><polygon points="120,68 112,62 108,72" fill="#fef08a"/><path d="M82 84 Q102 98 122 84 L116 90 L108 86 L102 92 L96 86 L88 90 Z" fill="#fef08a"/><text x="110" y="117" font-size="8.5" font-weight="800" text-anchor="middle" fill="#fde68a">Halloween • Oct 31 (Ancient Samhain)</text></svg>`
          };
          return scenes[id] || scenes.tet;
        };

        const panelsHtml = w.ideas.map((idea, idx) => {
          const mediaHeroHtml = `
            <div class="w-media-hero">
              <div class="w-scene-svg">${renderHolidaySvg(idea.id)}</div>
              <div class="w-media-info">
                <div class="w-media-title">🖼️ Visual Scene &amp; Verified Reference Videos — ${idea.shortName}</div>
                <div class="w-media-cap">${idea.visualCaption || 'Explore the visual symbols and watch a short educational video to build real facts before writing.'}</div>
                <div class="w-vid-row">
                  ${(idea.videos || []).map(v => renderVidCard(v, false)).join('')}
                </div>
              </div>
            </div>`;
          const partsHtml = (idea.parts || []).map((pt, pIdx) => `
            <div class="w-part-card wp-${(pIdx % 5) + 1}">
              <div class="w-part-title">${pt.title}${pt.titleVi ? `<span class="bi-vi">(${pt.titleVi})</span>` : ''}</div>
              <div class="w-logic-chain">
                <div class="w-lc-box lc-idea">
                  <div class="w-lc-head">💡 1. Think &amp; Open the Idea</div>
                  <div style="font-size:0.84rem;color:#1e293b;font-weight:700;">${pt.think}</div>
                  ${pt.thinkVi ? `<div class="bi-vi">${pt.thinkVi}</div>` : ''}
                  ${pt.rawIdea ? `<div style="margin-top:6px;font-size:0.8rem;color:#4338ca;background:#eef2ff;padding:5px 8px;border-radius:8px;"><b>Seed Idea:</b> ${pt.rawIdea}</div>` : ''}
                </div>
                <div class="w-lc-box lc-word">
                  <div class="w-lc-head">🔑 2. Choose the Right Words</div>
                  <div>${(pt.vocab || []).map(v => `<button class="word-chip" style="padding:3px 9px;font-size:0.79rem;" onclick="SQAudio.speakWord(${escAttr(v.w)})">🔊 <b>${v.w}</b>${v.en ? ` <span style="color:#64748b;font-weight:600;">(${v.en})</span>` : ''}${v.m ? `<span class="bi-vi">[${v.m}]</span>` : ''}</button>`).join('')}</div>
                </div>
                <div class="w-lc-box lc-sent">
                  <div class="w-lc-head">✨ 3. Build the Complete Sentence</div>
                  <div style="font-size:0.75rem;color:#64748b;font-weight:700;margin-bottom:3px;">Starter (click to insert):</div>
                  <div>${(pt.frames || []).map(t => `<span class="mm-chip" onclick="SQEngine.insertText('${w.id}', ${escAttr(t)})">+ ${t}</span>`).join('')}</div>
                  <div style="font-size:0.75rem;color:#15803d;font-weight:700;margin:6px 0 3px;">Full Example (click to insert):</div>
                  <div>${(pt.sentences || []).map(s => `<span class="mm-chip" style="background:#f0fdf4;border-color:#86efac;color:#14532d;" onclick="SQEngine.insertText('${w.id}', ${escAttr(s)})">+ ${s}</span>`).join('')}</div>
                </div>
              </div>
            </div>
          `).join('');
          const mentorBody = idea.annotatedSample || idea.sample;
          const reuseHtml = (idea.reusableStructures && idea.reusableStructures.length) ? `
            <div class="w-reuse-box">
              <div class="w-reuse-title">💎 Reusable Native Structures — Steal These Moves for Any Essay!
                <span class="bi-vi">(Ghi chú các cấu trúc tiếng Anh tự nhiên cực hay để tái sử dụng cho mọi đề bài)</span>
              </div>
              ${idea.reusableStructures.map(rs => `
                <div class="w-reuse-item">
                  <div><span class="w-pattern-pill">${rs.pattern}</span><b>${rs.why}</b></div>
                  <div style="color:#0f766e;margin-top:3px;">✨ <b>Reuse it:</b> <i>${rs.reuse}</i></div>
                  ${rs.vi ? `<div class="bi-vi">(${rs.vi})</div>` : ''}
                </div>
              `).join('')}
            </div>` : '';
          return `
            <div class="w-idea-panel" id="widea-${w.id}-${idea.id}" style="display:${idx === 0 ? 'block' : 'none'};">
              ${mediaHeroHtml}
              <div class="w-part-grid">${partsHtml}</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
                <button class="btn btn-outline btn-sm" onclick="const el=document.getElementById('samp-${w.id}-${idea.id}');el.style.display=el.style.display==='block'?'none':'block'">👀 Show / Hide Full Mentor Paragraph &amp; Structure Notes (${idea.shortName})</button>
              </div>
              ${renderGeminiPlayerHtml(`write_${w.id}_${idea.id}`, `Listen to Mentor Text: ${idea.shortName}`)}
              <div id="samp-${w.id}-${idea.id}" class="passage" style="display:none;margin-top:12px;margin-bottom:0;font-size:0.93rem;max-width:100%;">
                <b>🌟 Complete Informative Mentor Paragraph (CCSS W.4.2 Grade 4 / Near-B1) — ${idea.shortName}:</b>
                <div class="w-mentor-legend" style="margin-top:8px;">
                  <span class="wm-tag mt-1">🔵 1. Topic Sentence</span>
                  <span class="wm-tag mt-2">🟣 2. Real History</span>
                  <span class="wm-tag mt-3">🟢 3. Traditions &amp; Facts</span>
                  <span class="wm-tag mt-4">🟠 4. How I Celebrate</span>
                  <span class="wm-tag mt-5">🔴 5. Concluding Statement</span>
                </div>
                <div style="line-height:1.95;">${mentorBody}</div>
                ${reuseHtml}
              </div>
            </div>`;
        }).join('');

        return `
          <div class="q-box" style="background:#fff;" id="wbox-${w.id}">
            <div class="q-head" style="color:#1e1b4b;font-size:1.08rem;">${w.title}</div>
            <p style="font-size:0.89rem;color:#334155;margin:0 0 10px;">${w.prompt}</p>
            <div class="w-bilingual-bar">
              <label class="w-bi-toggle">
                <input type="checkbox" onchange="document.getElementById('wbox-${w.id}').classList.toggle('show-bilingual', this.checked)" />
                <span>🌐 Need help? Show Bilingual Hints (Bật hướng dẫn song ngữ Tiếng Việt nếu con bí ý)</span>
              </label>
              <label style="display:inline-flex;align-items:center;gap:7px;font-weight:800;font-size:0.82rem;color:#334155;cursor:pointer;">
                <input type="checkbox" checked onchange="document.getElementById('winfo-${w.id}').style.display=this.checked?'block':'none'" style="width:17px;height:17px;accent-color:#4f46e5;" />
                🗺️ Show Infographic
              </label>
            </div>
            <div id="winfo-${w.id}">${infographicHtml}</div>
            ${skillVideosHtml}
            <div style="font-weight:900;color:#312e81;font-size:0.92rem;">✨ Choose 1 of ${w.ideas.length} Holiday Examples to Explore the Logic Flow (Idea → Right Words → Full Sentence):
              <span class="bi-vi">(Chọn 1 trong ${w.ideas.length} chủ đề ngày lễ để xem luồng tư duy từ Ý → Từ phù hợp → Câu hoàn chỉnh)</span>
            </div>
            <div class="idea-tabs">${tabsHtml}</div>
            <label style="display:inline-flex;align-items:center;gap:9px;font-weight:800;color:#4338ca;cursor:pointer;background:#eef2ff;padding:8px 14px;border-radius:12px;margin-bottom:10px;font-size:0.84rem;">
              <input type="checkbox" checked onchange="document.getElementById('wguides-${w.id}').style.display=this.checked?'block':'none'" style="width:18px;height:18px;accent-color:var(--primary);" />
              🧠 Show / Hide 5-Stage Logical Guide &amp; Mentor Audio
            </label>
            <div id="wguides-${w.id}">${panelsHtml}</div>
            <div style="margin-top:16px;font-weight:900;color:#1e1b4b;font-size:0.94rem;">✍️ Your Writing Space (Target: 90–140 words):
              <span class="bi-vi">(Khu vực tự viết bài của con — Radar bên dưới sẽ tự động bật sáng xanh khi con đạt từng tiêu chí!)</span>
            </div>
            <div class="w-radar-bar" id="wradar-${w.id}">
              <div class="w-radar-pill" id="wr-len-${w.id}">📏 Độ dài: 0/90+ từ</div>
              <div class="w-radar-pill" id="wr-link-${w.id}">🔗 Từ nối Informative</div>
              <div class="w-radar-pill" id="wr-voc-${w.id}">🏛️ Từ vựng chủ đề</div>
              <div class="w-radar-pill" id="wr-sent-${w.id}">✅ Đủ 4+ câu chuẩn</div>
            </div>
            <textarea class="inp-area" id="ta-${w.id}" oninput="SQEngine.countWords('${w.id}')" placeholder="Write your informative paragraph here... Start with a clear topic sentence, give a real historical fact, explain the main traditions with linking words, share how you celebrate, and wrap up with a strong concluding statement!"></textarea>
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;">
              <span class="badge b-blue" id="wc-${w.id}">Words: 0 / 90–120</span>
              <button class="btn btn-amber btn-sm" onclick="SQEngine.jumpToKnowledge('k-writing','ta-${w.id}','sec-${secId}')">📚 Writing Tips</button>
            </div>
            <div class="w-rubric-box">
              <div style="font-weight:900;color:#15803d;margin-bottom:6px;">✅ Grade 4 Informative Self-Check Rubric (CCSS W.4.2 — Check all 5!):
                <span class="bi-vi">(Tự chấm điểm theo 5 tiêu chí chuẩn Informative Paragraph lớp 4)</span>
              </div>
              <label class="w-rubric-item"><input type="checkbox" /> <span><b>1. Clear Topic Sentence &amp; Capitalization (W.4.2.a):</b> Did I clearly introduce the holiday and capitalize its proper name (e.g., <i>Tet, Hung Kings' Day, National Day</i>)?<span class="bi-vi">(Câu chủ đề nêu rõ tên ngày lễ + viết hoa đúng tên riêng chưa?)</span></span></label>
              <label class="w-rubric-item"><input type="checkbox" /> <span><b>2. Real Historical Fact (W.4.2.b):</b> Did I include an accurate fact about when or why the holiday began?<span class="bi-vi">(Có nêu nguồn gốc/mốc lịch sử chính xác, không chung chung chưa?)</span></span></label>
              <label class="w-rubric-item"><input type="checkbox" /> <span><b>3. Specific Traditions &amp; Linking Words (W.4.2.c–d):</b> Did I use precise holiday words and smooth links (<i>For example, Another tradition, During this time</i>)?<span class="bi-vi">(Có mô tả phong tục cụ thể bằng từ vựng chuẩn và từ nối tự nhiên chưa?)</span></span></label>
              <label class="w-rubric-item"><input type="checkbox" /> <span><b>4. Authentic Personal Celebration:</b> Did I describe how my own family or school really celebrates this holiday?<span class="bi-vi">(Có chia sẻ cách gia đình/trường của con thực sự đón lễ này chưa?)</span></span></label>
              <label class="w-rubric-item"><input type="checkbox" /> <span><b>5. Strong Concluding Statement (W.4.2.e):</b> Does my final sentence tie back to the holiday's meaning without using a robotic <i>"In conclusion"</i>?<span class="bi-vi">(Câu kết có khẳng định lại ý nghĩa ngày lễ một cách tự nhiên, không khô cứng?)</span></span></label>
            </div>
          </div>`;
      }

      return `
      <div class="q-box" style="background:#fff;">
        <div class="q-head" style="color:#1e1b4b;font-size:1.05rem;">${w.title}</div>
        <p style="font-size:0.88rem;color:#475569;margin:0 0 12px;">${w.prompt}</p>
        <label style="display:inline-flex;align-items:center;gap:9px;font-weight:800;color:#4338ca;cursor:pointer;background:#eef2ff;padding:9px 15px;border-radius:12px;">
          <input type="checkbox" onchange="document.getElementById('mm-${w.id}').classList.toggle('show', this.checked)" style="width:19px;height:19px;accent-color:var(--primary);" />
          🧠 Bật Mindmap 4 Bước Gợi Ý Chi Tiết (Bấm vào từng ý để chèn thẳng vào bài!)
        </label>
        <div class="mm-box" id="mm-${w.id}">
          <div class="mm-grid">
            <div class="mm-node"><b>1️⃣ Bắt đầu (Topic Sentence)</b><br/>${w.mm.s1.map(t => `<span class="mm-chip" onclick="SQEngine.insertText('${w.id}', ${escAttr(t)})">+ ${t}</span>`).join('')}</div>
            <div class="mm-node n2"><b>2️⃣ Ý phụ (Supporting Ideas)</b><br/>${w.mm.s2.map(t => `<span class="mm-chip" onclick="SQEngine.insertText('${w.id}', ${escAttr(t)})">+ ${t}</span>`).join('')}</div>
            <div class="mm-node n3"><b>3️⃣ Từ nối & Từ vựng nâng điểm</b><br/>${w.mm.s3.map(t => `<span class="mm-chip" onclick="SQEngine.insertText('${w.id}', ${escAttr(t)})">+ ${t}</span>`).join('')}</div>
            <div class="mm-node n4"><b>4️⃣ Tổng kết (Conclusion)</b><br/>${w.mm.s4.map(t => `<span class="mm-chip" onclick="SQEngine.insertText('${w.id}', ${escAttr(t)})">+ ${t}</span>`).join('')}</div>
          </div>
        </div>
        <textarea class="inp-area" id="ta-${w.id}" oninput="SQEngine.countWords('${w.id}')" placeholder="Write your paragraph here..."></textarea>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;">
          <span class="badge b-blue" id="wc-${w.id}">Words: 0 / 90–140</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="const el=document.getElementById('samp-${w.id}');el.style.display=el.style.display==='block'?'none':'block'">👀 Xem bài mẫu</button>
            <button class="btn btn-amber btn-sm" onclick="SQEngine.jumpToKnowledge('k-writing','ta-${w.id}','sec-${secId}')">📚 Công thức viết</button>
          </div>
        </div>
        ${renderGeminiPlayerHtml(`write_${w.id}`, 'Nghe đọc bài mẫu (Giọng chuẩn Gemini)')}
        <div id="samp-${w.id}" class="passage" style="display:none;margin-top:12px;margin-bottom:0;font-size:0.92rem;max-width:100%;">
          <b>Bài mẫu đạt chuẩn:</b><br/>${w.sample}
        </div>
      </div>`;
    }).join('');

    list.forEach(w => {
      if (Array.isArray(w.ideas) && w.ideas.length) {
        w.ideas.forEach(idea => {
          bindGeminiPlayer(`write_${w.id}_${idea.id}`, `writing_${w.id}_${idea.id}`, idea.sample);
        });
      } else {
        bindGeminiPlayer(`write_${w.id}`, `writing_${w.id}`, w.sample);
      }
    });
  }

  function selectWritingIdea(wid, ideaId, btnEl) {
    SQAudio.stop();
    const box = document.getElementById(`wbox-${wid}`);
    if (!box) return;
    box.querySelectorAll('.idea-tab').forEach(b => b.classList.toggle('active', b === btnEl));
    box.querySelectorAll('.w-idea-panel').forEach(p => {
      p.style.display = p.id === `widea-${wid}-${ideaId}` ? 'block' : 'none';
    });
  }

  function renderSpeakingSection(secId) {
    const root = document.getElementById(`mount-${secId}`);
    const sp = SUBJECT.speaking;
    if (!sp) return;
    let html = `<div class="rule-card" style="margin-bottom:16px;">
      <b>🗣️ Speaking Frames:</b><br/>
      ${(sp.frames || []).map(f => `<span class="badge ${f.badge}">${f.label}:</span> ${f.text} &nbsp;`).join('')}
    </div>`;
    if (sp.part1?.length) {
      html += `<h3>Part I. Short Answers</h3>`;
      sp.part1.forEach(grp => {
        html += `<div class="group-banner">${grp.u}</div>`;
        grp.qs.forEach(item => {
          html += `<div class="q-box">
            <div class="q-head">${item.q}</div>
            <div style="font-size:0.9rem;color:#0f766e;">💡 <b>Gợi ý:</b> ${item.a}</div>
            <button class="btn btn-outline btn-sm" style="margin-top:8px;" onclick="SQAudio.speakWebSpeech(${escAttr(item.a)}, 0.95, '${SUBJECT.lang || 'en-US'}')">🔊 Nghe đọc mẫu</button>
          </div>`;
        });
      });
    }
    if (sp.part2?.length) {
      html += `<h3>Part II. Long Answers</h3>`;
      sp.part2.forEach(item => {
        html += `<div class="q-box">
          <div class="q-head">${item.q}</div>
          <div style="font-size:0.9rem;color:#1e1b4b;">🌟 <b>Bài nói mẫu:</b> ${item.a}</div>
          <button class="btn btn-purple btn-sm" style="margin-top:8px;" onclick="SQAudio.playSmartAudio('speaking_${item.id}', ${escAttr(item.a)}, 0.95)">🔊 Nghe giọng Gemini</button>
        </div>`;
      });
    }
    root.innerHTML = html;
  }

  function insertText(wid, txt) {
    const ta = document.getElementById('ta-' + wid);
    if (!ta) return;
    ta.value = (ta.value ? ta.value.trim() + ' ' : '') + txt;
    countWords(wid);
    saveAnswers();
    ta.focus();
  }

  function countWords(wid) {
    const ta = document.getElementById('ta-' + wid);
    const el = document.getElementById('wc-' + wid);
    if (!ta || !el) return;
    const txt = ta.value.trim();
    const n = txt ? txt.split(/\s+/).length : 0;
    el.textContent = `Words: ${n} / 90–140 ` + (n >= 90 && n <= 150 ? '✅ Great length!' : '');
    el.className = 'badge ' + (n >= 90 && n <= 150 ? 'b-green' : 'b-blue');

    // Update Live Smart Writing Radar badges
    const pLen = document.getElementById(`wr-len-${wid}`);
    const pLink = document.getElementById(`wr-link-${wid}`);
    const pVoc = document.getElementById(`wr-voc-${wid}`);
    const pSent = document.getElementById(`wr-sent-${wid}`);
    if (pLen && pLink && pVoc && pSent) {
      const okLen = n >= 90;
      const okLink = /\b(for example|another|during|in addition|because|so|as a result|altogether|through|above all|also)\b/i.test(txt);
      const okVoc = /\b(tradition|history|celebrat|symboliz|ancestor|festival|custom|heritage|commemorat|gratitude|holiday|family)\w*/i.test(txt);
      const sentCnt = (txt.match(/[.!?]+/g) || []).length;
      const okSent = /^[A-Z]/.test(txt) && sentCnt >= 4;
      pLen.textContent = okLen ? `📏 Độ dài: ${n} từ ✓` : `📏 Độ dài: ${n}/90+ từ`;
      pLen.classList.toggle('lit', okLen);
      pLink.textContent = okLink ? '🔗 Có từ nối mượt ✓' : '🔗 Từ nối Informative';
      pLink.classList.toggle('lit', okLink);
      pVoc.textContent = okVoc ? '🏛️ Từ vựng chủ đề ✓' : '🏛️ Từ vựng chủ đề';
      pVoc.classList.toggle('lit', okVoc);
      pSent.textContent = okSent ? `✅ ${sentCnt} câu chuẩn ✓` : `✅ Đủ 4+ câu (${sentCnt}/4)`;
      pSent.classList.toggle('lit', okSent);
    }
  }

  // ==================== KNOWLEDGE & VOCAB HUB ====================
  function buildHubSidebar(containerEl, cards, cfg) {
    const items = cards.map((card, idx) => {
      if (!card.id) card.id = `${cfg.prefix}-auto-${idx + 1}`;
      const titleEl = card.querySelector('.card-title > span:first-child');
      const badgeEl = card.querySelector('.card-title .badge');
      const fullTitle = (titleEl?.textContent || `Mục ${idx + 1}`).trim();
      const shortTitle = (card.dataset.nav || (fullTitle.length > 34 ? fullTitle.slice(0, 33) + '…' : fullTitle)).trim();
      const groupName = (card.dataset.group || '').trim();
      const badgeText = (badgeEl?.textContent || '').trim();
      return { id: card.id, shortTitle, fullTitle, groupName, badgeText };
    });

    cards.forEach((card, idx) => {
      const prev = idx > 0 ? items[idx - 1] : null;
      const next = idx < items.length - 1 ? items[idx + 1] : null;
      const navDiv = document.createElement('div');
      navDiv.className = 'sec-footer-nav';
      navDiv.innerHTML = `
        ${prev ? `<button class="btn btn-outline btn-sm" onclick="SQEngine.${cfg.focusFn}('${prev.id}')">⬅ ${prev.shortTitle}</button>` : '<span></span>'}
        ${next ? `<button class="btn btn-outline btn-sm" onclick="SQEngine.${cfg.focusFn}('${next.id}')">Tiếp theo: ${next.shortTitle} ➡</button>` : `<button class="btn btn-primary btn-sm" onclick="SQEngine.goTab('${cfg.endTab}')">${cfg.endLabel}</button>`}
      `;
      card.appendChild(navDiv);
    });

    const searchHtml = cfg.hasSearch
      ? `<input type="text" id="vocabSearchInp" class="vocab-search-inp" placeholder="🔍 Tìm nhanh từ vựng..." autocomplete="off" />`
      : '';

    let lastGroup = '';
    const navListHtml = items.map((it, idx) => {
      let grpHtml = '';
      if (it.groupName && it.groupName !== lastGroup) {
        lastGroup = it.groupName;
        grpHtml = `<div class="ws-group-head">${it.groupName}</div>`;
      }
      return `${grpHtml}<button class="ws-nav-item ${cfg.prefix}-nav-item ${idx === 0 ? 'active' : ''}" data-kid="${it.id}" title="${it.fullTitle}">
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:178px;">${it.shortTitle}</span>
        ${it.badgeText ? `<span class="ws-score-pill">${it.badgeText.split('•').pop().trim()}</span>` : ''}
      </button>`;
    }).join('');

    const extraBtnHtml = cfg.extraBtn || '';

    containerEl.innerHTML = `
      <div class="ws-layout">
        <aside class="ws-sidebar">
          <div style="font-weight:900;font-size:0.86rem;color:#312e81;margin-bottom:8px;">${cfg.header}</div>
          ${searchHtml}
          <div class="ws-mode-bar">
            <button class="ws-mode-btn ${cfg.isFocus ? 'active' : ''}" id="${cfg.prefix}ModeFocusBtn">🎯 Tập Trung</button>
            <button class="ws-mode-btn ${!cfg.isFocus ? 'active' : ''}" id="${cfg.prefix}ModeAllBtn">📜 Xem Hết</button>
          </div>
          <div id="${cfg.prefix}NavList">${navListHtml}</div>
          ${extraBtnHtml}
        </aside>
        <div class="ws-main" id="${cfg.prefix}MainMount"></div>
      </div>
    `;

    const mount = document.getElementById(`${cfg.prefix}MainMount`);
    cards.forEach(c => mount.appendChild(c));
    return items;
  }

  function renderKnowledge() {
    const kTab = document.getElementById('tab-knowledge');
    const vTab = document.getElementById('tab-vocab');
    const vTabBtn = document.querySelector('.tab-btn[data-tab="tab-vocab"]');
    const rawHtml = SUBJECT.knowledgeHtml || '<div class="card">Chưa có nội dung kho kiến thức cho môn này.</div>';
    const tmp = document.createElement('div');
    tmp.innerHTML = rawHtml;
    const allCards = [...tmp.querySelectorAll('.k-section')];

    if (allCards.length < 2) {
      kTab.innerHTML = rawHtml;
      if (vTabBtn) vTabBtn.style.display = 'none';
      return;
    }

    const vocabCards = allCards.filter(c => c.id && c.id.startsWith('k-vocab-'));
    const coreCards = allCards.filter(c => !c.id || !c.id.startsWith('k-vocab-'));

    const totalVocab = vocabCards.reduce((acc, c) => acc + c.querySelectorAll('.vocab-para-card').length, 0);

    // 1. Core Knowledge Hub (Tab 2)
    const kItems = buildHubSidebar(kTab, coreCards, {
      prefix: 'k',
      header: `💡 Kiến Thức Trọng Tâm (${coreCards.length} chuyên đề)`,
      focusFn: 'focusKnowledge',
      isFocus: K_FOCUS_MODE,
      endTab: 'tab-worksheet',
      endLabel: '📝 Sang Làm Đề Cương ➡',
      hasSearch: false,
      extraBtn: totalVocab ? `<hr style="border:none;border-top:1.5px solid #eef2ff;margin:10px 0;" /><button class="btn btn-outline btn-sm" style="width:100%;justify-content:center;" onclick="SQEngine.goTab('tab-vocab')">📚 Mở Kho Từ Vựng (${totalVocab} từ) ↗</button>` : ''
    });
    CURRENT_K_ID = kItems[0]?.id || null;
    document.getElementById('kModeFocusBtn')?.addEventListener('click', () => setKnowledgeMode(true));
    document.getElementById('kModeAllBtn')?.addEventListener('click', () => setKnowledgeMode(false));
    document.querySelectorAll('.k-nav-item').forEach(btn => {
      btn.addEventListener('click', () => focusKnowledge(btn.dataset.kid));
    });
    if (CURRENT_K_ID) focusKnowledge(CURRENT_K_ID, false);

    // 2. Dedicated Vocabulary Hub by Unit (Tab 3)
    if (vocabCards.length && vTab) {
      if (vTabBtn) {
        const totalVocab = vocabCards.reduce((acc, c) => acc + c.querySelectorAll('.vocab-para-card').length, 0);
        vTabBtn.style.display = '';
        vTabBtn.textContent = `📚 3. Kho Từ Vựng (${totalVocab})`;
      }
      const vItems = buildHubSidebar(vTab, vocabCards, {
        prefix: 'v',
        header: `📚 Từ Vựng Theo Unit (${vocabCards.length} chủ đề)`,
        focusFn: 'focusVocabUnit',
        isFocus: V_FOCUS_MODE,
        endTab: 'tab-flashcards',
        endLabel: '🃏 Luyện Flashcards 3D ➡',
        hasSearch: true
      });
      CURRENT_V_ID = vItems[0]?.id || null;
      document.getElementById('vModeFocusBtn')?.addEventListener('click', () => setVocabMode(true));
      document.getElementById('vModeAllBtn')?.addEventListener('click', () => setVocabMode(false));
      document.querySelectorAll('.v-nav-item').forEach(btn => {
        btn.addEventListener('click', () => focusVocabUnit(btn.dataset.kid));
      });
      document.getElementById('vocabSearchInp')?.addEventListener('input', (e) => filterVocabCards(e.target.value));
      if (CURRENT_V_ID) focusVocabUnit(CURRENT_V_ID, false);
    } else if (vTabBtn) {
      vTabBtn.style.display = 'none';
    }
    if (window.SQGames && typeof SQGames.hydrateVocabPhotos === 'function') {
      SQGames.hydrateVocabPhotos(SUBJECT.id);
    }
  }

  function focusKnowledge(kId, shouldScroll = true) {
    if (kId && kId.startsWith('k-vocab-') && document.getElementById('vMainMount')) {
      goTab('tab-vocab');
      focusVocabUnit(kId, shouldScroll);
      return;
    }
    CURRENT_K_ID = kId;
    document.querySelectorAll('.k-nav-item').forEach(b => b.classList.toggle('active', b.dataset.kid === kId));
    const cards = document.querySelectorAll('#kMainMount .k-section');
    if (K_FOCUS_MODE) {
      cards.forEach(c => c.classList.toggle('hidden-focus', c.id !== kId));
      if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      cards.forEach(c => c.classList.remove('hidden-focus'));
      if (shouldScroll) document.getElementById(kId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function setKnowledgeMode(isFocus) {
    K_FOCUS_MODE = isFocus;
    document.getElementById('kModeFocusBtn')?.classList.toggle('active', isFocus);
    document.getElementById('kModeAllBtn')?.classList.toggle('active', !isFocus);
    if (CURRENT_K_ID) focusKnowledge(CURRENT_K_ID);
  }

  function focusVocabUnit(vId, shouldScroll = true) {
    CURRENT_V_ID = vId;
    document.querySelectorAll('.v-nav-item').forEach(b => b.classList.toggle('active', b.dataset.kid === vId));
    const cards = document.querySelectorAll('#vMainMount .k-section');
    if (V_FOCUS_MODE) {
      cards.forEach(c => c.classList.toggle('hidden-focus', c.id !== vId));
      if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      cards.forEach(c => c.classList.remove('hidden-focus'));
      if (shouldScroll) document.getElementById(vId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function setVocabMode(isFocus) {
    V_FOCUS_MODE = isFocus;
    document.getElementById('vModeFocusBtn')?.classList.toggle('active', isFocus);
    document.getElementById('vModeAllBtn')?.classList.toggle('active', !isFocus);
    if (CURRENT_V_ID) focusVocabUnit(CURRENT_V_ID);
  }

  function filterVocabCards(raw) {
    const q = (raw || '').trim().toLowerCase();
    const sections = document.querySelectorAll('#vMainMount .k-section');
    if (!q) {
      sections.forEach(sec => sec.querySelectorAll('.vocab-para-card').forEach(c => { c.style.display = ''; }));
      if (CURRENT_V_ID) focusVocabUnit(CURRENT_V_ID, false);
      return;
    }
    sections.forEach(sec => {
      let matched = 0;
      sec.querySelectorAll('.vocab-para-card').forEach(c => {
        const hit = c.textContent.toLowerCase().includes(q);
        c.style.display = hit ? '' : 'none';
        if (hit) matched++;
      });
      sec.classList.toggle('hidden-focus', matched === 0);
    });
  }

  function renderStudyPlan() {
    const banner = document.getElementById('planScienceBanner');
    if (banner) {
      banner.innerHTML = `
        <div class="wi-engine" style="margin-bottom:12px;">
          <div class="wi-step st-idea">
            <div class="wi-step-lbl">⏱️ 1. Quy tắc 20 – 5 (Kids Pomodoro)</div>
            Não trẻ 9 tuổi tập trung sâu tối ưu <b>18–25 phút/phiên</b>. Học đúng <b>20 phút</b> rồi đứng dậy nghỉ vận động <b>5 phút</b> — tuyệt đối không học nhồi 2 tiếng liền!
          </div>
          <div class="wi-arrow">➜</div>
          <div class="wi-step st-word">
            <div class="wi-step-lbl">🧠 2. Gợi nhớ "No-Peeking" (Retrieval)</div>
            Đọc lý thuyết chỉ 5 phút rồi <b>gấp lại tự làm bài / tự đọc nghĩa Flashcard</b>. Càng tự lục trí nhớ, não càng tạo đường dẫn nhớ sâu!
          </div>
          <div class="wi-arrow">➜</div>
          <div class="wi-step st-sent">
            <div class="wi-step-lbl">📅 3. Chia nhỏ &amp; Ôn ngắt quãng (Spacing)</div>
            Chia 80 từ thành <b>4 lô nhỏ theo ngày</b> + dành 5 phút đầu ngày sau ôn lại câu từng sai để thắng "đường cong quên".
          </div>
        </div>
      `;
    }
    const tbody = document.getElementById('planTableBody');
    const rows = SUBJECT.studyPlan || [];
    const planKey = `sq_plan_${SUBJECT.id}`;
    let doneMap = {};
    try { doneMap = JSON.parse(localStorage.getItem(planKey) || '{}'); } catch {}
    tbody.innerHTML = rows.map((r, idx) => `
      <tr>
        <td style="text-align:center;"><input type="checkbox" class="plan-chk" data-idx="${idx}" ${doneMap[idx] ? 'checked' : ''} style="width:19px;height:19px;accent-color:var(--primary);cursor:pointer;" /></td>
        <td><b>${r.step}</b>${r.goal ? `<div style="font-size:0.72rem;color:#4338ca;font-weight:800;margin-top:2px;">${r.goal}</div>` : ''}</td>
        <td><span class="badge b-blue">${r.time}</span></td>
        <td style="line-height:1.55;">${r.task}</td>
        <td><button class="btn btn-sm btn-primary" onclick="SQEngine.goTab('${r.actionTab}');${r.actionSec ? `SQEngine.focusSection('sec-${r.actionSec}')` : ''}${r.actionK ? `SQEngine.focusKnowledge('${r.actionK}')` : ''}">${r.btnLabel}</button></td>
      </tr>
    `).join('');
    tbody.querySelectorAll('.plan-chk').forEach(chk => {
      chk.addEventListener('change', () => {
        doneMap[chk.dataset.idx] = chk.checked;
        localStorage.setItem(planKey, JSON.stringify(doneMap));
      });
    });
  }

  // ==================== GRADING & REPORT ====================
  function gradeItem(sec, item) {
    let ok = false, userAns = '', rightAns = '';
    if (item.type === 'mcq') {
      const chosen = document.querySelector(`input[name="q_${item.id}"]:checked`);
      userAns = chosen ? LETTERS[Number(chosen.value)] + '. ' + stripTags(item.opts[Number(chosen.value)]) : '(Chưa chọn)';
      rightAns = LETTERS[item.ans] + '. ' + stripTags(item.opts[item.ans]);
      ok = chosen && Number(chosen.value) === item.ans;
    } else if (item.type === 'fill') {
      const val = document.getElementById('inp-' + item.id)?.value || '';
      userAns = val.trim() || '(Bỏ trống)';
      rightAns = item.ans[0];
      ok = item.ans.some(a => norm(a) === norm(val));
    } else if (item.type === 'keyword') {
      const val = document.getElementById('inp-' + item.id)?.value || '';
      userAns = val.trim() || '(Bỏ trống)';
      rightAns = item.sample;
      const nv = norm(val);
      ok = item.keys.some(k => nv.includes(k));
    }

    const secId = `sec-${sec}`;
    if (item.isCloze) {
      const inp = document.getElementById('inp-' + item.id);
      if (inp) {
        inp.classList.remove('correct', 'wrong');
        inp.classList.add(ok ? 'correct' : 'wrong');
      }
    } else {
      const box = document.getElementById('box-' + item.id);
      const fb = document.getElementById('fb-' + item.id);
      if (box && fb) {
        box.classList.remove('correct', 'wrong');
        box.classList.add(ok ? 'correct' : 'wrong');
        fb.className = 'fb-note show ' + (ok ? 'fb-ok' : 'fb-err');
        fb.innerHTML = `
          <div>${ok ? '✅ <b>Chính xác!</b>' : `❌ <b>Chưa đúng.</b> Đáp án đúng: <b>${rightAns}</b>`}</div>
          <div style="margin-top:4px;">💡 ${item.exp}</div>
          ${item.k ? `<button class="k-link-btn" onclick="SQEngine.jumpToKnowledge('${item.k}','box-${item.id}','${secId}')">📚 Xem quy luật / kiến thức liên quan →</button>` : ''}
        `;
      }
    }
    RESULTS[item.id] = { sec, secId, ok, userAns, rightAns, exp: item.exp, k: item.k, q: item.q || `${sec.toUpperCase()} #${item.id}` };
    return ok;
  }

  function renderClozeFeedbacks(secId) {
    const passages = (SUBJECT.clozePassages || []).filter(p => p.sectionId === secId);
    const items = SUBJECT.questions?.[secId] || [];
    passages.forEach(p => {
      const box = document.getElementById('cfb-' + p.id);
      if (!box) return;
      const pIds = [...p.template.matchAll(/\{\{([^|}]+)\|/g)].map(m => m[1]);
      const pItems = items.filter(q => pIds.includes(q.id));
      if (!pItems.some(q => RESULTS[q.id])) return;
      const wrongItems = pItems.filter(q => RESULTS[q.id] && !RESULTS[q.id].ok);
      if (!wrongItems.length) {
        box.innerHTML = `<div class="fb-note show fb-ok">🎉 Đoạn (${p.id}) đúng 100%!</div>`;
      } else {
        box.innerHTML = wrongItems.map(q => {
          const r = RESULTS[q.id];
          return `<div class="fb-note show fb-err">
            <b>${q.q}:</b> Con điền <i>${r.userAns}</i> → Đáp án đúng: <b>${r.rightAns}</b> (${q.exp})
            ${q.k ? `<button class="k-link-btn" style="margin-left:8px;margin-top:0;" onclick="SQEngine.jumpToKnowledge('${q.k}','cloze-${p.id}','sec-${secId}')">📚 Xem kiến thức</button>` : ''}
          </div>`;
        }).join('');
      }
    });
  }

  function resetItems(list, secId) {
    list.forEach(item => {
      if (item.type === 'mcq') {
        document.querySelectorAll(`input[name="q_${item.id}"]`).forEach(r => { r.checked = false; });
      } else {
        const inp = document.getElementById('inp-' + item.id);
        if (inp) {
          inp.value = '';
          inp.classList.remove('correct', 'wrong');
        }
      }
      const box = document.getElementById('box-' + item.id);
      if (box) box.classList.remove('correct', 'wrong');
      const fb = document.getElementById('fb-' + item.id);
      if (fb) { fb.className = 'fb-note'; fb.innerHTML = ''; }
      delete RESULTS[item.id];
    });
    if (secId) {
      const passages = (SUBJECT.clozePassages || []).filter(p => p.sectionId === secId);
      passages.forEach(p => {
        const cfb = document.getElementById('cfb-' + p.id);
        if (cfb) cfb.innerHTML = '';
      });
    }
    saveAnswers();
    updateTotals();
    renderReport();
  }

  function resetExercise(gKey) {
    const grp = EXERCISE_GROUPS[gKey];
    if (!grp) return;
    const list = (SUBJECT.questions?.[grp.secId] || []).filter(it => grp.ids.includes(it.id));
    resetItems(list);
    showToast(`🔄 Đã làm mới ${list.length} câu — con làm lại rồi bấm Chấm điểm nhé!`);
  }

  function resetSection(sec) {
    const list = SUBJECT.questions?.[sec] || [];
    if (!list.length) return;
    resetItems(list, sec);
    showToast(`🔄 Đã làm mới toàn bộ phần ${sec.toUpperCase()} (${list.length} câu)!`);
  }

  function isItemAnswered(item) {
    if (item.type === 'mcq') {
      return Boolean(document.querySelector(`input[name="q_${item.id}"]:checked`));
    }
    const val = document.getElementById('inp-' + item.id)?.value || '';
    return val.trim().length > 0;
  }

  function ensureAllAnswered(list, label, warnElId) {
    const missing = list.filter(it => !isItemAnswered(it));
    const warnEl = warnElId ? document.getElementById(warnElId) : null;
    if (!missing.length) {
      if (warnEl) { warnEl.style.display = 'none'; warnEl.textContent = ''; }
      return true;
    }
    // Highlight unanswered items and scroll to the first missing one
    document.querySelectorAll('.q-missing').forEach(el => el.classList.remove('q-missing'));
    missing.forEach(it => {
      const target = it.isCloze ? document.getElementById('inp-' + it.id) : document.getElementById('box-' + it.id);
      if (target) {
        target.classList.add('q-missing');
        setTimeout(() => target.classList.remove('q-missing'), 3500);
      }
    });
    const first = missing[0];
    const firstEl = first.isCloze ? document.getElementById('inp-' + first.id) : document.getElementById('box-' + first.id);
    if (firstEl) {
      firstEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const inp = document.getElementById('inp-' + first.id);
      if (inp) setTimeout(() => inp.focus(), 250);
    }
    const msg = `⚠️ Chưa chấm được! Con còn ${missing.length}/${list.length} câu chưa làm trong ${label}. Hãy làm FULL cả Exercise rồi mới bấm Chấm điểm nhé!`;
    if (warnEl) {
      warnEl.textContent = `⚠️ Cần làm full ${list.length}/${list.length} câu (còn thiếu ${missing.length} câu)!`;
      warnEl.style.display = 'inline-block';
    }
    showToast(msg);
    alert(msg);
    return false;
  }

  function gradeExercise(gKey) {
    const grp = EXERCISE_GROUPS[gKey];
    if (!grp) return;
    const list = (SUBJECT.questions?.[grp.secId] || []).filter(it => grp.ids.includes(it.id));
    if (!ensureAllAnswered(list, grp.label || 'Exercise này', `ex-warn-${gKey}`)) return;
    let c = 0;
    list.forEach(it => { if (gradeItem(grp.secId, it)) c++; });
    renderClozeFeedbacks(grp.secId);
    updateTotals();
    renderReport();
    if (window.SQGames) {
      if (c === list.length && list.length > 0) { SQGames.sfxWin(); SQGames.confetti(40); }
      else if (c >= Math.ceil(list.length * 0.7)) { SQGames.sfxOk(); }
      else { SQGames.sfxErr(); }
    }
    showToast(`✅ Kết quả ${grp.label || 'bài tập'}: Đúng ${c} / ${list.length} câu!`);
  }

  function gradeSection(sec) {
    const list = SUBJECT.questions?.[sec] || [];
    if (!ensureAllAnswered(list, `phần ${sec.toUpperCase()}`)) return;
    let c = 0;
    list.forEach(it => { if (gradeItem(sec, it)) c++; });
    renderClozeFeedbacks(sec);
    updateTotals();
    renderReport();
    alert(`Kết quả phần ${sec.toUpperCase()}: Đúng ${c} / ${list.length} câu!`);
  }

  function gradeAll() {
    let gradedEx = 0, skippedEx = 0;
    const touchedSecs = new Set();
    Object.entries(EXERCISE_GROUPS).forEach(([gKey, grp]) => {
      const list = (SUBJECT.questions?.[grp.secId] || []).filter(it => grp.ids.includes(it.id));
      if (!list.length) return;
      if (list.every(it => isItemAnswered(it))) {
        list.forEach(it => gradeItem(grp.secId, it));
        touchedSecs.add(grp.secId);
        gradedEx++;
        const wEl = document.getElementById(`ex-warn-${gKey}`);
        if (wEl) { wEl.style.display = 'none'; wEl.textContent = ''; }
      } else {
        skippedEx++;
      }
    });
    touchedSecs.forEach(sec => renderClozeFeedbacks(sec));
    updateTotals();
    renderReport();
    if (gradedEx === 0 && skippedEx > 0) {
      const msg = `⚠️ Chưa có Exercise nào được làm full! Con cần hoàn thành ĐỦ TẤT CẢ các câu của từng Exercise trước khi chấm điểm nhé.`;
      showToast(msg);
      alert(msg);
      return false;
    }
    if (skippedEx > 0) {
      showToast(`✅ Đã chấm ${gradedEx} Exercise đã làm full (còn ${skippedEx} Exercise chưa làm đủ nên chưa chấm).`);
    }
    return true;
  }

  function updateTotals() {
    const vals = Object.values(RESULTS);
    const right = vals.filter(v => v.ok).length;
    const total = getTotalGradableCount() || 1;
    const xp = right * 10;
    const pct = Math.min(100, Math.round((right / total) * 100));

    document.getElementById('xpVal').textContent = xp;
    document.getElementById('scoreSummaryTop').textContent = `${right}/${total}`;
    document.getElementById('xpBarFill').style.width = pct + '%';

    const sidePct = document.getElementById('wsProgPct');
    const sideBar = document.getElementById('wsProgFill');
    if (sidePct) sidePct.textContent = `${right}/${total} (${pct}%)`;
    if (sideBar) sideBar.style.width = pct + '%';

    const ranks = SUBJECT.ranks || [{ minXp: 0, label: '🌱 Learner' }];
    let rk = ranks[0].label;
    ranks.forEach(r => { if (xp >= r.minXp) rk = r.label; });
    document.getElementById('rankBadge').textContent = rk;

    Object.keys(SUBJECT.questions || {}).forEach(sec => {
      const pill = document.getElementById('pill-' + sec);
      if (!pill) return;
      const tot = SUBJECT.questions[sec].length;
      const ok = SUBJECT.questions[sec].filter(q => RESULTS[q.id]?.ok).length;
      pill.textContent = `${ok}/${tot}`;
      pill.classList.toggle('good', ok === tot && tot > 0);
    });

    Object.entries(EXERCISE_GROUPS).forEach(([gKey, grp]) => {
      const tot = grp.ids.length;
      const ok = grp.ids.filter(id => RESULTS[id]?.ok).length;
      [`ex-pill-${gKey}`, `ex-pill-bot-${gKey}`].forEach(elId => {
        const el = document.getElementById(elId);
        if (!el) return;
        el.textContent = `${ok}/${tot}`;
        el.classList.toggle('good', ok === tot && tot > 0);
      });
    });
  }

  function renderReport() {
    const secs = SUBJECT.sections.filter(s => SUBJECT.questions?.[s.id]?.length);
    document.getElementById('scoreSummaryBox').innerHTML = secs.map(s => {
      const total = SUBJECT.questions[s.id].length;
      const right = SUBJECT.questions[s.id].filter(q => RESULTS[q.id]?.ok).length;
      const pct = Math.round((right / total) * 100);
      return `<div class="rule-card" style="text-align:center;">
        <div style="font-weight:800;color:#1e1b4b;">${s.navLabel}</div>
        <div style="font-size:1.5rem;font-weight:900;color:${pct >= 80 ? '#16a34a' : pct >= 50 ? '#d97706' : '#e11d48'};">${right}/${total}</div>
        <div style="font-size:0.8rem;color:#64748b;">${pct}%</div>
      </div>`;
    }).join('');

    const mistakes = Object.entries(RESULTS).filter(([id, r]) => !r.ok);
    const ml = document.getElementById('mistakeList');
    if (!Object.keys(RESULTS).length) {
      ml.innerHTML = `<p style="color:var(--muted);">Hãy làm bài ở Tab 1 và bấm <b>Chấm điểm</b> để xem thống kê lỗi sai chi tiết tại đây.</p>`;
      return;
    }
    if (!mistakes.length) {
      ml.innerHTML = `<div class="fb-note show fb-ok">🎉 Tuyệt vời! Không có lỗi sai nào trong các câu đã chấm!</div>`;
      return;
    }
    ml.innerHTML = mistakes.map(([id, r]) => `
      <div class="q-box wrong">
        <div class="q-head">${r.q}</div>
        <div style="font-size:0.88rem;">❌ Con làm: <b>${r.userAns}</b> &nbsp;|&nbsp; ✅ Đáp án đúng: <b style="color:#15803d;">${r.rightAns}</b></div>
        <div style="font-size:0.86rem;margin-top:4px;">💡 ${r.exp}</div>
        <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
          ${r.k ? `<button class="k-link-btn" onclick="SQEngine.jumpToKnowledge('${r.k}','box-${id}','${r.secId}')">📚 Xem kiến thức liên quan</button>` : ''}
          <button class="btn btn-outline btn-sm" onclick="SQEngine.goToQuestion('box-${id}','${r.secId}')">🔄 Quay lại làm lại câu này</button>
        </div>
      </div>
    `).join('');
  }

  // ==================== NAVIGATION & FOCUS MODE ====================
  function goTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
    document.querySelectorAll('.panel').forEach(p => p.classList.toggle('active', p.id === tabId));
    if (tabId === 'tab-report') renderReport();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function focusSection(secId) {
    CURRENT_SEC = secId;
    document.querySelectorAll('.ws-nav-item').forEach(b => b.classList.toggle('active', b.dataset.sec === secId));
    if (FOCUS_MODE) {
      document.querySelectorAll('.ws-section').forEach(s => s.classList.toggle('hidden-focus', s.id !== secId));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.querySelectorAll('.ws-section').forEach(s => s.classList.remove('hidden-focus'));
      document.getElementById(secId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function setWorksheetMode(isFocus) {
    FOCUS_MODE = isFocus;
    document.getElementById('modeFocusBtn').classList.toggle('active', isFocus);
    document.getElementById('modeAllBtn').classList.toggle('active', !isFocus);
    if (CURRENT_SEC) focusSection(CURRENT_SEC);
  }

  function jumpToKnowledge(kId, fromBoxId, fromSecId) {
    LAST_RETURN_Q_ID = fromBoxId;
    if (fromSecId) LAST_RETURN_SEC = fromSecId;
    if (kId && kId.startsWith('k-vocab-') && document.getElementById('vMainMount')) {
      goTab('tab-vocab');
      focusVocabUnit(kId, false);
    } else {
      goTab('tab-knowledge');
      focusKnowledge(kId, false);
    }
    setTimeout(() => {
      document.querySelectorAll('.k-highlight').forEach(el => el.classList.remove('k-highlight'));
      const target = document.getElementById(kId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.classList.add('k-highlight');
        setTimeout(() => target.classList.remove('k-highlight'), 3500);
      }
      document.getElementById('backToQBtn').style.display = 'inline-block';
    }, 100);
  }

  function goToQuestion(boxId, secId) {
    goTab('tab-worksheet');
    if (secId) focusSection(secId);
    setTimeout(() => {
      const el = document.getElementById(boxId) || document.getElementById('inp-' + boxId.replace('box-', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
  }

  // ==================== FLASHCARDS & WORD GAME ARCADE ====================
  function updateMasteryBadge() {
    const badge = document.getElementById('fcMasteryBadge');
    if (!badge || !window.SQGames) return;
    const all = SUBJECT.flashcards || [];
    const m = SQGames.getMasteryMap();
    const cnt = all.filter(c => m[c.w]).length;
    badge.textContent = `✅ Đã thuộc: ${cnt}/${all.length}`;
  }

  function initFlashcards() {
    const all = SUBJECT.flashcards || [];
    const units = [...new Set(all.map(c => c.u))];
    const sel = document.getElementById('fcFilter');
    sel.innerHTML = `<option value="ALL">Tất cả (${all.length} từ)</option><option value="NEED_REVIEW">🔁 Chưa thuộc (Cần ôn)</option>` + units.map(u => `<option value="${u}">${u}</option>`).join('');
    fcList = [...all];
    fcIdx = 0;
    document.getElementById('matchGameArea').style.display = 'none';
    document.getElementById('fcMainArea').style.display = 'block';
    updateMasteryBadge();
    renderFlashcard();
    if (window.SQGames && typeof SQGames.initArcade === 'function') {
      SQGames.initArcade(SUBJECT);
    }
  }

  function renderFlashcard() {
    if (!fcList.length) return;
    const c = fcList[fcIdx];
    document.getElementById('fcCard').classList.remove('flipped');
    document.getElementById('fcIndex').textContent = fcIdx + 1;
    document.getElementById('fcTotal').textContent = fcList.length;
    document.getElementById('fcUnit').textContent = c.u;
    const photoEl = document.getElementById('fcPhoto');
    const emojiEl = document.getElementById('fcEmoji');
    if (photoEl && window.SQGames) {
      photoEl.style.display = 'block';
      if (emojiEl) emojiEl.style.display = 'none';
      photoEl.src = SQGames.getVocabPhotoUrl(c.w, SUBJECT.id);
      photoEl.alt = c.w;
    } else if (emojiEl) {
      emojiEl.style.display = 'block';
      emojiEl.textContent = c.e || '✨';
    }
    document.getElementById('fcWord').textContent = c.w;
    document.getElementById('fcIpa').textContent = c.ipa || '';
    document.getElementById('fcSio').textContent = c.sio ? ('Sound it out: ' + c.sio) : '';
    document.getElementById('fcMeaning').textContent = c.m;
    document.getElementById('fcDef').textContent = c.d || '';
    document.getElementById('fcExample').textContent = c.ex ? ('"' + c.ex + '"') : '';
    const mBtn = document.getElementById('fcMasterBtn');
    if (mBtn && window.SQGames) {
      const done = !!SQGames.getMasteryMap()[c.w];
      mBtn.textContent = done ? '✅ Đã thuộc (Bấm bỏ)' : '⬜ Đánh dấu Đã thuộc';
      mBtn.className = done ? 'btn btn-teal btn-sm' : 'btn btn-amber btn-sm';
    }
  }

  function startMatchGame() {
    const pool = [...fcList].sort(() => Math.random() - 0.5).slice(0, Math.min(6, fcList.length));
    const tiles = [];
    pool.forEach((c, i) => {
      tiles.push({ id: i, txt: (c.e || '') + ' ' + c.w, type: 'en' });
      tiles.push({ id: i, txt: c.m, type: 'vi' });
    });
    tiles.sort(() => Math.random() - 0.5);
    matchSel = null; matchDone = 0;
    document.getElementById('matchMsg').textContent = '';
    const grid = document.getElementById('matchGrid');
    grid.innerHTML = tiles.map(t => `<div class="m-tile" data-id="${t.id}" data-type="${t.type}">${t.txt}</div>`).join('');
    grid.querySelectorAll('.m-tile').forEach(el => {
      el.addEventListener('click', () => {
        if (el.classList.contains('done')) return;
        if (!matchSel) { matchSel = el; el.classList.add('sel'); }
        else if (matchSel === el) { el.classList.remove('sel'); matchSel = null; }
        else {
          if (matchSel.dataset.id === el.dataset.id && matchSel.dataset.type !== el.dataset.type) {
            matchSel.classList.remove('sel');
            matchSel.classList.add('done'); el.classList.add('done');
            matchDone++;
            if (matchDone === pool.length) document.getElementById('matchMsg').textContent = `🎉 Xuất sắc! Con đã ghép đúng cả ${pool.length} cặp từ!`;
          } else {
            matchSel.classList.remove('sel');
          }
          matchSel = null;
        }
      });
    });
  }

  // ==================== DICTIONARY ====================
  async function lookupWord(wordInput) {
    const w = (wordInput || document.getElementById('dictSearchInput').value).trim().toLowerCase();
    if (!w) return;
    document.getElementById('dictSearchInput').value = w;
    const out = document.getElementById('dictResult');
    const key = localStorage.getItem('sq_mw_key') || document.getElementById('mwKeyInput').value.trim();
    const dictType = document.getElementById('mwTypeSelect').value || 'collegiate';

    if (key) {
      out.innerHTML = '⏳ Đang gọi API Merriam-Webster...';
      try {
        const res = await fetch(`https://www.dictionaryapi.com/api/v3/references/${dictType}/json/${encodeURIComponent(w)}?key=${encodeURIComponent(key)}`);
        const data = await res.json();
        if (Array.isArray(data) && data.length && typeof data[0] === 'object') {
          const entry = data[0];
          const prs = entry.hwi?.prs?.[0];
          const mwIpa = prs?.mw ? `/${prs.mw}/` : '';
          const sound = prs?.sound?.audio;
          let audioBtn = '';
          if (sound) {
            let sub = sound[0];
            if (sound.startsWith('bix')) sub = 'bix';
            else if (sound.startsWith('gg')) sub = 'gg';
            else if (/^[0-9_]/.test(sound)) sub = 'number';
            const mp3 = `https://media.merriam-webster.com/audio/prons/en/us/mp3/${sub}/${sound}.mp3`;
            audioBtn = `<button class="btn btn-teal btn-sm" onclick="new Audio('${mp3}').play()">🔊 Phát âm gốc Merriam-Webster</button>`;
          }
          const defs = (entry.shortdef || []).map(d => `<li>${d}</li>`).join('');
          out.innerHTML = `<div class="rule-card">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <b style="font-size:1.3rem;color:#1e1b4b;">${entry.meta?.id || w}</b>
              <span class="badge b-purple">${entry.fl || ''}</span>
              <span class="ipa">${mwIpa}</span>
              ${audioBtn}
            </div>
            <ul>${defs}</ul>
          </div>`;
          return;
        }
      } catch (e) {}
    }

    const local = (SUBJECT.flashcards || []).find(c => c.w.toLowerCase() === w);
    if (local) {
      out.innerHTML = `<div class="rule-card">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <b style="font-size:1.3rem;color:#1e1b4b;">${local.e || ''} ${local.w}</b>
          <span class="ipa">${local.ipa || ''}</span>
          <span class="sio">${local.sio ? '(' + local.sio + ')' : ''}</span>
          <button class="btn btn-primary btn-sm" onclick="SQAudio.speakWord('${local.w}')">🔊 Nghe phát âm</button>
        </div>
        <p><b>Nghĩa tiếng Việt:</b> ${local.m}</p>
        <p><b>Định nghĩa Anh–Anh:</b> ${local.d || ''}</p>
        <p><b>Ví dụ:</b> <i>${local.ex || ''}</i></p>
        <div style="font-size:0.8rem;color:#64748b;">(Kho từ điển Offline của môn hiện tại. Dán Merriam-Webster API Key để tra mọi từ!)</div>
      </div>`;
    } else {
      out.innerHTML = `<div class="fb-note show fb-err">Chưa có từ "<b>${w}</b>" trong kho offline của môn này. Hãy dán <b>Merriam-Webster API Key</b> để tra trực tiếp!</div>`;
    }
  }

  // ==================== BOOTSTRAP ====================
  function init() {
    if (window.SQ_USE_LOCAL_AUDIO) SQAudio.setUseLocalAudio(true);

    // Populate Subject Switcher
    const sw = document.getElementById('subjectSwitcher');
    const list = (window.SQ_REGISTRY || Object.keys(window.SQ_SUBJECTS || {})).filter(id => window.SQ_SUBJECTS[id]);
    sw.innerHTML = list.map(id => `<option value="${id}">${window.SQ_SUBJECTS[id].name}</option>`).join('');
    sw.addEventListener('change', (e) => loadSubject(e.target.value));

    // Font size
    document.querySelectorAll('.btn-font[data-fsize]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.btn-font[data-fsize]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.documentElement.style.setProperty('--base-font', btn.dataset.fsize + 'px');
        localStorage.setItem('sq_fsize', btn.dataset.fsize);
      });
    });
    const savedF = localStorage.getItem('sq_fsize');
    if (savedF) {
      document.documentElement.style.setProperty('--base-font', savedF + 'px');
      document.querySelectorAll('.btn-font[data-fsize]').forEach(b => b.classList.toggle('active', b.dataset.fsize === savedF));
    }

    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => goTab(btn.dataset.tab));
    });

    // Focus/All mode
    document.getElementById('modeFocusBtn').addEventListener('click', () => setWorksheetMode(true));
    document.getElementById('modeAllBtn').addEventListener('click', () => setWorksheetMode(false));

    // Grade All / Reset / Report
    document.getElementById('gradeAllBtn').addEventListener('click', () => { if (gradeAll()) alert('Đã chấm xong các Exercise đã làm full! Xem chi tiết ở Tab Báo Cáo.'); });
    document.getElementById('resetAnsBtn').addEventListener('click', resetSubjectAnswers);
    document.getElementById('gotoReportBtn').addEventListener('click', () => goTab('tab-report'));

    // Back to question
    document.getElementById('backToQBtn').addEventListener('click', () => {
      document.getElementById('backToQBtn').style.display = 'none';
      if (LAST_RETURN_Q_ID) goToQuestion(LAST_RETURN_Q_ID, LAST_RETURN_SEC);
    });

    // Flashcards
    document.getElementById('fcCard').addEventListener('click', () => document.getElementById('fcCard').classList.toggle('flipped'));
    document.getElementById('fcPrevBtn').addEventListener('click', () => { fcIdx = (fcIdx - 1 + fcList.length) % fcList.length; renderFlashcard(); });
    document.getElementById('fcNextBtn').addEventListener('click', () => { fcIdx = (fcIdx + 1) % fcList.length; renderFlashcard(); });
    document.getElementById('fcSpeakBtn').addEventListener('click', () => SQAudio.speakWord(fcList[fcIdx].w, 1.0, SUBJECT.lang));
    document.getElementById('fcSlowBtn').addEventListener('click', () => SQAudio.speakWord(fcList[fcIdx].w, 0.72, SUBJECT.lang));
    document.getElementById('fcLookupBtn').addEventListener('click', () => { goTab('tab-dict'); lookupWord(fcList[fcIdx].w); });
    document.getElementById('fcMasterBtn')?.addEventListener('click', () => {
      if (!fcList.length || !window.SQGames) return;
      const w = fcList[fcIdx].w;
      const next = !SQGames.getMasteryMap()[w];
      SQGames.setMastery(w, next);
      if (next) SQGames.sfxOk();
      updateMasteryBadge();
      renderFlashcard();
    });
    document.getElementById('fcFilter').addEventListener('change', (e) => {
      const all = SUBJECT.flashcards || [];
      const v = e.target.value;
      if (v === 'ALL' || v === 'all') fcList = [...all];
      else if (v === 'NEED_REVIEW' && window.SQGames) {
        const m = SQGames.getMasteryMap();
        const rem = all.filter(c => !m[c.w]);
        fcList = rem.length ? rem : [...all];
      } else fcList = all.filter(c => c.u === v);
      fcIdx = 0; renderFlashcard();
    });
    document.getElementById('toggleMatchGameBtn')?.addEventListener('click', () => {
      const m = document.getElementById('matchGameArea');
      const show = m.style.display === 'none';
      m.style.display = show ? 'block' : 'none';
      document.getElementById('fcMainArea').style.display = show ? 'none' : 'block';
      if (show) startMatchGame();
    });
    document.getElementById('newMatchBtn').addEventListener('click', startMatchGame);

    // Dictionary & Unified Header API Keys Modal
    const updateKeysBadge = () => {
      const btn = document.getElementById('openKeysModalBtn');
      if (!btn) return;
      const hasMw = Boolean(SQAudio.getMwConfig().key);
      const hasGem = Boolean(SQAudio.getGeminiConfig().key);
      btn.classList.toggle('connected', hasMw || hasGem);
      if (hasMw && hasGem) btn.textContent = '🔑 Keys: MW + Gemini ✅';
      else if (hasMw) btn.textContent = '🔑 Keys: MW ✅';
      else if (hasGem) btn.textContent = '🔑 Keys: Gemini ✅';
      else btn.textContent = '🔑 API Keys';
    };

    const collectSubjectWords = () => {
      const words = new Set();
      (SUBJECT?.flashcards || []).forEach(c => words.add(c.w));
      (SUBJECT?.audioTasks?.keywords || []).forEach(w => words.add(w));
      [...(SUBJECT?.knowledgeHtml || '').matchAll(/speakWord\('([^']+)'\)/g)].forEach(m => words.add(m[1]));
      (SUBJECT?.writing || []).forEach(w => (w.ideas || []).forEach(id => (id.parts || []).forEach(p => (p.vocab || []).forEach(v => words.add(v.w)))));
      return [...words];
    };

    const applyMwKeyAndReloadVoices = async (key, preferredType) => {
      const hdrStatus = document.getElementById('hdrMwStatus');
      const tabStatus = document.getElementById('tabMwStatus');
      const setStatus = (msg) => {
        if (hdrStatus) hdrStatus.textContent = msg;
        if (tabStatus) tabStatus.textContent = msg;
      };
      const hdrBtn = document.getElementById('openKeysModalBtn');

      if (!key) {
        SQAudio.setMwConfig({ key: '', type: preferredType || 'sd3' });
        updateKeysBadge();
        setStatus('Đã xóa Merriam-Webster Key.');
        showToast('Đã xóa Key từ điển.');
        return;
      }

      setStatus('🔍 Đang kiểm tra Key Merriam-Webster (tự nhận diện sd3 / collegiate)...');
      const workingType = await SQAudio.detectWorkingMwType(key, preferredType || 'sd3');
      if (!workingType) {
        setStatus('❌ Key Merriam-Webster không hợp lệ hoặc không kết nối được API (kiểm tra lại Key & mạng).');
        showToast('❌ Key Merriam-Webster không hợp lệ!');
        return;
      }

      SQAudio.setMwConfig({ key, type: workingType });
      const tabInp = document.getElementById('mwKeyInput');
      const tabSel = document.getElementById('mwTypeSelect');
      const hdrInp = document.getElementById('hdrMwKey');
      const hdrSel = document.getElementById('hdrMwType');
      if (tabInp) tabInp.value = key;
      if (tabSel) tabSel.value = workingType;
      if (hdrInp) hdrInp.value = key;
      if (hdrSel) hdrSel.value = workingType;
      updateKeysBadge();

      const words = collectSubjectWords();
      setStatus(`⏳ Đã nhận diện từ điển ${workingType.toUpperCase()}! Đang nạp giọng cho ${words.length} từ mới...`);
      const res = await SQAudio.preloadDictionaryVoices(words, (done, tot, ok) => {
        setStatus(`⏳ Đang tải giọng Merriam-Webster (${workingType}): ${done}/${tot} từ (khớp ${ok} audio)...`);
        if (hdrBtn) hdrBtn.textContent = `⏳ MW ${done}/${tot}...`;
      });

      // Mark all word buttons in DOM as Merriam-Webster ready
      document.querySelectorAll('.ph-chip, .wm-speak-btn, .word-chip').forEach(b => {
        b.setAttribute('data-mw-ready', '1');
        b.title = `Phát âm chuẩn Merriam-Webster (${workingType})`;
      });
      updateKeysBadge();
      if (hdrBtn && res.loaded > 0) hdrBtn.textContent = `🔑 MW (${workingType}): ${res.loaded}/${res.total} ✅`;

      const msg = `✅ Đã nạp thành công ${res.loaded}/${res.total} giọng phát âm chuẩn từ điển Merriam-Webster (${workingType.toUpperCase()})! Bấm 🔊 ở bất kỳ từ nào để nghe ngay.`;
      setStatus(msg);
      showToast(`📖 Đã nạp ${res.loaded}/${res.total} giọng Merriam-Webster (${workingType})!`);
    };

    const mk = SQAudio.getMwConfig();
    if (mk.key) document.getElementById('mwKeyInput').value = mk.key;
    if (mk.type) document.getElementById('mwTypeSelect').value = mk.type;
    document.getElementById('saveMwKeyBtn').addEventListener('click', () => {
      const key = document.getElementById('mwKeyInput').value.trim();
      const type = document.getElementById('mwTypeSelect').value || 'sd3';
      applyMwKeyAndReloadVoices(key, type);
    });
    document.getElementById('dictSearchBtn').addEventListener('click', () => lookupWord());
    document.getElementById('dictSearchInput').addEventListener('keydown', e => { if (e.key === 'Enter') lookupWord(); });

    const keysModal = document.getElementById('keysModal');
    if (keysModal) {
      const hdrMwKey = document.getElementById('hdrMwKey');
      const hdrMwType = document.getElementById('hdrMwType');
      const hdrGemKey = document.getElementById('hdrGeminiKey');
      const hdrGemVoice = document.getElementById('hdrGeminiVoice');
      const syncKeysModal = () => {
        const mCfg = SQAudio.getMwConfig();
        const gCfg = SQAudio.getGeminiConfig();
        hdrMwKey.value = mCfg.key;
        hdrMwType.value = mCfg.type;
        hdrGemKey.value = gCfg.key;
        hdrGemVoice.value = gCfg.voice;
      };
      document.getElementById('openKeysModalBtn').addEventListener('click', () => { syncKeysModal(); keysModal.classList.add('show'); });
      document.getElementById('closeKeysModalBtn').addEventListener('click', () => keysModal.classList.remove('show'));
      document.getElementById('hdrSaveMwBtn').addEventListener('click', () => {
        applyMwKeyAndReloadVoices(hdrMwKey.value.trim(), hdrMwType.value);
      });
      document.getElementById('hdrSaveGeminiBtn').addEventListener('click', () => {
        const k = hdrGemKey.value.trim();
        const v = hdrGemVoice.value;
        SQAudio.setGeminiConfig({ key: k, voice: v });
        document.querySelectorAll('[id^="gp-key-"]').forEach(el => el.value = k);
        document.querySelectorAll('[id^="gp-voice-"]').forEach(el => el.value = v);
        const ghk = document.getElementById('ghGeminiKey');
        if (ghk) ghk.value = k;
        updateKeysBadge();
        document.getElementById('hdrGeminiStatus').textContent = k ? `✅ Đã lưu Gemini API Key (Giọng: ${v})!` : 'Đã xóa Gemini API Key.';
        showToast('🎙️ Đã lưu Gemini API Key!');
      });
    }
    updateKeysBadge();

    // Timer
    const updT = () => {
      const m = String(Math.floor(timerSecs / 60)).padStart(2, '0');
      const s = String(timerSecs % 60).padStart(2, '0');
      document.getElementById('timerDisplay').textContent = `${m}:${s}`;
    };
    document.getElementById('timerStartBtn').addEventListener('click', (e) => {
      if (timerInt) { clearInterval(timerInt); timerInt = null; e.target.textContent = '▶ Tiếp tục'; }
      else {
        e.target.textContent = '⏸ Tạm dừng';
        timerInt = setInterval(() => { if (timerSecs > 0) { timerSecs--; updT(); } else { clearInterval(timerInt); timerInt = null; alert('⏰ Hết phiên học! Đứng dậy uống nước & nghỉ vận động 5 phút nhé!'); } }, 1000);
      }
    });
    document.getElementById('timerBreakBtn')?.addEventListener('click', () => {
      clearInterval(timerInt); timerInt = null; timerSecs = 300; updT();
      document.getElementById('timerStartBtn').textContent = '▶ Bắt đầu nghỉ 5p';
    });
    document.getElementById('timerResetBtn').addEventListener('click', () => {
      clearInterval(timerInt); timerInt = null; timerSecs = 1200; updT();
      document.getElementById('timerStartBtn').textContent = '▶ Bắt đầu 20p';
    });

    // GitHub Audio Modal
    const modal = document.getElementById('githubModal');
    const gk = localStorage.getItem('sq_gemini_key') || '';
    if (gk) document.getElementById('ghGeminiKey').value = gk;
    document.getElementById('openGithubModalBtn').addEventListener('click', () => modal.classList.add('show'));
    document.getElementById('closeGithubModalBtn').addEventListener('click', () => modal.classList.remove('show'));
    document.getElementById('startGithubExportBtn').addEventListener('click', () => SQExporter.exportAudioPack(SUBJECT));

    // Load initial subject (URL ?subject=... or saved or first)
    const params = new URLSearchParams(window.location.search);
    const urlSub = params.get('subject');
    const savedSub = localStorage.getItem('sq_active_subject');
    const initial = (urlSub && window.SQ_SUBJECTS[urlSub]) ? urlSub : (savedSub && window.SQ_SUBJECTS[savedSub] ? savedSub : list[0]);
    loadSubject(initial);
  }

  function filterWordMindmap(rootKey, btnEl) {
    const wrap = btnEl?.closest('.wm-studio');
    if (!wrap) return;
    wrap.querySelectorAll('.wm-tab').forEach(b => b.classList.toggle('active', b === btnEl));
    wrap.querySelectorAll('.wm-tree').forEach(tree => {
      const show = rootKey === 'all' || tree.dataset.root === rootKey;
      tree.style.display = show ? 'block' : 'none';
    });
  }

  return { init, loadSubject, goTab, focusSection, focusKnowledge, focusVocabUnit, gradeExercise, gradeSection, gradeAll, resetExercise, resetSection, jumpToKnowledge, goToQuestion, insertText, countWords, filterWordMindmap, selectWritingIdea };
})();

document.addEventListener('DOMContentLoaded', () => SQEngine.init());
