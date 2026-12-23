/**
 * Study Quest Studio — Gamification, Real Photos Lightbox, 5-Mode Word Arcade & Funny Mini-Games
 * Modules:
 *   - Web Audio API SFX (0 KB) + Confetti celebration
 *   - Real Photo resolver (Offline Base64 / CDN / Local) + Lightbox zoom
 *   - Tab 4 Word Game Arcade: 3D Flashcards (Mastery), Missing Word Detective, Word Scramble, Listen & Spell Bee, Speed Match Blitz 60s
 *   - Tab 2 Funny Mini-Games: Gentle Cindy & Vowel Sorter (Phonics) + Sentence Ninja (Grammar)
 */
window.SQGames = (() => {
  let audioCtx = null;
  let sfxEnabled = true;
  let SUBJECT = null;
  let currentMode = 'cards';
  let currentFilter = 'ALL';
  let blitzTimer = null;

  try {
    const saved = localStorage.getItem('sq_sfx_on');
    if (saved === '0') sfxEnabled = false;
  } catch (e) {}

  function getCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, dur, type = 'sine', gainVal = 0.14) {
    if (!sfxEnabled) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(gainVal, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function sfxOk() {
    playTone(523.25, 0, 0.11, 'triangle', 0.14);     // C5
    playTone(659.25, 0.08, 0.12, 'triangle', 0.14);  // E5
    playTone(783.99, 0.16, 0.18, 'sine', 0.15);      // G5
  }

  function sfxErr() {
    if (!sfxEnabled) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(135, now + 0.22);
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  function sfxWin() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, i * 0.09, 0.22, 'triangle', 0.15));
  }

  function toggleSfx(btnEl) {
    sfxEnabled = !sfxEnabled;
    try { localStorage.setItem('sq_sfx_on', sfxEnabled ? '1' : '0'); } catch (e) {}
    if (btnEl) btnEl.textContent = sfxEnabled ? '🔔 SFX' : '🔕 SFX';
    if (sfxEnabled) sfxOk();
  }

  function confetti(count = 36) {
    const colors = ['#4f46e5', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#f43f5e', '#a855f7'];
    const wrap = document.createElement('div');
    wrap.className = 'sq-confetti-wrap';
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'sq-confetti-p';
      p.style.left = (Math.random() * 100) + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 0.35) + 's';
      p.style.animationDuration = (1.1 + Math.random() * 0.7) + 's';
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 2100);
  }

  // ==================== REAL PHOTO RESOLVER & LIGHTBOX ====================
  function slug(w) {
    return (w || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  }

  function getVocabPhotoUrl(word, sid = 'la-4ge') {
    const rel = `./assets/${sid}/vocab/${slug(word)}.jpg`;
    if (window.SQ_INLINE_ASSETS && window.SQ_INLINE_ASSETS[rel]) {
      return window.SQ_INLINE_ASSETS[rel];
    }
    const cdnBase = (window.SQ_ASSET_CDN_BASE || '').replace(/\/+$/, '');
    if (cdnBase) {
      return `${cdnBase}/vocab/${slug(word)}.jpg`;
    }
    return rel;
  }

  function openLightbox(src, word, sub) {
    let lb = document.getElementById('sqLightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'sqLightbox';
      lb.className = 'sq-lightbox';
      lb.innerHTML = `<div class="sq-lb-card"><button class="sq-lb-close" onclick="SQGames.closeLightbox()">✕</button><img id="sqLbImg" src="" alt="" /><div id="sqLbCap" class="sq-lb-cap"></div></div>`;
      lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
      document.body.appendChild(lb);
    }
    document.getElementById('sqLbImg').src = src;
    document.getElementById('sqLbCap').innerHTML = `<b>${word}</b>${sub ? ` <span style="opacity:.82;">— ${sub}</span>` : ''}`;
    lb.classList.add('show');
  }

  function closeLightbox() {
    document.getElementById('sqLightbox')?.classList.remove('show');
  }

  // Hydrate any <img data-vocab-img="word"> inside Knowledge / Vocab tabs
  function hydrateVocabPhotos(sid = 'la-4ge') {
    document.querySelectorAll('img[data-vocab-img]').forEach(img => {
      const w = img.dataset.vocabImg;
      const url = getVocabPhotoUrl(w, sid);
      if (img.getAttribute('src') !== url) img.src = url;
    });
  }

  // ==================== MASTERY STORAGE ====================
  function getMasteryMap() {
    if (!SUBJECT) return {};
    try { return JSON.parse(localStorage.getItem(`sq_fc_master_${SUBJECT.id}`) || '{}'); } catch { return {}; }
  }
  function setMastery(word, val) {
    if (!SUBJECT) return;
    const m = getMasteryMap();
    if (val) m[word] = true; else delete m[word];
    try { localStorage.setItem(`sq_fc_master_${SUBJECT.id}`, JSON.stringify(m)); } catch (e) {}
  }

  function getFilteredWords() {
    const all = SUBJECT?.flashcards || [];
    if (currentFilter === 'ALL') return all;
    if (currentFilter === 'NEED_REVIEW') {
      const m = getMasteryMap();
      const rem = all.filter(c => !m[c.w]);
      return rem.length ? rem : all;
    }
    return all.filter(c => c.u === currentFilter);
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escHtml(s) {
    return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ==================== TAB 4: 5-MODE WORD GAME ARCADE ====================
  function initArcade(subject) {
    SUBJECT = subject;
    const mount = document.getElementById('arcadeModeBar');
    if (!mount) return;

    const filterSel = document.getElementById('fcFilter');
    if (filterSel) {
      currentFilter = filterSel.value || 'ALL';
      filterSel.addEventListener('change', () => {
        currentFilter = filterSel.value || 'ALL';
        if (currentMode !== 'cards') renderArcadeMode(currentMode);
      });
    }

    mount.innerHTML = `
      <button class="arcade-tab active" data-mode="cards" onclick="SQGames.switchMode('cards', this)">🃏 1. Lật Thẻ 3D</button>
      <button class="arcade-tab" data-mode="fill" onclick="SQGames.switchMode('fill', this)">✍️ 2. Điền Từ (Detective)</button>
      <button class="arcade-tab" data-mode="scramble" onclick="SQGames.switchMode('scramble', this)">🔤 3. Xếp Chữ (Scramble)</button>
      <button class="arcade-tab" data-mode="bee" onclick="SQGames.switchMode('bee', this)">🎧 4. Nghe &amp; Gõ (Spell Bee)</button>
      <button class="arcade-tab" data-mode="blitz" onclick="SQGames.switchMode('blitz', this)">⚡ 5. Đua Ghép 60s</button>
    `;
    switchMode('cards', mount.querySelector('.arcade-tab'));
  }

  function switchMode(mode, btnEl) {
    if (blitzTimer) { clearInterval(blitzTimer); blitzTimer = null; }
    currentMode = mode;
    document.querySelectorAll('#arcadeModeBar .arcade-tab').forEach(b => b.classList.toggle('active', b === btnEl || b.dataset.mode === mode));
    const fcMain = document.getElementById('fcMainArea');
    const arcadeHost = document.getElementById('arcadeHost');
    const legacyMatch = document.getElementById('matchGameArea');
    if (legacyMatch) legacyMatch.style.display = 'none';

    if (mode === 'cards') {
      if (fcMain) fcMain.style.display = 'block';
      if (arcadeHost) arcadeHost.style.display = 'none';
    } else {
      if (fcMain) fcMain.style.display = 'none';
      if (arcadeHost) arcadeHost.style.display = 'block';
      renderArcadeMode(mode);
    }
  }

  function renderArcadeMode(mode) {
    if (mode === 'fill') startDetectiveGame();
    else if (mode === 'scramble') startScrambleGame();
    else if (mode === 'bee') startSpellBeeGame();
    else if (mode === 'blitz') startBlitzGame();
  }

  // ---------- MODE 2: MISSING WORD DETECTIVE (GAME ĐIỀN TỪ) ----------
  let detQueue = [], detIdx = 0, detScore = 0, detStreak = 0, detHintLv = 0;

  function startDetectiveGame() {
    detQueue = shuffle(getFilteredWords());
    detIdx = 0; detScore = 0; detStreak = 0; detHintLv = 0;
    renderDetectiveTurn();
  }

  function blankWordInSentence(sent, word) {
    const re = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
    const blank = `<span class="game-blank">${'_ '.repeat(Math.min(word.length, 12)).trim()}</span>`;
    if (re.test(sent || '')) return (sent || '').replace(re, blank);
    return `${sent || ''} (${blank})`;
  }

  function renderDetectiveTurn() {
    const host = document.getElementById('arcadeHost');
    if (!detQueue.length) { host.innerHTML = '<p>Chưa có từ vựng trong nhóm này.</p>'; return; }
    if (detIdx >= detQueue.length) {
      sfxWin(); confetti(48);
      host.innerHTML = `<div class="game-finish-card">
        <div style="font-size:2.6rem;">🕵️‍♂️🏆</div>
        <h3>Hoàn Thành Thử Thách Thám Tử Điền Từ!</h3>
        <p>Điểm của con: <b>${detScore}</b> / ${detQueue.length * 10} XP</p>
        <button class="btn btn-primary" onclick="SQGames.switchMode('fill')">🔄 Chơi lại lượt mới</button>
      </div>`;
      return;
    }
    const c = detQueue[detIdx];
    const photo = getVocabPhotoUrl(c.w, SUBJECT.id);
    const sentenceHtml = blankWordInSentence(c.ex, c.w);
    detHintLv = 0;

    host.innerHTML = `
      <div class="game-hud">
        <span class="badge b-blue">Câu ${detIdx + 1} / ${detQueue.length}</span>
        <span class="badge b-green">⭐ Điểm: ${detScore}</span>
        <span class="badge b-amber">🔥 Combo: x${detStreak}</span>
        <button class="btn btn-outline btn-sm" onclick="SQGames.switchMode('fill')">🔀 Đổi bộ câu</button>
      </div>
      <div class="game-stage">
        <div class="game-photo-box">
          <img src="${photo}" alt="${escHtml(c.w)}" onclick="SQGames.openLightbox(this.src,'Gợi ý hình ảnh','Đoán từ tiếng Anh tương ứng!')" onerror="this.style.display='none'" />
          <div class="game-photo-cap">${c.u} • ${c.w.length} chữ cái</div>
        </div>
        <div class="game-work">
          <div class="game-clue-sent">📖 ${sentenceHtml}</div>
          <div class="game-clue-def">💡 <b>Định nghĩa:</b> ${escHtml(c.d)}</div>
          <div id="detHintBox" class="game-hint-box"></div>
          <div class="game-inp-row">
            <input type="text" id="detInput" class="inp-text" placeholder="Gõ từ còn thiếu (${c.w.length} chữ)..." autocomplete="off" />
            <button class="btn btn-primary" id="detCheckBtn">✅ Kiểm tra</button>
            <button class="btn btn-outline btn-sm" onclick="SQAudio.speakWord(${JSON.stringify(c.w).replace(/"/g, '&quot;')}, 0.95, 'en-US', {hideWord:true})">🔊 Nghe từ</button>
            <button class="btn btn-amber btn-sm" id="detHintBtn">💡 Gợi ý (1/3)</button>
          </div>
          <div id="detTileArea" class="game-tile-row" style="display:none;"></div>
          <div id="detFb" class="game-fb"></div>
        </div>
      </div>
    `;

    const inp = document.getElementById('detInput');
    const checkFn = () => {
      const val = inp.value.trim().toLowerCase();
      const fb = document.getElementById('detFb');
      if (!val) { inp.focus(); return; }
      if (val === c.w.toLowerCase()) {
        sfxOk();
        detStreak++;
        const pts = detHintLv === 0 ? 10 : (detHintLv === 1 ? 8 : 5);
        detScore += pts;
        if (detStreak > 0 && detStreak % 5 === 0) confetti(30);
        fb.className = 'game-fb ok';
        fb.innerHTML = `🎉 <b>Chính xác! +${pts} XP</b> — <b>${c.w}</b> (${c.ipa}) = <i>${c.m}</i> <button class="btn btn-primary btn-sm" style="margin-left:10px;" onclick="SQGames.nextDetective()">Câu tiếp theo ➡</button>`;
        SQAudio.speakWord(c.w);
      } else {
        sfxErr();
        detStreak = 0;
        fb.className = 'game-fb err';
        fb.innerHTML = `😅 Chưa đúng rồi! Thử bấm <b>💡 Gợi ý</b> hoặc nghe loa nhé! <button class="btn btn-outline btn-sm" style="margin-left:8px;" onclick="SQGames.revealDetective()">👀 Xem đáp án</button>`;
      }
    };
    document.getElementById('detCheckBtn').addEventListener('click', checkFn);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkFn(); });
    inp.focus();

    document.getElementById('detHintBtn').addEventListener('click', () => {
      detHintLv = Math.min(3, detHintLv + 1);
      const hb = document.getElementById('detHintBox');
      const btn = document.getElementById('detHintBtn');
      const w = c.w;
      const masked = w.length <= 2 ? w[0] + '_' : w[0] + ' ' + '_ '.repeat(w.length - 2) + w[w.length - 1];
      if (detHintLv === 1) {
        hb.innerHTML = `🔎 <b>Gợi ý 1:</b> Chữ đầu &amp; cuối: <code style="font-size:1rem;letter-spacing:2px;">${masked.toUpperCase()}</code> (${w.length} chữ cái)`;
        btn.textContent = '💡 Gợi ý (2/3)';
      } else if (detHintLv === 2) {
        hb.innerHTML = `🔎 <b>Gợi ý 2:</b> <code>${masked.toUpperCase()}</code> • Nghĩa Việt: <b>${c.m}</b> • Đọc: <span class="sio">${c.sio}</span>`;
        btn.textContent = '💡 Gợi ý (3/3: Ghép chữ)';
      } else {
        hb.innerHTML = `🔎 <b>Gợi ý 3:</b> Bấm lần lượt các chữ cái bên dưới để ghép từ! (Nghĩa: <b>${c.m}</b>)`;
        btn.disabled = true;
        const ta = document.getElementById('detTileArea');
        ta.style.display = 'flex';
        inp.value = '';
        ta.innerHTML = shuffle(w.split('')).map(ch =>
          `<button class="letter-tile" onclick="const i=document.getElementById('detInput');i.value+=this.textContent;this.disabled=true;">${ch}</button>`
        ).join('') + `<button class="btn btn-outline btn-sm" onclick="document.getElementById('detInput').value='';document.querySelectorAll('#detTileArea .letter-tile').forEach(b=>b.disabled=false);">↩ Xếp lại</button>`;
      }
    });
  }

  function nextDetective() { detIdx++; renderDetectiveTurn(); }
  function revealDetective() {
    const c = detQueue[detIdx];
    const fb = document.getElementById('detFb');
    fb.className = 'game-fb err';
    fb.innerHTML = `📌 Đáp án là: <b>${c.w}</b> (${c.ipa} • ${c.m}) <button class="btn btn-primary btn-sm" style="margin-left:10px;" onclick="SQGames.nextDetective()">Câu tiếp theo ➡</button>`;
    SQAudio.speakWord(c.w);
  }

  // ---------- MODE 3: WORD SCRAMBLE SPRINT ----------
  let scrQueue = [], scrIdx = 0, scrScore = 0, scrStreak = 0, scrPicked = [];

  function startScrambleGame() {
    scrQueue = shuffle(getFilteredWords());
    scrIdx = 0; scrScore = 0; scrStreak = 0;
    renderScrambleTurn();
  }

  function renderScrambleTurn() {
    const host = document.getElementById('arcadeHost');
    if (scrIdx >= scrQueue.length) {
      sfxWin(); confetti(48);
      host.innerHTML = `<div class="game-finish-card"><div style="font-size:2.6rem;">🔤🏆</div><h3>Xuất Sắc! Con Đã Xếp Xong Toàn Bộ Từ!</h3><p>Tổng điểm: <b>${scrScore} XP</b></p><button class="btn btn-primary" onclick="SQGames.switchMode('scramble')">🔄 Chơi lại</button></div>`;
      return;
    }
    const c = scrQueue[scrIdx];
    scrPicked = [];
    let letters = shuffle(c.w.split(''));
    if (letters.join('') === c.w && c.w.length > 1) letters = letters.reverse();
    const photo = getVocabPhotoUrl(c.w, SUBJECT.id);

    host.innerHTML = `
      <div class="game-hud">
        <span class="badge b-blue">Từ ${scrIdx + 1} / ${scrQueue.length}</span>
        <span class="badge b-green">⭐ Điểm: ${scrScore}</span>
        <span class="badge b-amber">🔥 Combo: x${scrStreak}</span>
      </div>
      <div class="game-stage">
        <div class="game-photo-box">
          <img src="${photo}" alt="${escHtml(c.w)}" onclick="SQGames.openLightbox(this.src,'Gợi ý hình ảnh','${escHtml(c.m)}')" onerror="this.style.display='none'" />
          <div class="game-photo-cap">🔍 Bấm ảnh để phóng to • ${c.m}</div>
        </div>
        <div class="game-work">
          <div class="game-clue-def">🇬🇧 <b>Meaning:</b> ${escHtml(c.d)}</div>
          <div class="scr-slots" id="scrSlots">${c.w.split('').map(() => `<span class="scr-slot"></span>`).join('')}</div>
          <div class="game-tile-row" id="scrBank">
            ${letters.map((ch, i) => `<button class="letter-tile" data-i="${i}" data-ch="${escHtml(ch)}" onclick="SQGames.pickScrambleTile(this)">${escHtml(ch)}</button>`).join('')}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button class="btn btn-outline btn-sm" onclick="SQGames.undoScramble()">⌫ Xóa 1 chữ</button>
            <button class="btn btn-outline btn-sm" onclick="SQAudio.speakWord(${JSON.stringify(c.w).replace(/"/g, '&quot;')}, 0.95, 'en-US', {hideWord:true})">🔊 Nghe gợi ý</button>
            <button class="btn btn-outline btn-sm" onclick="SQGames.skipScramble()">⏭ Bỏ qua</button>
          </div>
          <div id="scrFb" class="game-fb"></div>
        </div>
      </div>
    `;
  }

  function pickScrambleTile(btn) {
    const c = scrQueue[scrIdx];
    btn.disabled = true;
    scrPicked.push({ ch: btn.dataset.ch, btn });
    updateScrambleSlots(c);
  }

  function undoScramble() {
    if (!scrPicked.length) return;
    const last = scrPicked.pop();
    if (last.btn) last.btn.disabled = false;
    updateScrambleSlots(scrQueue[scrIdx]);
  }

  function updateScrambleSlots(c) {
    const slots = document.querySelectorAll('#scrSlots .scr-slot');
    slots.forEach((s, i) => {
      s.textContent = scrPicked[i] ? scrPicked[i].ch.toUpperCase() : '';
      s.classList.toggle('filled', !!scrPicked[i]);
    });
    if (scrPicked.length === c.w.length) {
      const built = scrPicked.map(p => p.ch).join('').toLowerCase();
      const fb = document.getElementById('scrFb');
      if (built === c.w.toLowerCase()) {
        sfxOk();
        scrStreak++; scrScore += 10;
        if (scrStreak % 5 === 0) confetti(28);
        SQAudio.speakWord(c.w);
        fb.className = 'game-fb ok';
        fb.innerHTML = `🎉 <b>Chuẩn rồi!</b> <b>${c.w}</b> (${c.ipa}) <button class="btn btn-primary btn-sm" style="margin-left:10px;" onclick="SQGames.nextScramble()">Tiếp theo ➡</button>`;
      } else {
        sfxErr();
        scrStreak = 0;
        fb.className = 'game-fb err';
        fb.innerHTML = `😅 Sai thứ tự rồi! Bấm <b>⌫ Xóa 1 chữ</b> để xếp lại nhé!`;
      }
    }
  }

  function nextScramble() { scrIdx++; renderScrambleTurn(); }
  function skipScramble() {
    const c = scrQueue[scrIdx];
    const fb = document.getElementById('scrFb');
    fb.className = 'game-fb err';
    fb.innerHTML = `📌 Từ đúng: <b>${c.w}</b> (${c.m}) <button class="btn btn-primary btn-sm" style="margin-left:10px;" onclick="SQGames.nextScramble()">Tiếp theo ➡</button>`;
  }

  // ---------- MODE 4: LISTEN & SPELL BEE ----------
  let beeQueue = [], beeIdx = 0, beeScore = 0, beeStreak = 0;

  function startSpellBeeGame() {
    beeQueue = shuffle(getFilteredWords());
    beeIdx = 0; beeScore = 0; beeStreak = 0;
    renderBeeTurn();
  }

  function renderBeeTurn() {
    const host = document.getElementById('arcadeHost');
    if (beeIdx >= beeQueue.length) {
      sfxWin(); confetti(48);
      host.innerHTML = `<div class="game-finish-card"><div style="font-size:2.6rem;">🐝👑</div><h3>Nhà Vô Địch Spelling Bee!</h3><p>Tổng điểm: <b>${beeScore} XP</b></p><button class="btn btn-primary" onclick="SQGames.switchMode('bee')">🔄 Thi lại</button></div>`;
      return;
    }
    const c = beeQueue[beeIdx];
    const photo = getVocabPhotoUrl(c.w, SUBJECT.id);
    host.innerHTML = `
      <div class="game-hud">
        <span class="badge b-blue">Từ ${beeIdx + 1} / ${beeQueue.length}</span>
        <span class="badge b-green">⭐ Điểm: ${beeScore}</span>
        <span class="badge b-amber">🔥 Combo: x${beeStreak}</span>
      </div>
      <div class="game-stage">
        <div class="game-photo-box">
          <img id="beeImg" class="bee-blur" src="${photo}" alt="Clue" onerror="this.style.display='none'" />
          <div class="game-photo-cap">Nghe kỹ và gõ đúng chính tả (${c.w.length} chữ)</div>
        </div>
        <div class="game-work">
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <button class="btn btn-purple" onclick="SQAudio.speakWord(${JSON.stringify(c.w).replace(/"/g, '&quot;')}, 0.95, 'en-US', {hideWord:true})">🔊 Nghe phát âm chuẩn</button>
            <button class="btn btn-outline btn-sm" onclick="SQAudio.speakWebSpeech(${JSON.stringify(c.w).replace(/"/g, '&quot;')}, 0.72, 'en-US')">🐢 Nghe chậm 0.7x</button>
            <button class="btn btn-amber btn-sm" onclick="document.getElementById('beeImg').classList.remove('bee-blur')">👀 Hiện rõ ảnh gợi ý</button>
          </div>
          <div style="font-size:0.86rem;color:#475569;margin-bottom:8px;">🇻🇳 Nghĩa: <b>${c.m}</b></div>
          <div class="game-inp-row">
            <input type="text" id="beeInput" class="inp-text" placeholder="Gõ chính tả từ con nghe được..." autocomplete="off" />
            <button class="btn btn-primary" id="beeCheckBtn">✅ Chốt chính tả</button>
          </div>
          <div id="beeFb" class="game-fb"></div>
        </div>
      </div>
    `;
    setTimeout(() => SQAudio.speakWord(c.w, 0.95, 'en-US', { hideWord: true }), 250);
    const inp = document.getElementById('beeInput');
    const checkBee = () => {
      const val = inp.value.trim().toLowerCase();
      const fb = document.getElementById('beeFb');
      if (!val) { inp.focus(); return; }
      if (val === c.w.toLowerCase()) {
        sfxOk();
        beeStreak++; beeScore += 10;
        if (beeStreak % 5 === 0) confetti(30);
        document.getElementById('beeImg')?.classList.remove('bee-blur');
        fb.className = 'game-fb ok';
        fb.innerHTML = `🐝 <b>Tuyệt vời!</b> <b>${c.w}</b> (${c.ipa} • ${c.sio}) <button class="btn btn-primary btn-sm" style="margin-left:10px;" onclick="SQGames.nextBee()">Từ tiếp theo ➡</button>`;
      } else {
        sfxErr();
        beeStreak = 0;
        fb.className = 'game-fb err';
        fb.innerHTML = `😅 Gần đúng rồi! Gợi ý âm đọc: <span class="sio">${c.sio}</span> — thử nghe lại nhé! <button class="btn btn-outline btn-sm" style="margin-left:8px;" onclick="SQGames.revealBee()">👀 Xem đáp án</button>`;
      }
    };
    document.getElementById('beeCheckBtn').addEventListener('click', checkBee);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkBee(); });
    inp.focus();
  }

  function nextBee() { beeIdx++; renderBeeTurn(); }
  function revealBee() {
    const c = beeQueue[beeIdx];
    document.getElementById('beeImg')?.classList.remove('bee-blur');
    document.getElementById('beeFb').innerHTML = `📌 Chính tả đúng: <b>${c.w}</b> (${c.ipa}) <button class="btn btn-primary btn-sm" style="margin-left:10px;" onclick="SQGames.nextBee()">Từ tiếp theo ➡</button>`;
  }

  // ---------- MODE 5: SPEED MATCH BLITZ (60s) ----------
  let blitzScore = 0, blitzTime = 60, blitzSel = null, blitzMatched = 0, blitzBatch = [];

  function startBlitzGame() {
    if (blitzTimer) clearInterval(blitzTimer);
    blitzScore = 0; blitzTime = 60; blitzSel = null;
    loadBlitzRound();
    blitzTimer = setInterval(() => {
      blitzTime--;
      const el = document.getElementById('blitzTimeEl');
      if (el) el.textContent = `${blitzTime}s`;
      if (blitzTime <= 0) {
        clearInterval(blitzTimer); blitzTimer = null;
        finishBlitz();
      }
    }, 1000);
  }

  function loadBlitzRound() {
    const pool = shuffle(getFilteredWords()).slice(0, 4);
    blitzBatch = pool; blitzMatched = 0; blitzSel = null;
    const best = Number(localStorage.getItem(`sq_blitz_best_${SUBJECT.id}`) || '0');
    const wordCards = shuffle(pool.map((c, idx) => ({ idx, word: c.w, photo: getVocabPhotoUrl(c.w, SUBJECT.id) })));
    const meanCards = shuffle(pool.map((c, idx) => ({ idx, text: c.m, def: c.d })));
    const host = document.getElementById('arcadeHost');
    host.innerHTML = `
      <div class="game-hud">
        <span class="badge b-rose">⏱️ Còn: <b id="blitzTimeEl">${blitzTime}s</b></span>
        <span class="badge b-green">⚡ Điểm: <b id="blitzScoreEl">${blitzScore}</b></span>
        <span class="badge b-amber">🏆 Kỷ lục: ${best}</span>
        <span style="font-size:0.8rem;font-weight:700;color:#475569;">Chọn 1 thẻ <b>Ảnh + Từ</b> bên trái rồi ghép với <b>Nghĩa</b> bên phải!</span>
        <button class="btn btn-outline btn-sm" onclick="SQGames.switchMode('blitz')">🔄 Chơi lại 60s</button>
      </div>
      <div class="blitz-split" id="blitzGrid">
        <div class="blitz-words-col">
          ${wordCards.map(cd => `
            <button class="blitz-card bc-word" data-idx="${cd.idx}" data-side="w" onclick="SQGames.clickBlitz(this)">
              <div class="blitz-img-wrap"><img src="${cd.photo}" alt="${escHtml(cd.word)}" onerror="this.style.display='none'" /></div>
              <span class="blitz-word-txt">${escHtml(cd.word)}</span>
            </button>`).join('')}
        </div>
        <div class="blitz-means-col">
          ${meanCards.map(cd => `
            <button class="blitz-card bc-mean" data-idx="${cd.idx}" data-side="m" onclick="SQGames.clickBlitz(this)">
              <span class="blitz-mean-vi">${escHtml(cd.text)}</span>
              ${cd.def ? `<span class="blitz-mean-en">${escHtml(cd.def)}</span>` : ''}
            </button>`).join('')}
        </div>
      </div>
    `;
  }

  function clickBlitz(btn) {
    if (btn.classList.contains('done') || blitzTime <= 0) return;
    if (!blitzSel) {
      blitzSel = btn;
      btn.classList.add('sel');
      return;
    }
    if (blitzSel === btn) { btn.classList.remove('sel'); blitzSel = null; return; }
    if (blitzSel.dataset.idx === btn.dataset.idx && blitzSel.dataset.side !== btn.dataset.side) {
      sfxOk();
      blitzSel.classList.remove('sel'); blitzSel.classList.add('done');
      btn.classList.add('done');
      blitzScore += 10; blitzMatched++;
      const sc = document.getElementById('blitzScoreEl');
      if (sc) sc.textContent = blitzScore;
      blitzSel = null;
      if (blitzMatched === blitzBatch.length) {
        setTimeout(() => { if (blitzTime > 0) loadBlitzRound(); }, 260);
      }
    } else {
      sfxErr();
      const prev = blitzSel; blitzSel = null;
      prev.classList.add('bad'); btn.classList.add('bad');
      setTimeout(() => { prev.classList.remove('sel', 'bad'); btn.classList.remove('bad'); }, 350);
    }
  }

  function finishBlitz() {
    const key = `sq_blitz_best_${SUBJECT.id}`;
    const prevBest = Number(localStorage.getItem(key) || '0');
    const isNew = blitzScore > prevBest;
    if (isNew) { try { localStorage.setItem(key, String(blitzScore)); } catch (e) {} }
    sfxWin(); if (blitzScore >= 40) confetti(45);
    document.getElementById('arcadeHost').innerHTML = `
      <div class="game-finish-card">
        <div style="font-size:2.6rem;">⚡🏆</div>
        <h3>Hết Giờ! Speed Match Blitz</h3>
        <p>Điểm của con: <b>${blitzScore} điểm</b> ${isNew ? '<span class="badge b-amber">🎉 KỶ LỤC MỚI!</span>' : `(Kỷ lục: ${prevBest})`}</p>
        <button class="btn btn-primary" onclick="SQGames.switchMode('blitz')">🔄 Chơi lại 60 giây</button>
      </div>`;
  }

  // ==================== FUNNY MINI-GAME 1: PHONICS SORTER (TAB 2) ====================
  const PHONICS_DECKS = {
    softcg: {
      title: '🐍 Gentle Cindy Sorter — Soft C (/s/) vs. Soft G (/dʒ/)',
      leftLabel: '🐍 Soft C (/s/)', rightLabel: '🦒 Soft G (/dʒ/)',
      items: [
        ['circus', 0], ['police', 0], ['spice', 0], ['cement', 0], ['ounce', 0], ['pencil', 0], ['city', 0], ['bicycle', 0], ['center', 0],
        ['orange', 1], ['bridge', 1], ['germs', 1], ['village', 1], ['giraffe', 1], ['gentle', 1], ['giant', 1], ['magic', 1], ['gym', 1]
      ]
    },
    vowels: {
      title: '🎵 Vowel Speed Sorter — Long Vowel vs. Short Vowel',
      leftLabel: '🎵 Long Vowel (Tên chữ cái)', rightLabel: '⚡ Short Vowel (Âm ngắn)',
      items: [
        ['eight', 0], ['claim', 0], ['obey', 0], ['chief', 0], ['speech', 0], ['slice', 0], ['sigh', 0], ['goal', 0], ['stove', 0], ['breathe', 0],
        ['clock', 1], ['dock', 1], ['dash', 1], ['cash', 1], ['stand', 1], ['band', 1], ['pill', 1], ['trim', 1], ['gym', 1], ['health', 1]
      ]
    }
  };
  let phState = { deck: 'softcg', list: [], idx: 0, score: 0, streak: 0 };

  function startPhonicsSorter(mountId, deckKey = 'softcg') {
    const el = document.getElementById(mountId);
    if (!el) return;
    phState = { deck: deckKey, list: shuffle(PHONICS_DECKS[deckKey].items).slice(0, 10), idx: 0, score: 0, streak: 0, mountId };
    renderPhonicsSorter();
  }

  function renderPhonicsSorter() {
    const el = document.getElementById(phState.mountId);
    if (!el) return;
    const cfg = PHONICS_DECKS[phState.deck];
    if (phState.idx >= phState.list.length) {
      sfxWin(); confetti(36);
      el.innerHTML = `<div class="mini-game-done">🎉 <b>Xong 10 từ!</b> Điểm: <b>${phState.score}/100</b> &nbsp; <button class="btn btn-primary btn-sm" onclick="SQGames.startPhonicsSorter('${phState.mountId}','${phState.deck}')">🔄 Chơi lại</button></div>`;
      return;
    }
    const [word] = phState.list[phState.idx];
    el.innerHTML = `
      <div class="mini-game-box">
        <div class="game-hud" style="margin-bottom:8px;">
          <span class="badge b-blue">${phState.idx + 1}/${phState.list.length}</span>
          <span class="badge b-green">⭐ ${phState.score}</span>
          <span class="badge b-amber">🔥 x${phState.streak}</span>
          <button class="btn btn-outline btn-sm" onclick="SQAudio.speakWord('${word}')">🔊 Nghe từ</button>
        </div>
        <div class="sorter-word-card">${word}</div>
        <div class="sorter-btns">
          <button class="btn btn-primary" onclick="SQGames.answerPhonics(0)">${cfg.leftLabel}</button>
          <button class="btn btn-purple" onclick="SQGames.answerPhonics(1)">${cfg.rightLabel}</button>
        </div>
        <div id="phGameFb" class="game-fb" style="margin-top:8px;"></div>
      </div>`;
    SQAudio.speakWord(word);
  }

  function answerPhonics(choice) {
    const [word, ans] = phState.list[phState.idx];
    const fb = document.getElementById('phGameFb');
    if (choice === ans) {
      sfxOk();
      phState.score += 10; phState.streak++;
      fb.className = 'game-fb ok';
      fb.textContent = `✅ Đúng phóc! "${word}" +10 XP!`;
      setTimeout(() => { phState.idx++; renderPhonicsSorter(); }, 550);
    } else {
      sfxErr();
      phState.streak = 0;
      fb.className = 'game-fb err';
      fb.textContent = `😆 Suýt đúng! Nghe lại "${word}" và chọn giỏ bên kia nhé!`;
    }
  }

  // ==================== FUNNY MINI-GAME 2: SENTENCE NINJA (TAB 2 GRAMMAR) ====================
  const NINJA_ITEMS = [
    { words: ['The', 'young', 'boy', 'rode', 'the', 'bus', 'to', 'school.'], cutAfter: 2, tip: 'Động từ chính là "rode" → chặt ngay trước "rode"!' },
    { words: ['The', 'two', 'playful', 'children', 'made', 'up', 'a', 'new', 'game.'], cutAfter: 3, tip: 'Động từ chính là "made up" → chặt ngay trước "made"!' },
    { words: ['My', 'brother', 'Ken', 'collects', 'old', 'stamps.'], cutAfter: 2, tip: 'Động từ chính là "collects" → chặt ngay trước "collects"!' },
    { words: ['The', 'shy', 'rabbit', 'hopped', 'away', 'quickly.'], cutAfter: 2, tip: 'Động từ chính là "hopped" → chặt ngay trước "hopped"!' },
    { words: ['Heavy', 'storm', 'clouds', 'darkened', 'the', 'afternoon', 'sky.'], cutAfter: 2, tip: 'Động từ chính là "darkened" → chặt ngay trước "darkened"!' },
    { words: ['Brave', 'astronauts', 'explore', 'distant', 'planets.'], cutAfter: 1, tip: 'Động từ chính là "explore" → chặt ngay trước "explore"!' }
  ];
  let njState = { list: [], idx: 0, score: 0, mountId: '' };

  function startSentenceNinja(mountId) {
    njState = { list: shuffle(NINJA_ITEMS), idx: 0, score: 0, mountId };
    renderNinjaTurn();
  }

  function renderNinjaTurn() {
    const el = document.getElementById(njState.mountId);
    if (!el) return;
    if (njState.idx >= njState.list.length) {
      sfxWin(); confetti(40);
      el.innerHTML = `<div class="mini-game-done">🥷🏆 <b>Bậc Thầy Sentence Ninja!</b> Điểm: <b>${njState.score}/${njState.list.length * 10}</b> &nbsp; <button class="btn btn-primary btn-sm" onclick="SQGames.startSentenceNinja('${njState.mountId}')">🔄 Chém tiếp!</button></div>`;
      return;
    }
    const it = njState.list[njState.idx];
    const row = it.words.map((w, i) => {
      const gap = i < it.words.length - 1 ? `<button class="ninja-gap" onclick="SQGames.slashNinja(${i}, this)" title="Bấm để chặt đôi câu tại đây!">✂️</button>` : '';
      return `<span class="ninja-word">${w}</span>${gap}`;
    }).join('');
    el.innerHTML = `
      <div class="mini-game-box">
        <div class="game-hud" style="margin-bottom:8px;">
          <span class="badge b-purple">🥷 Câu ${njState.idx + 1}/${njState.list.length}</span>
          <span class="badge b-green">⭐ ${njState.score} XP</span>
          <span style="font-size:0.8rem;font-weight:700;color:#475569;">Bấm vào nút ✂️ nằm ngay giữa <b>Subject</b> và <b>Predicate</b>!</span>
        </div>
        <div class="ninja-row">${row}</div>
        <div id="njFb" class="game-fb" style="margin-top:8px;"></div>
      </div>`;
  }

  function slashNinja(cutIdx, btn) {
    const it = njState.list[njState.idx];
    const fb = document.getElementById('njFb');
    if (cutIdx === it.cutAfter) {
      sfxOk();
      njState.score += 10;
      btn.classList.add('slashed');
      btn.textContent = '⚡|⚡';
      fb.className = 'game-fb ok';
      fb.innerHTML = `🥷 <b>CHÉM CHUẨN!</b> ${it.tip}`;
      setTimeout(() => { njState.idx++; renderNinjaTurn(); }, 950);
    } else {
      sfxErr();
      btn.classList.add('miss');
      fb.className = 'game-fb err';
      fb.textContent = '😆 Chém hụt rồi! Tìm động từ chính (hành động) rồi bấm ✂️ ngay TRƯỚC nó nhé!';
    }
  }

  // ==================== SPO MAGIC LAB (TAB 2 WRITING PRACTICE) ====================
  let lastSpoInpId = 'spoMy1';

  function setActiveSpoInp(id) { lastSpoInpId = id; }

  function stampSpoSym(sym) {
    const inp = document.getElementById(lastSpoInpId) || document.getElementById('spoMy1');
    if (!inp) return;
    const cur = inp.value;
    inp.value = (cur && !cur.endsWith(' ') ? cur + ' ' : cur) + sym + ' ';
    inp.focus();
    sfxOk();
  }

  function checkSpoDrill(idx, requiredWord, modelSent) {
    const inp = document.getElementById(`spoDrillInp${idx}`);
    const fb = document.getElementById(`spoDrillFb${idx}`);
    if (!inp || !fb) return;
    const val = (inp.value || '').trim();
    if (val.length < 12) {
      sfxErr();
      fb.className = 'game-fb err';
      fb.innerHTML = `😅 Con hãy tự gõ 1 câu hoàn chỉnh trước nhé (có chữ đầu viết hoa + dấu chấm cuối câu + từ nối <code>${requiredWord}</code>)!`;
      inp.focus();
      return;
    }
    const hasCap = /^[A-Z]/.test(val);
    const hasEnd = /[.!?]$/.test(val);
    const hasLink = new RegExp(`\\b${requiredWord}\\b`, 'i').test(val);
    const tips = [];
    if (!hasCap) tips.push('nhớ viết HOA chữ cái đầu câu');
    if (!hasEnd) tips.push('nhớ đặt dấu chấm (.) cuối câu');
    if (!hasLink) tips.push(`thử thêm từ nối "${requiredWord}" để câu logic hơn`);
    if (!tips.length) {
      sfxOk();
      fb.className = 'game-fb ok';
      fb.innerHTML = `🎉 <b>Xuất sắc! Câu của con chuẩn chỉnh B1 rồi!</b><br/><span style="color:#334155;font-weight:600;">🌟 So sánh với câu mẫu: <i>"${modelSent}"</i></span>`;
    } else {
      sfxOk();
      fb.className = 'game-fb ok';
      fb.innerHTML = `👍 <b>Ý rất hay!</b> Mẹo nâng điểm: ${tips.join(', ')}.<br/><span style="color:#334155;font-weight:600;">🌟 Câu mẫu tham khảo: <i>"${modelSent}"</i></span>`;
    }
  }

  function sendSpoToWriting() {
    const parts = [
      document.getElementById('spoMyTS')?.value?.trim(),
      document.getElementById('spoMy1')?.value?.trim(),
      document.getElementById('spoMy2')?.value?.trim(),
      document.getElementById('spoMy3')?.value?.trim(),
      document.getElementById('spoMyCS')?.value?.trim()
    ].filter(Boolean);
    if (!parts.length) {
      sfxErr();
      alert('Con hãy điền ít nhất 1 dòng vào Tờ Nháp SPO trước khi chuyển sang Ex 15 nhé!');
      return;
    }
    sfxWin(); confetti(28);
    if (window.SQEngine) {
      SQEngine.goTab('tab-worksheet');
      SQEngine.focusSection('sec-writing');
      setTimeout(() => {
        const ta = document.getElementById('ta-w1');
        if (ta && !ta.value.trim()) {
          ta.value = parts.join('\n');
          SQEngine.countWords('w1');
          ta.focus();
        }
      }, 220);
    }
  }

  function xrayFilter(role, btnEl) {
    const box = btnEl?.closest('.xray-box');
    if (!box) return;
    box.querySelectorAll('.xray-pill').forEach(p => p.classList.toggle('active', p === btnEl));
    const txt = box.querySelector('.xray-text');
    const tip = box.querySelector('.xray-tip');
    const tips = {
      all: '🔬 Bấm vào từng nút màu phía trên để soi X-Quang vai trò của từng câu trong đoạn văn!',
      t: '🔵 Topic Sentence: Giới thiệu thẳng tên ngày lễ, thời điểm và đặc điểm nổi bật — giúp người đọc biết ngay chủ đề từ câu đầu tiên.',
      i: '🟣 Important Fact (History): Nêu mốc lịch sử hoặc nguồn gốc có thật, kiểm chứng được — đây là xương sống của văn Informative.',
      d: '🟢 Detailed Examples + Linking Words: Đưa chi tiết cụ thể và nối mượt bằng "For example", "Another tradition", "In addition".',
      m: '🟠 My Family: Chia sẻ 1 kỷ niệm thật của chính gia đình hoặc lớp học của con để bài viết chân thật và gần gũi.',
      e: '🔴 Concluding Sentence: Chốt lại giá trị/ý nghĩa gắn ngược về câu mở bài — tự nhiên, không dùng "In conclusion" khô cứng.'
    };
    if (tip) tip.textContent = tips[role] || tips.all;
    if (role === 'all') {
      txt.classList.remove('filtering');
      txt.querySelectorAll('.xray-seg').forEach(s => s.classList.remove('spot'));
    } else {
      txt.classList.add('filtering');
      txt.querySelectorAll('.xray-seg').forEach(s => s.classList.toggle('spot', s.dataset.role === role));
    }
    sfxOk();
  }

  function toggleUpgrade(btnEl) {
    const card = btnEl?.closest('.upg-card');
    if (!card) return;
    const isUp = card.classList.toggle('upgraded');
    btnEl.textContent = isUp ? '↩ Xem lại câu A2 ban đầu' : '✨ Nâng cấp câu A2 ➜ B1!';
    if (isUp) sfxOk();
  }

  function readingXray(role, btnEl) {
    const box = btnEl?.closest('.xray-box');
    if (!box) return;
    box.querySelectorAll('.xray-pill').forEach(p => p.classList.toggle('active', p === btnEl));
    const txt = box.querySelector('.xray-text');
    const tip = box.querySelector('.xray-tip');
    const tips = {
      all: '🔬 Bấm vào từng nút kỹ năng phía trên để soi X-Quang đúng bằng chứng trong đoạn trích "Believe It or Not"!',
      root: '🔍 1. Root Word: Tách gốc từ "astro" (ngôi sao / vũ trụ) trong "astronaut" → đoán ngay nghĩa là phi hành gia mà không cần từ điển!',
      pov: '👀 2. Narrator (Ngôi kể): Bỏ qua chữ trong dấu ngoặc kép "...", chỉ nhìn lời kể bên ngoài ("I asked", "I said") → First-Person (Nina tự kể)!',
      seq: '⏱️ 3. Sequence (Trình tự): Đánh dấu sự kiện X (đến từ hành tinh khác) và sự kiện Y (Marianne nói là lời nói dối) → đáp án nằm ngay ở giữa (Nina hỏi cách đánh vần)!',
      feel: '😊 4. Character Feelings ("Show, Don\'t Tell"): "pleaded" (nài nỉ → háo hức), "stammered" (lắp bắp → sốc), "blushing" (đỏ mặt → ngượng ngùng)!',
      theme: '💡 5. Theme (Bài học — THE MEssage): Câu chốt ở cuối truyện nêu bài học chung cho mọi người — "Stories entertain and teach important lessons!"'
    };
    if (tip) tip.textContent = tips[role] || tips.all;
    if (role === 'all') {
      txt.classList.remove('filtering');
      txt.querySelectorAll('.xray-seg').forEach(s => s.classList.remove('spot'));
    } else {
      txt.classList.add('filtering');
      txt.querySelectorAll('.xray-seg').forEach(s => s.classList.toggle('spot', s.dataset.role === role));
    }
    sfxOk();
  }

  function checkReadDrill(idx, isRight, msg) {
    const fb = document.getElementById(`readDrillFb${idx}`);
    if (!fb) return;
    if (isRight) {
      sfxOk();
      fb.className = 'game-fb ok';
      fb.innerHTML = `🎉 <b>Chuẩn thám tử!</b> ${msg}`;
    } else {
      sfxErr();
      fb.className = 'game-fb err';
      fb.innerHTML = `😅 <b>Suýt đúng rồi!</b> ${msg}`;
    }
  }

  function grammarXray(role, btnEl) {
    const box = btnEl?.closest('.xray-box');
    if (!box) return;
    box.querySelectorAll('.xray-pill').forEach(p => p.classList.toggle('active', p === btnEl));
    const txt = box.querySelector('.xray-text');
    const tip = box.querySelector('.xray-tip');
    const tips = {
      all: '🔬 Bấm vào từng thành phần phía trên để quan sát cấu trúc Complete / Simple Subject và Predicate trong câu.',
      cs: '🔵 Complete Subject (Chủ ngữ đầy đủ): Toàn bộ cụm từ đứng trước động từ chính, trả lời cho câu hỏi "Ai / Cái gì thực hiện hành động?"',
      ss: '⭐ Simple Subject (Chủ ngữ đơn — 1 danh từ trung tâm): Loại bỏ các từ bổ nghĩa ("The", "two", "playful", "Jan\'s", "friendly") → giữ lại đúng 1 danh từ chính ("boy", "children", "dog").',
      cp: '🟢 Complete Predicate (Vị ngữ đầy đủ): Toàn bộ phần từ động từ chính đến hết câu, nêu hành động hoặc trạng thái của chủ ngữ.',
      sp: '⚡ Simple Predicate (Vị ngữ đơn — 1 động từ chính): Chỉ lấy đúng động từ chính ("rode", "made up", "hopped"), không lấy tân ngữ hay trạng ngữ phía sau.'
    };
    if (tip) tip.textContent = tips[role] || tips.all;
    if (role === 'all') {
      txt.classList.remove('filtering');
      txt.querySelectorAll('.xray-seg').forEach(s => s.classList.remove('spot'));
    } else {
      txt.classList.add('filtering');
      txt.querySelectorAll('.xray-seg').forEach(s => {
        const roles = (s.dataset.role || '').split(' ');
        s.classList.toggle('spot', roles.includes(role));
      });
    }
    sfxOk();
  }

  function checkGramDrill(id, isRight, msg) {
    const fb = document.getElementById(id);
    if (!fb) return;
    if (isRight) {
      sfxOk();
      fb.className = 'game-fb ok';
      fb.innerHTML = `✅ <b>Chính xác!</b> ${msg}`;
    } else {
      sfxErr();
      fb.className = 'game-fb err';
      fb.innerHTML = `💡 <b>Kiểm tra lại logic:</b> ${msg}`;
    }
  }

  return {
    sfxOk, sfxErr, sfxWin, toggleSfx, confetti,
    getVocabPhotoUrl, openLightbox, closeLightbox, hydrateVocabPhotos,
    getMasteryMap, setMastery,
    initArcade, switchMode,
    nextDetective, revealDetective,
    pickScrambleTile, undoScramble, nextScramble, skipScramble,
    nextBee, revealBee,
    clickBlitz,
    startPhonicsSorter, answerPhonics,
    startSentenceNinja, slashNinja,
    setActiveSpoInp, stampSpoSym, checkSpoDrill, sendSpoToWriting,
    xrayFilter, toggleUpgrade, readingXray, checkReadDrill,
    grammarXray, checkGramDrill
  };
})();
