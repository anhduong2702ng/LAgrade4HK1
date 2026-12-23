/**
 * Study Quest Studio — Pure-JS ZIP Builder & Audio Pack Exporter
 */
window.SQExporter = (() => {
  const CRC_TABLE = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    CRC_TABLE[n] = c >>> 0;
  }

  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function buildZip(files) {
    const enc = new TextEncoder();
    const locals = [], centrals = [];
    let offset = 0;
    for (const f of files) {
      const nameB = enc.encode(f.name);
      const data = f.bytes;
      const crc = crc32(data);
      const lh = new Uint8Array(30 + nameB.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true);
      lv.setUint32(14, crc, true); lv.setUint32(18, data.length, true); lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameB.length, true);
      lh.set(nameB, 30);
      locals.push(lh, data);

      const ch = new Uint8Array(46 + nameB.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
      cv.setUint32(16, crc, true); cv.setUint32(20, data.length, true); cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameB.length, true); cv.setUint32(42, offset, true);
      ch.set(nameB, 46);
      centrals.push(ch);
      offset += lh.length + data.length;
    }
    let cSize = 0;
    centrals.forEach(c => cSize += c.length);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true);
    ev.setUint32(12, cSize, true); ev.setUint32(16, offset, true);
    return new Blob([...locals, ...centrals, eocd], { type: 'application/zip' });
  }

  function triggerDownload(blob, filename) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function exportAudioPack(subject) {
    const key = document.getElementById('ghGeminiKey').value.trim() || localStorage.getItem('sq_gemini_key');
    if (!key) { alert('Vui lòng nhập Gemini API Key để tạo file nghe chuẩn .wav!'); return; }
    localStorage.setItem('sq_gemini_key', key);
    const voice = document.getElementById('ghVoice').value;
    const model = document.getElementById('ghModel').value;
    const statusEl = document.getElementById('ghStatus');
    const progFill = document.getElementById('ghProgFill');

    const tasks = [];
    if (document.getElementById('optAudioList')?.checked && subject.audioTasks?.listening) {
      subject.audioTasks.listening.forEach(t => tasks.push(t));
    }
    if (document.getElementById('optAudioPhonics')?.checked && subject.audioTasks?.keywords) {
      subject.audioTasks.keywords.forEach(w => tasks.push({ id: 'w_' + SQAudio.slugId(w), text: w }));
    }
    if (document.getElementById('optAudioWriting')?.checked && subject.audioTasks?.samples) {
      subject.audioTasks.samples.forEach(t => tasks.push(t));
    }
    if (document.getElementById('optAudioFlash')?.checked && subject.flashcards) {
      subject.flashcards.forEach(c => {
        const id = 'w_' + SQAudio.slugId(c.w);
        if (!tasks.some(t => t.id === id)) tasks.push({ id, text: c.w });
      });
    }

    if (!tasks.length) { alert('Môn học này chưa có mục âm thanh nào được chọn.'); return; }

    const zipFiles = [];
    const cache = SQAudio.getCache();
    let okCount = 0;

    for (let i = 0; i < tasks.length; i++) {
      const t = tasks[i];
      progFill.style.width = Math.round(((i + 1) / tasks.length) * 100) + '%';
      statusEl.textContent = `⏳ [${i + 1}/${tasks.length}] Đang tạo audio: ${t.id}.wav ...`;
      try {
        let bytes;
        if (cache[t.id]?.bytes) bytes = cache[t.id].bytes;
        else {
          bytes = await SQAudio.fetchGeminiWav(t.text, key, voice, model);
          const blob = new Blob([bytes], { type: 'audio/wav' });
          cache[t.id] = { url: URL.createObjectURL(blob), blob, bytes };
        }
        zipFiles.push({ name: `audio/${t.id}.wav`, bytes });
        okCount++;
      } catch (e) {
        statusEl.textContent = `⚠️ Bỏ qua ${t.id} (${e.message})`;
      }
      await new Promise(r => setTimeout(r, 220));
    }

    const enc = new TextEncoder();
    zipFiles.push({
      name: 'README-AUDIO.txt',
      bytes: enc.encode(`Copy thư mục audio/ vào cùng cấp với index.html trên GitHub Pages và đặt window.SQ_USE_LOCAL_AUDIO = true trong index.html.\nTổng số file audio: ${okCount}\n`)
    });
    statusEl.textContent = `📦 Đang nén ${okCount} file âm thanh...`;
    triggerDownload(buildZip(zipFiles), `${subject.id}-audio-pack.zip`);
    statusEl.textContent = `✅ Hoàn tất! Đã tải ${subject.id}-audio-pack.zip (${okCount} file .wav).`;
  }

  return { buildZip, triggerDownload, exportAudioPack };
})();
