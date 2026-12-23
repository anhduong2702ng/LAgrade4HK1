/**
 * Study Quest Studio — Audio Engine
 * Priority for words (`speakWord`):
 *   1. Merriam-Webster Dictionary MP3 URL (when MW API Key is saved!)
 *   2. Local WAV (`./audio/w_*.wav`) if SQ_USE_LOCAL_AUDIO = true
 *   3. Gemini Native TTS (when Gemini Key is saved)
 *   4. Browser Web Speech API fallback
 *
 * Priority for long passages/writing samples (`playGeminiVoice`):
 *   1. Local WAV (`./audio/*.wav`)
 *   2. Cached Gemini Native TTS WAV
 *   3. Gemini Native TTS API (strict mode — prompts for Gemini Key if missing)
 */
window.SQAudio = (() => {
  const CACHE = {};
  const MW_AUDIO_CACHE = {}; // word -> { url, ipa } | null
  let useLocalAudio = false;
  let activeAudio = null;
  let activeId = null;

  function setUseLocalAudio(flag) { useLocalAudio = !!flag; }
  function getCache() { return CACHE; }
  function slugId(s) {
    return (s || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  }

  function getGeminiConfig() {
    return {
      key: (localStorage.getItem('sq_gemini_key') || document.getElementById('geminiKeyInput')?.value || '').trim(),
      voice: localStorage.getItem('sq_gemini_voice') || document.getElementById('voiceSelect')?.value || 'Aoede',
      offlineVoice: localStorage.getItem('sq_offline_voice') || 'aria',
      model: localStorage.getItem('sq_gemini_model') || document.getElementById('modelSelect')?.value || 'gemini-2.5-flash-preview-tts',
      rate: parseFloat(localStorage.getItem('sq_audio_rate') || document.getElementById('rateSelect')?.value || '1.05')
    };
  }

  function setGeminiConfig({ key, voice, offlineVoice, model, rate } = {}) {
    if (key !== undefined) localStorage.setItem('sq_gemini_key', (key || '').trim());
    if (voice !== undefined) localStorage.setItem('sq_gemini_voice', voice);
    if (offlineVoice !== undefined) localStorage.setItem('sq_offline_voice', offlineVoice);
    if (model !== undefined) localStorage.setItem('sq_gemini_model', model);
    if (rate !== undefined) localStorage.setItem('sq_audio_rate', String(rate));
  }

  function getMwConfig() {
    return {
      key: (localStorage.getItem('sq_mw_key') || document.getElementById('mwKeyInput')?.value || '').trim(),
      type: localStorage.getItem('sq_mw_type') || document.getElementById('mwTypeSelect')?.value || 'sd3'
    };
  }

  function setMwConfig({ key, type } = {}) {
    if (key !== undefined) localStorage.setItem('sq_mw_key', (key || '').trim());
    if (type !== undefined) localStorage.setItem('sq_mw_type', type || 'sd3');
    // Clear previous MW cache so all words reload with the new key/dictionary
    Object.keys(MW_AUDIO_CACHE).forEach(k => delete MW_AUDIO_CACHE[k]);
  }

  function stop(audioEl = null) {
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (e) {}
      activeAudio = null;
    }
    if (audioEl) {
      try {
        audioEl.pause();
        audioEl.currentTime = 0;
      } catch (e) {}
    }
    activeId = null;
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function togglePause(audioEl = null) {
    const target = audioEl && audioEl.src ? audioEl : activeAudio;
    if (target) {
      if (target.paused) {
        target.play();
        return 'playing';
      } else {
        target.pause();
        return 'paused';
      }
    }
    if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        return 'playing';
      } else {
        window.speechSynthesis.pause();
        return 'paused';
      }
    }
    return 'idle';
  }

  function buildMwMp3Url(sound) {
    if (!sound) return null;
    let sub = sound[0];
    if (sound.startsWith('bix')) sub = 'bix';
    else if (sound.startsWith('gg')) sub = 'gg';
    else if (/^[0-9_]/.test(sound)) sub = 'number';
    return `https://media.merriam-webster.com/audio/prons/en/us/mp3/${sub}/${sound}.mp3`;
  }

  async function detectWorkingMwType(apiKey, preferredType = 'sd3') {
    const order = preferredType === 'collegiate' ? ['collegiate', 'sd3'] : ['sd3', 'collegiate'];
    for (const t of order) {
      try {
        const res = await fetch(`https://www.dictionaryapi.com/api/v3/references/${t}/json/test?key=${encodeURIComponent(apiKey)}`);
        if (!res.ok) continue;
        const txt = await res.text();
        if (!txt.trim().startsWith('[')) continue;
        const data = JSON.parse(txt);
        if (Array.isArray(data) && data.length && typeof data[0] === 'object') {
          return t;
        }
      } catch (e) {}
    }
    return null;
  }

  function extractSoundFromMwData(data) {
    if (!Array.isArray(data)) return null;
    for (const entry of data) {
      if (!entry || typeof entry !== 'object') continue;
      const s1 = entry.hwi?.prs?.[0]?.sound?.audio;
      if (s1) return s1;
      for (const u of (entry.uros || [])) {
        const s2 = u.prs?.[0]?.sound?.audio;
        if (s2) return s2;
      }
      for (const ins of (entry.ins || [])) {
        const s3 = ins.prs?.[0]?.sound?.audio;
        if (s3) return s3;
      }
    }
    return null;
  }

  async function queryMwSingle(word, key, type) {
    try {
      const res = await fetch(`https://www.dictionaryapi.com/api/v3/references/${type}/json/${encodeURIComponent(word)}?key=${encodeURIComponent(key)}`);
      if (!res.ok) return null;
      const txt = await res.text();
      if (!txt.trim().startsWith('[')) return null;
      const data = JSON.parse(txt);
      const sound = extractSoundFromMwData(data);
      return sound ? buildMwMp3Url(sound) : null;
    } catch (e) {
      return null;
    }
  }

  async function fetchMwAudioUrl(word) {
    const clean = (word || '').trim().toLowerCase();
    if (!clean) return null;
    if (clean in MW_AUDIO_CACHE) return MW_AUDIO_CACHE[clean];

    const { key, type } = getMwConfig();
    if (!key) return null;

    let url = await queryMwSingle(clean, key, type);
    // Smart stem fallback for inflected forms (e.g., pounces -> pounce, residents -> resident, camouflaged -> camouflage)
    if (!url) {
      const stems = [];
      if (clean.endsWith('s') && clean.length > 3) stems.push(clean.slice(0, -1));
      if (clean.endsWith('es') && clean.length > 4) stems.push(clean.slice(0, -2));
      if (clean.endsWith('ed') && clean.length > 4) { stems.push(clean.slice(0, -1)); stems.push(clean.slice(0, -2)); }
      if (clean.endsWith('ing') && clean.length > 5) { stems.push(clean.slice(0, -3)); stems.push(clean.slice(0, -3) + 'e'); }
      for (const st of [...new Set(stems)]) {
        url = await queryMwSingle(st, key, type);
        if (url) break;
      }
    }
    MW_AUDIO_CACHE[clean] = url || null;
    return MW_AUDIO_CACHE[clean];
  }

  function getMwLoadedCount() {
    return Object.values(MW_AUDIO_CACHE).filter(Boolean).length;
  }

  async function preloadDictionaryVoices(words, onProgress) {
    const { key } = getMwConfig();
    if (!key) return { loaded: 0, total: 0 };
    const unique = [...new Set((words || []).map(w => (w || '').trim().toLowerCase()).filter(Boolean))];
    let loaded = 0;
    const batchSize = 5;
    for (let i = 0; i < unique.length; i += batchSize) {
      const batch = unique.slice(i, i + batchSize);
      const results = await Promise.all(batch.map(w => fetchMwAudioUrl(w)));
      results.forEach(u => { if (u) loaded++; });
      if (onProgress) onProgress(Math.min(i + batchSize, unique.length), unique.length, loaded);
    }
    return { loaded, total: unique.length };
  }

  function pcmToWavBytes(pcmBytes, sampleRate = 24000, channels = 1, bits = 16) {
    const byteRate = sampleRate * channels * bits / 8;
    const blockAlign = channels * bits / 8;
    const buf = new ArrayBuffer(44 + pcmBytes.length);
    const v = new DataView(buf);
    const ws = (off, str) => { for (let i = 0; i < str.length; i++) v.setUint8(off + i, str.charCodeAt(i)); };
    ws(0, 'RIFF'); v.setUint32(4, 36 + pcmBytes.length, true); ws(8, 'WAVE');
    ws(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, channels, true);
    v.setUint32(24, sampleRate, true); v.setUint32(28, byteRate, true);
    v.setUint16(32, blockAlign, true); v.setUint16(34, bits, true);
    ws(36, 'data'); v.setUint32(40, pcmBytes.length, true);
    new Uint8Array(buf, 44).set(pcmBytes);
    return new Uint8Array(buf);
  }

  async function fetchGeminiWav(text, apiKey, voice, model) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const body = {
      contents: [{ parts: [{ text }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } }
      }
    };
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 160)}`);
    const data = await res.json();
    const part = data.candidates?.[0]?.content?.parts?.find(p => p.inlineData?.data);
    if (!part) throw new Error('API không trả về dữ liệu âm thanh.');
    const bin = atob(part.inlineData.data);
    const raw = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
    const mime = part.inlineData.mimeType || '';
    if (mime.includes('wav')) return raw;
    const rateMatch = mime.match(/rate=(\d+)/);
    return pcmToWavBytes(raw, rateMatch ? parseInt(rateMatch[1], 10) : 24000);
  }

  function speakWebSpeech(text, rate = 1.0, lang = 'en-US') {
    stop();
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = rate;
    window.speechSynthesis.speak(u);
  }

  async function playUrlOnElement(id, url, rate, audioEl) {
    stop(audioEl);
    let player;
    if (audioEl) {
      audioEl.src = url;
      audioEl.playbackRate = rate;
      audioEl.style.display = 'block';
      player = audioEl;
    } else {
      player = new Audio(url);
      player.playbackRate = rate;
    }
    activeAudio = player;
    activeId = id;
    await player.play();
    return player;
  }

  /**
   * Strict Gemini Voice player (Local WAV -> Cached Gemini WAV -> Gemini Native TTS API).
   */
  async function playGeminiVoice(id, text, options = {}) {
    const cfg = getGeminiConfig();
    const rate = options.rate || cfg.rate || 1.05;
    const voice = options.voice || cfg.voice || 'Aoede';
    const model = options.model || cfg.model || 'gemini-2.5-flash-preview-tts';
    const key = (options.key !== undefined ? options.key : cfg.key).trim();
    const statusEl = options.statusEl || null;
    const audioEl = options.audioEl || null;
    const strictGemini = options.strictGemini !== false;
    const lang = options.lang || 'en-US';
    const cacheKey = `${id}_${voice}_${model}`;

    // 1. If user explicitly entered a Gemini API Key, use live Gemini Native TTS (or its cache)
    if (key) {
      if (CACHE[cacheKey]) {
        await playUrlOnElement(cacheKey, CACHE[cacheKey].url, rate, audioEl);
        if (statusEl) statusEl.textContent = `✅ Đang phát giọng Gemini (${voice} • ${rate}x) từ bộ nhớ tạm.`;
        return CACHE[cacheKey];
      }
      if (statusEl) statusEl.textContent = `⏳ Đang tạo giọng đọc chuẩn Gemini (${voice})...`;
      try {
        const wavBytes = await fetchGeminiWav(text, key, voice, model);
        const blob = new Blob([wavBytes], { type: 'audio/wav' });
        const url = URL.createObjectURL(blob);
        CACHE[cacheKey] = { url, blob, bytes: wavBytes, source: 'gemini' };
        CACHE[id] = CACHE[cacheKey];
        await playUrlOnElement(cacheKey, url, rate, audioEl);
        if (statusEl) statusEl.textContent = `✅ Đang phát giọng Gemini Native (${voice} • ${rate}x)!`;
        return CACHE[cacheKey];
      } catch (err) {
        if (statusEl) statusEl.textContent = `⚠️ Lỗi Gemini TTS (${err.message}) → chuyển sang giọng AI tích hợp sẵn.`;
      }
    }

    // 2. Pre-generated AI audio embedded in single-file offline HTML (multi-voice: aria / emma / andrew, mastered at 1.05x B1)
    const offVoice = options.offlineVoice || cfg.offlineVoice || 'aria';
    const voiceLabels = { aria: 'Aria (Nữ Mỹ kể chuyện)', emma: 'Emma (Nữ Mỹ rõ âm)', andrew: 'Andrew (Nam Mỹ trầm ấm)' };
    const inlineKey = (window.SQ_INLINE_AUDIO && window.SQ_INLINE_AUDIO[`${id}__${offVoice}`])
      ? `${id}__${offVoice}`
      : ((window.SQ_INLINE_AUDIO && window.SQ_INLINE_AUDIO[id]) ? id : null);
    if (inlineKey) {
      const effectiveRate = Math.max(0.5, Math.min(2.0, rate / 1.05));
      await playUrlOnElement(inlineKey, window.SQ_INLINE_AUDIO[inlineKey], effectiveRate, audioEl);
      if (statusEl) statusEl.textContent = `✅ Đang phát giọng ${voiceLabels[offVoice] || offVoice} (Chuẩn B1 • ${rate}x • Offline)!`;
      return { url: window.SQ_INLINE_AUDIO[inlineKey], source: 'inline-ai' };
    }

    // 3. Optional CDN / GitHub Pages audio base (e.g. for Gemini Canvas streaming hosted MP3s)
    const cdnBase = (window.SQ_AUDIO_CDN_BASE || '').replace(/\/+$/, '');
    if (cdnBase) {
      const cdnCandidates = [`${cdnBase}/${id}__${offVoice}.mp3`, `${cdnBase}/${id}.mp3`];
      for (const cdnUrl of cdnCandidates) {
        try {
          const effectiveRate = Math.max(0.5, Math.min(2.0, rate / 1.05));
          await playUrlOnElement(id, cdnUrl, effectiveRate, audioEl);
          if (statusEl) statusEl.textContent = `🔊 Đang phát giọng ${voiceLabels[offVoice] || offVoice} (${rate}x)`;
          return { url: cdnUrl, source: 'cdn' };
        } catch (e) {}
      }
    }

    // 4. Local pre-generated AI audio file (GitHub Pages / local server)
    if (useLocalAudio) {
      const candidates = options.subjectId
        ? [`./audio/${options.subjectId}/${id}__${offVoice}.mp3`, `./audio/${options.subjectId}/${id}.mp3`, `./audio/${options.subjectId}/${id}.wav`, `./audio/${id}.mp3`, `./audio/${id}.wav`]
        : [`./audio/${id}__${offVoice}.mp3`, `./audio/${id}.mp3`, `./audio/${id}.wav`];
      for (const localUrl of candidates) {
        try {
          const effectiveRate = localUrl.endsWith('.mp3') ? Math.max(0.5, Math.min(2.0, rate / 1.05)) : rate;
          await playUrlOnElement(id, localUrl, effectiveRate, audioEl);
          if (statusEl) statusEl.textContent = `🔊 Đang phát giọng ${voiceLabels[offVoice] || offVoice} offline (${rate}x)`;
          return { url: localUrl, source: 'local' };
        } catch (e) {}
      }
    }

    // 5. Gemini Canvas / lightweight web fallback: use browser's natural en-US voice immediately
    if (window.SQ_CANVAS_MODE) {
      speakWebSpeech(text, rate, lang);
      if (statusEl) statusEl.textContent = `🔊 Đang phát giọng đọc trình duyệt (${rate}x) • Có thể dán Gemini API Key (⚙️) để dùng giọng Gemini TTS.`;
      return { source: 'webspeech' };
    }

    if (strictGemini) {
      if (statusEl) statusEl.textContent = '🔑 Cần nhập Gemini API Key (bấm ⚙️ Cài đặt hoặc 🔑 API Keys trên Header) để phát giọng đọc chuẩn Gemini!';
      return { needsKey: true };
    }

    speakWebSpeech(text, rate, lang);
    return null;
  }

  async function playSmartAudio(id, text, rate = 1.0, statusEl = null, lang = 'en-US') {
    return playGeminiVoice(id, text, { rate, statusEl, lang, strictGemini: false });
  }

  /**
   * Speak a vocabulary/phonics word:
   * If Merriam-Webster Dictionary Key is configured, ALWAYS fetch & play the official MW dictionary MP3 URL first!
   */
  async function speakWord(word, rate = 0.95, lang = 'en-US', opts = {}) {
    const wid = 'w_' + slugId(word);
    const { key: mwKey, type: mwType } = getMwConfig();

    // 1. Official Merriam-Webster Dictionary MP3 when MW API Key is configured
    if (mwKey) {
      const mwUrl = await fetchMwAudioUrl(word);
      if (mwUrl) {
        try {
          await playUrlOnElement('mw_' + slugId(word), mwUrl, rate, null);
          const toast = document.getElementById('savedToast');
          if (toast) {
            toast.textContent = opts.hideWord
              ? `📖 Merriam-Webster (${mwType}): 🔊 Đang phát âm gợi ý...`
              : `📖 Merriam-Webster (${mwType}): "${word}"`;
            toast.classList.add('show');
            clearTimeout(window.__sqAudioToastT);
            window.__sqAudioToastT = setTimeout(() => toast.classList.remove('show'), 1600);
          }
          return { url: mwUrl, source: 'merriam-webster' };
        } catch (e) {}
      }
    }

    // 2. Embedded pre-generated Neural word MP3 (single-file offline HTML)
    if (window.SQ_INLINE_AUDIO && window.SQ_INLINE_AUDIO[wid]) {
      try {
        await playUrlOnElement(wid, window.SQ_INLINE_AUDIO[wid], rate, null);
        return { url: window.SQ_INLINE_AUDIO[wid], source: 'inline-word' };
      } catch (e) {}
    }

    // 2b. Optional CDN / GitHub Pages word MP3 (Gemini Canvas streaming)
    const cdnBase = (window.SQ_AUDIO_CDN_BASE || '').replace(/\/+$/, '');
    if (cdnBase) {
      try {
        const cdnWordUrl = `${cdnBase}/words/${wid}.mp3`;
        await playUrlOnElement(wid, cdnWordUrl, rate, null);
        return { url: cdnWordUrl, source: 'cdn-word' };
      } catch (e) {}
    }

    // 3. Local pre-generated Neural word MP3 (shareable folder / GitHub Pages)
    if (useLocalAudio) {
      const subId = localStorage.getItem('sq_active_subject') || 'la-4ge';
      for (const localUrl of [`./audio/${subId}/words/${wid}.mp3`, `./audio/words/${wid}.mp3`, `./audio/${wid}.wav`]) {
        try {
          await playUrlOnElement(wid, localUrl, rate, null);
          return { url: localUrl, source: 'local-word' };
        } catch (e) {}
      }
    }

    return playSmartAudio(wid, word, rate, null, lang);
  }

  return {
    setUseLocalAudio,
    getCache,
    slugId,
    getGeminiConfig,
    setGeminiConfig,
    getMwConfig,
    setMwConfig,
    detectWorkingMwType,
    fetchMwAudioUrl,
    getMwLoadedCount,
    preloadDictionaryVoices,
    stop,
    togglePause,
    fetchGeminiWav,
    speakWebSpeech,
    playGeminiVoice,
    playSmartAudio,
    speakWord
  };
})();
