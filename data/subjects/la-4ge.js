/**
 * Subject Pack: Language Arts Grade 4 (Newton 4GE — 1st End-of-Term Revision 2026–2027)
 * Source PDF: LA - Grade 4 (4GE) - E1 - REVISION - 2627.pdf (6 pages, 15 Exercises)
 * Units 1–3: Responding to Natural Disasters • What Helps an Animal Survive • Helping Your Community
 */
window.SQ_SUBJECTS = window.SQ_SUBJECTS || {};

window.SQ_SUBJECTS['la-4ge'] = {
  id: 'la-4ge',
  name: '📚 Language Arts 4GE (E1 Revision)',
  title: 'LA 4GE Revision Quest: Words, Grammar & Stories',
  subtitle: 'Newton 5 • Language Arts Grade 4 (4GE) • Units 1–3 End-of-Term 1 (2026–2027)',
  icon: '📚',
  lang: 'en-US',
  theme: { primary: '#2563eb', accent: '#7c3aed' },
  ranks: [
    { minXp: 0, label: '🌱 Word Apprentice' },
    { minXp: 300, label: '📖 Story Explorer' },
    { minXp: 600, label: '✍️ Grammar Knight' },
    { minXp: 1000, label: '🦉 Language Scholar' },
    { minXp: 1300, label: '👑 4GE LA Grandmaster' }
  ],
  tabs: {
    worksheet: '📝 1. Đề Cương & Quiz',
    knowledge: '💡 2. Kiến Thức',
    vocab: '📚 3. Kho Từ Vựng (80)',
    flashcards: '🃏 4. Flashcards (80 từ)',
    dict: '📖 5. Từ Điển',
    plan: '🚀 6. Lộ Trình 7 Ngày',
    report: '🏆 7. Báo Cáo & Sổ Lỗi'
  },
  assetsBase: './assets/la-4ge/',
  sections: [
    {
      id: 'phonics',
      navLabel: '🔊 I. Phonics',
      title: '🔊 I. PHONICS — Long/Short Vowels, Affixes & Soft c/g (Ex 1–4 • 46 câu)',
      type: 'questions',
      knowledgeShortcut: { kId: 'k-phonics-vowels', label: '📚 Mở Cẩm Nang Phonics' }
    },
    {
      id: 'vocab',
      navLabel: '🧩 II. Vocabulary',
      title: '🧩 II. VOCABULARY — Từ Vựng Units 1–3 (Ex 5–8 • 46 câu)',
      type: 'questions',
      knowledgeShortcut: { kId: 'k-vocab-u1', label: '📚 Mở Kho Từ Vựng' }
    },
    {
      id: 'grammar',
      navLabel: '📐 III. Grammar',
      title: '📐 III. GRAMMAR — Subjects, Sentences, Clauses & Run-Ons (Ex 9–13 • 34 câu)',
      type: 'questions',
      knowledgeShortcut: { kId: 'k-grammar-sp', label: '📚 Mở Ngữ Pháp' }
    },
    {
      id: 'reading',
      navLabel: '📖 IV. Reading',
      title: '📖 IV. READING — "Believe It or Not" (Ex 14 • 5 câu)',
      type: 'reading',
      knowledgeShortcut: { kId: 'k-reading-skills', label: '📚 Mẹo Đọc Hiểu' }
    },
    {
      id: 'writing',
      navLabel: '✍️ V. Writing',
      title: '✍️ V. WRITING — Informative Paragraph: A Holiday You Celebrate (Ex 15)',
      type: 'writing'
    },
    {
      id: 'bonus',
      navLabel: '🌟 Mở rộng LA4',
      title: '🌟 MỞ RỘNG NÂNG CAO — Vận Dụng Units 1–3 (10 câu)',
      type: 'questions'
    }
  ],

  readingPassages: [
    {
      id: 'p1',
      title: '🛸 Exercise 14: "Believe It or Not"',
      html: `
        <p>"What if I told you I wasn't really a teacher? You wouldn't believe me, would you? You might even think the heat was getting to me. After all, I've been at this school for nearly forty years. What else could I possibly be but a teacher? You'd be amazed if I told you."</p>
        <p>Mr. Conroy's brass-rimmed glasses glinted in the late afternoon sunlight. We'd been learning about grammar, a subject even Mr. Conroy had difficulty turning into fun. Now it looked like he was going to end class with one of his stories. Looking back, I think we learned as much from his stories as we did from the lessons themselves.</p>
        <p>"Being a schoolteacher was always just a way to win people's trust," he began. "But the truth of it is, I'm from a faraway planet that no Earth-person will ever see."</p>
        <p>"Why not?" asked Edwin Santos. Edwin always liked to demonstrate how attentive and curious he was.</p>
        <p>"Because it's invisible, of course," Mr. Conroy replied, as if the answer were obvious.</p>
        <p>"What's this planet of yours called?" Marianne Cheever called out from the back of the room. When something caught Marianne's interest, she could be very enthusiastic. Mr. Conroy put his hand to his face and coughed.</p>
        <p>"Come on, Mr. Conroy, tell us!" Marianne pleaded.</p>
        <p>"I just told you," he said. "But all right, I'll repeat it." He coughed again, louder this time.</p>
        <p>"How do you spell that?" I asked.</p>
        <p>"Sorry, Nina. It can't be spelled in any of Earth's alphabets," he replied.</p>
        <p>Suddenly everyone was asking questions at once. Mr. Conroy told us to ask one at a time. Parvez Shah got his question in first. "If you are from"—Parvez coughed—"why are you here?" Mr. Conroy perched on the corner of his desk. He told us about his planet, which was severely overcrowded. The scientists there were scanning the universe for planets with similar climates and environments. Finally, they saw the purest, bluest amethyst set on a chain of white gold. They sent an astronaut to investigate the planet—Mr. Conroy. He liked it. So he stayed, got a job, got married, and had a family.</p>
        <p>"But won't they come looking for you?" I asked.</p>
        <p>"No," he said. "In my last message home, I told them I'd crashed my ship, the air was poisonous, and Earth people were unfriendly. They won't expect me back."</p>
        <p>"Don't you miss your planet?" asked Edwin.</p>
        <p>"No," said Mr. Conroy. "I did at first, but on Earth the foods are so much tastier and the scenery is much nicer. Also, though it pains me to admit it, young people here are much, much more intellectually gifted than in"—he coughed.</p>
        <p>"I think this is a great big lie!" said Marianne.</p>
        <p>Mr. Conroy looked appalled. "A lie, Marianne?" he stammered. "I consider that somewhat harsh."</p>
        <p>Marianne reconsidered, "I meant a tall tale, a story."</p>
        <p>"Stories and lies are different," said Mr. Conroy. "Both are untrue. Stories entertain. Lies spread false information."</p>
        <p>Mr. Conroy turned to me. "By the way, Nina," he said, "I liked your story about how your dog ate your homework last night. It was very funny."</p>
        <p>"Thank you, Mr. Conroy," I said, blushing. "I'm glad you considered that a story."</p>
      `,
      questionSlice: [0, 5]
    }
  ],

  questions: {
    phonics: [
      // Exercise 1: Long vowels (16 words)
      {
        id: 'ph1_1',
        group: 'Exercise 1: Sort each word into the correct long vowel column (long a / long e / long i / long o).',
        type: 'mcq',
        q: '1. eight',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 0,
        k: 'k-phonics-vowels',
        exp: '<span class="u-mark">eigh</span>t /eɪt/ → cụm <b>eigh</b> tạo âm <b>long a</b>.'
      },
      {
        id: 'ph1_2',
        type: 'mcq',
        q: '2. claim',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 0,
        k: 'k-phonics-vowels',
        exp: 'cl<span class="u-mark">ai</span>m /kleɪm/ → cụm <b>ai</b> tạo âm <b>long a</b>.'
      },
      {
        id: 'ph1_3',
        type: 'mcq',
        q: '3. obey',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 0,
        k: 'k-phonics-vowels',
        exp: 'ob<span class="u-mark">ey</span> /oʊˈbeɪ/ → cụm <b>ey</b> ở âm tiết nhấn tạo âm <b>long a</b>.'
      },
      {
        id: 'ph1_4',
        type: 'mcq',
        q: '4. break',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 0,
        k: 'k-phonics-vowels',
        exp: 'br<span class="u-mark">ea</span>k /breɪk/ → cụm <b>ea</b> đọc là <b>long a</b> (ngoại lệ quen thuộc cùng <i>great, steak</i>).'
      },
      {
        id: 'ph1_5',
        type: 'mcq',
        q: '5. chief',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 1,
        k: 'k-phonics-vowels',
        exp: 'ch<span class="u-mark">ie</span>f /tʃiːf/ → cụm <b>ie</b> tạo âm <b>long e</b>.'
      },
      {
        id: 'ph1_6',
        type: 'mcq',
        q: '6. honey',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 1,
        k: 'k-phonics-vowels',
        exp: 'hon<span class="u-mark">ey</span> /ˈhʌni/ → đuôi <b>ey</b> không nhấn tạo âm <b>long e</b>.'
      },
      {
        id: 'ph1_7',
        type: 'mcq',
        q: '7. speech',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 1,
        k: 'k-phonics-vowels',
        exp: 'sp<span class="u-mark">ee</span>ch /spiːtʃ/ → cụm <b>ee</b> tạo âm <b>long e</b>.'
      },
      {
        id: 'ph1_8',
        type: 'mcq',
        q: '8. breathe',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 1,
        k: 'k-phonics-vowels',
        exp: 'br<span class="u-mark">ea</span>the /briːð/ → cụm <b>ea</b> tạo âm <b>long e</b>.'
      },
      {
        id: 'ph1_9',
        type: 'mcq',
        q: '9. sigh',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 2,
        k: 'k-phonics-vowels',
        exp: 's<span class="u-mark">igh</span> /saɪ/ → cụm <b>igh</b> (gh câm) tạo âm <b>long i</b>.'
      },
      {
        id: 'ph1_10',
        type: 'mcq',
        q: '10. slice',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 2,
        k: 'k-phonics-vowels',
        exp: 'sl<span class="u-mark">i</span>c<span class="u-mark">e</span> /slaɪs/ → mẫu <b>i_e</b> (silent e) tạo âm <b>long i</b>.'
      },
      {
        id: 'ph1_11',
        type: 'mcq',
        q: '11. shy',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 2,
        k: 'k-phonics-vowels',
        exp: 'sh<span class="u-mark">y</span> /ʃaɪ/ → chữ <b>y</b> ở cuối từ 1 âm tiết tạo âm <b>long i</b>.'
      },
      {
        id: 'ph1_12',
        type: 'mcq',
        q: '12. height',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 2,
        k: 'k-phonics-vowels',
        exp: 'h<span class="u-mark">eigh</span>t /haɪt/ → cụm <b>eigh</b> trong <i>height</i> đọc là <b>long i</b>.'
      },
      {
        id: 'ph1_13',
        type: 'mcq',
        q: '13. goal',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 3,
        k: 'k-phonics-vowels',
        exp: 'g<span class="u-mark">oa</span>l /ɡoʊl/ → cụm <b>oa</b> tạo âm <b>long o</b>.'
      },
      {
        id: 'ph1_14',
        type: 'mcq',
        q: '14. day',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 0,
        k: 'k-phonics-vowels',
        exp: 'd<span class="u-mark">ay</span> /deɪ/ → cụm <b>ay</b> ở cuối từ tạo âm <b>long a</b>.'
      },
      {
        id: 'ph1_15',
        type: 'mcq',
        q: '15. woe',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 3,
        k: 'k-phonics-vowels',
        exp: 'w<span class="u-mark">oe</span> /woʊ/ → cụm <b>oe</b> tạo âm <b>long o</b>.'
      },
      {
        id: 'ph1_16',
        type: 'mcq',
        q: '16. stove',
        opts: ['long a (/eɪ/)', 'long e (/iː/)', 'long i (/aɪ/)', 'long o (/oʊ/)'],
        ans: 3,
        k: 'k-phonics-vowels',
        exp: 'st<span class="u-mark">o</span>v<span class="u-mark">e</span> /stoʊv/ → mẫu <b>o_e</b> (silent e) tạo âm <b>long o</b>.'
      },

      // Exercise 2: Short vowels — Rhyming words (6 items)
      {
        id: 'ph2_1',
        group: 'Exercise 2: Short vowels. Choose the word that rhymes with the word in bold.',
        type: 'mcq',
        q: '1. <b>clock</b>',
        opts: ['deck', 'dock', 'poke'],
        ans: 1,
        k: 'k-phonics-vowels',
        exp: '<b>clock</b> /klɑːk/ vần với <b>dock</b> /dɑːk/ (cùng âm short o + /k/).'
      },
      {
        id: 'ph2_2',
        type: 'mcq',
        q: '2. <b>dash</b>',
        opts: ['cash', 'floss', 'cost'],
        ans: 0,
        k: 'k-phonics-vowels',
        exp: '<b>dash</b> /dæʃ/ vần với <b>cash</b> /kæʃ/ (cùng âm short a + /ʃ/).'
      },
      {
        id: 'ph2_3',
        type: 'mcq',
        q: '3. <b>pill</b>',
        opts: ['mile', 'mill', 'mall'],
        ans: 1,
        k: 'k-phonics-vowels',
        exp: '<b>pill</b> /pɪl/ vần với <b>mill</b> /mɪl/ (cùng âm short i + /l/).'
      },
      {
        id: 'ph2_4',
        type: 'mcq',
        q: '4. <b>trim</b>',
        opts: ['gym', 'groom', 'time'],
        ans: 0,
        k: 'k-phonics-vowels',
        exp: '<b>trim</b> /trɪm/ vần với <b>gym</b> /dʒɪm/ (chữ y đọc là short i /ɪ/ + /m/).'
      },
      {
        id: 'ph2_5',
        type: 'mcq',
        q: '5. <b>stand</b>',
        opts: ['bond', 'ban', 'band'],
        ans: 2,
        k: 'k-phonics-vowels',
        exp: '<b>stand</b> /stænd/ vần với <b>band</b> /bænd/ (cùng âm short a + /nd/).'
      },
      {
        id: 'ph2_6',
        type: 'mcq',
        q: '6. <b>health</b>',
        opts: ['wheat', 'wealth', 'weather'],
        ans: 1,
        k: 'k-phonics-vowels',
        exp: '<b>health</b> /helθ/ vần với <b>wealth</b> /welθ/ (cụm ea đọc là short e /e/ + /lθ/).'
      },

      // Exercise 3A: Prefixes and suffixes — Build the word (7 fill items)
      {
        id: 'ph3_w1',
        group: 'Exercise 3A: Prefixes and suffixes. Build the new word (Example: re + learn = relearn).',
        type: 'fill',
        q: '1. un + lock =',
        ans: ['unlock'],
        k: 'k-phonics-affixes',
        exp: '<b>un + lock = unlock</b> (mở khóa).'
      },
      {
        id: 'ph3_w2',
        type: 'fill',
        q: '2. pre + mix =',
        ans: ['premix'],
        k: 'k-phonics-affixes',
        exp: '<b>pre + mix = premix</b> (trộn sẵn trước).'
      },
      {
        id: 'ph3_w3',
        type: 'fill',
        q: '3. over + act =',
        ans: ['overact'],
        k: 'k-phonics-affixes',
        exp: '<b>over + act = overact</b> (diễn quá lố / làm quá mức).'
      },
      {
        id: 'ph3_w4',
        type: 'fill',
        q: '4. care + ful + ly =',
        ans: ['carefully'],
        k: 'k-phonics-affixes',
        exp: '<b>care + ful + ly = carefully</b> (một cách cẩn thận — chú ý có 2 chữ l: ful + ly).'
      },
      {
        id: 'ph3_w5',
        type: 'fill',
        q: '5. beauty + ful =',
        ans: ['beautiful'],
        k: 'k-phonics-affixes',
        exp: '<b>beauty + ful = beautiful</b> (đẹp — quy tắc đổi <b>y → i</b> trước khi thêm <b>-ful</b>).'
      },
      {
        id: 'ph3_w6',
        type: 'fill',
        q: '6. pain + less =',
        ans: ['painless'],
        k: 'k-phonics-affixes',
        exp: '<b>pain + less = painless</b> (không đau).'
      },
      {
        id: 'ph3_w7',
        type: 'fill',
        q: '7. dark + ness =',
        ans: ['darkness'],
        k: 'k-phonics-affixes',
        exp: '<b>dark + ness = darkness</b> (bóng tối / trạng thái tối).'
      },

      // Exercise 3B: Prefixes and suffixes — Meaning (7 MCQ items)
      {
        id: 'ph3_m1',
        group: 'Exercise 3B: Choose the correct meaning of each new word.',
        type: 'mcq',
        q: '1. What does <b>unlock</b> mean?',
        opts: ['to lock again', 'to open a lock / undo a lock', 'full of locks', 'before locking'],
        ans: 1,
        k: 'k-phonics-affixes',
        exp: 'Tiền tố <b>un-</b> = không / làm ngược lại → <b>unlock</b> = mở khóa (open a lock).'
      },
      {
        id: 'ph3_m2',
        type: 'mcq',
        q: '2. What does <b>premix</b> mean?',
        opts: ['to mix before / ahead of time', 'not mixed', 'to mix too much', 'without mixing'],
        ans: 0,
        k: 'k-phonics-affixes',
        exp: 'Tiền tố <b>pre-</b> = trước → <b>premix</b> = trộn trước (mix before).'
      },
      {
        id: 'ph3_m3',
        type: 'mcq',
        q: '3. What does <b>overact</b> mean?',
        opts: ['to act quietly', 'to act again', 'to act too much / exaggerate', 'not able to act'],
        ans: 2,
        k: 'k-phonics-affixes',
        exp: 'Tiền tố <b>over-</b> = quá mức → <b>overact</b> = diễn quá mức (act too much).'
      },
      {
        id: 'ph3_m4',
        type: 'mcq',
        q: '4. What does <b>carefully</b> mean?',
        opts: ['without care', 'in a careful way', 'to care again', 'not careful'],
        ans: 1,
        k: 'k-phonics-affixes',
        exp: 'Hậu tố <b>-ful</b> (đầy) + <b>-ly</b> (theo cách) → <b>carefully</b> = một cách cẩn thận (in a careful way).'
      },
      {
        id: 'ph3_m5',
        type: 'mcq',
        q: '5. What does <b>beautiful</b> mean?',
        opts: ['without beauty', 'full of beauty', 'before beauty', 'the opposite of beauty'],
        ans: 1,
        k: 'k-phonics-affixes',
        exp: 'Hậu tố <b>-ful</b> = đầy → <b>beautiful</b> = đầy vẻ đẹp (full of beauty).'
      },
      {
        id: 'ph3_m6',
        type: 'mcq',
        q: '6. What does <b>painless</b> mean?',
        opts: ['full of pain', 'very painful', 'without pain', 'in a painful way'],
        ans: 2,
        k: 'k-phonics-affixes',
        exp: 'Hậu tố <b>-less</b> = không có → <b>painless</b> = không đau (without pain).'
      },
      {
        id: 'ph3_m7',
        type: 'mcq',
        q: '7. What does <b>darkness</b> mean?',
        opts: ['the state of being dark', 'without dark', 'to make dark again', 'in a dark way'],
        ans: 0,
        k: 'k-phonics-affixes',
        exp: 'Hậu tố <b>-ness</b> tạo danh từ chỉ trạng thái → <b>darkness</b> = trạng thái tối / bóng tối (state of being dark).'
      },

      // Exercise 4: Soft c and soft g (10 words)
      {
        id: 'ph4_1',
        group: 'Exercise 4: Soft c /s/ and soft g /j/. Sort each word into the correct group.',
        type: 'mcq',
        q: '1. circus',
        opts: ['soft c /s/', 'soft g /j/'],
        ans: 0,
        k: 'k-phonics-softcg',
        exp: '<span class="u-mark">c</span>ircus /ˈsɜːrkəs/ → chữ <b>c</b> đứng trước <b>i</b> đọc là <b>soft c /s/</b>.'
      },
      {
        id: 'ph4_2',
        type: 'mcq',
        q: '2. police',
        opts: ['soft c /s/', 'soft g /j/'],
        ans: 0,
        k: 'k-phonics-softcg',
        exp: 'poli<span class="u-mark">c</span>e /pəˈliːs/ → chữ <b>c</b> đứng trước <b>e</b> đọc là <b>soft c /s/</b>.'
      },
      {
        id: 'ph4_3',
        type: 'mcq',
        q: '3. spice',
        opts: ['soft c /s/', 'soft g /j/'],
        ans: 0,
        k: 'k-phonics-softcg',
        exp: 'spi<span class="u-mark">c</span>e /spaɪs/ → chữ <b>c</b> đứng trước <b>e</b> đọc là <b>soft c /s/</b>.'
      },
      {
        id: 'ph4_4',
        type: 'mcq',
        q: '4. cement',
        opts: ['soft c /s/', 'soft g /j/'],
        ans: 0,
        k: 'k-phonics-softcg',
        exp: '<span class="u-mark">c</span>ement /sɪˈment/ → chữ <b>c</b> đứng trước <b>e</b> đọc là <b>soft c /s/</b>.'
      },
      {
        id: 'ph4_5',
        type: 'mcq',
        q: '5. ounce',
        opts: ['soft c /s/', 'soft g /j/'],
        ans: 0,
        k: 'k-phonics-softcg',
        exp: 'oun<span class="u-mark">c</span>e /aʊns/ → chữ <b>c</b> đứng trước <b>e</b> đọc là <b>soft c /s/</b>.'
      },
      {
        id: 'ph4_6',
        type: 'mcq',
        q: '6. orange',
        opts: ['soft c /s/', 'soft g /j/'],
        ans: 1,
        k: 'k-phonics-softcg',
        exp: 'oran<span class="u-mark">g</span>e /ˈɔːrɪndʒ/ → chữ <b>g</b> đứng trước <b>e</b> đọc là <b>soft g /dʒ/</b>.'
      },
      {
        id: 'ph4_7',
        type: 'mcq',
        q: '7. bridge',
        opts: ['soft c /s/', 'soft g /j/'],
        ans: 1,
        k: 'k-phonics-softcg',
        exp: 'brid<span class="u-mark">g</span>e /brɪdʒ/ → cụm <b>dge</b> (g trước e) đọc là <b>soft g /dʒ/</b>.'
      },
      {
        id: 'ph4_8',
        type: 'mcq',
        q: '8. germs',
        opts: ['soft c /s/', 'soft g /j/'],
        ans: 1,
        k: 'k-phonics-softcg',
        exp: '<span class="u-mark">g</span>erms /dʒɜːrmz/ → chữ <b>g</b> đứng trước <b>e</b> đọc là <b>soft g /dʒ/</b>.'
      },
      {
        id: 'ph4_9',
        type: 'mcq',
        q: '9. village',
        opts: ['soft c /s/', 'soft g /j/'],
        ans: 1,
        k: 'k-phonics-softcg',
        exp: 'villa<span class="u-mark">g</span>e /ˈvɪlɪdʒ/ → chữ <b>g</b> đứng trước <b>e</b> đọc là <b>soft g /dʒ/</b>.'
      },
      {
        id: 'ph4_10',
        type: 'mcq',
        q: '10. giraffe',
        opts: ['soft c /s/', 'soft g /j/'],
        ans: 1,
        k: 'k-phonics-softcg',
        exp: '<span class="u-mark">g</span>iraffe /dʒəˈræf/ → chữ <b>g</b> đứng trước <b>i</b> đọc là <b>soft g /dʒ/</b>.'
      }
    ],

    vocab: [
      // Exercise 5: Matching A–L with definitions 1–12 (12 fill items — accepts letter OR word)
      {
        id: 'v5_1',
        group: 'Exercise 5: Match each word (A–L) with the correct definition (1–12). Type the letter (A–L) or the word.<br/><div class="word-bank" style="margin-top:8px;margin-bottom:0;"><span class="wb-chip">A. alter</span><span class="wb-chip">B. hazard</span><span class="wb-chip">C. enterprise</span><span class="wb-chip">D. funds</span><span class="wb-chip">E. predator</span><span class="wb-chip">F. prey</span><span class="wb-chip">G. commotion</span><span class="wb-chip">H. specialty</span><span class="wb-chip">I. residents</span><span class="wb-chip">J. boycott</span><span class="wb-chip">K. agriculture</span><span class="wb-chip">L. inherit</span></div>',
        type: 'fill',
        q: '1. An animal that is hunted and eaten by another animal',
        ans: ['f', 'prey', 'f. prey'],
        k: 'k-vocab-u2',
        exp: '<b>F. prey</b> = con mồi (động vật bị săn và bị ăn thịt).'
      },
      {
        id: 'v5_2',
        type: 'fill',
        q: '2. People who live in a certain place',
        ans: ['i', 'residents', 'i. residents'],
        k: 'k-vocab-u3',
        exp: '<b>I. residents</b> = cư dân (những người sinh sống tại một nơi).'
      },
      {
        id: 'v5_3',
        type: 'fill',
        q: '3. To get something from your parents',
        ans: ['l', 'inherit', 'l. inherit'],
        k: 'k-vocab-u2',
        exp: '<b>L. inherit</b> = thừa hưởng / di truyền từ bố mẹ.'
      },
      {
        id: 'v5_4',
        type: 'fill',
        q: '4. A noisy, confused activity',
        ans: ['g', 'commotion', 'g. commotion'],
        k: 'k-vocab-u3',
        exp: '<b>G. commotion</b> = sự náo loạn, ồn ào hỗn loạn.'
      },
      {
        id: 'v5_5',
        type: 'fill',
        q: '5. To change something',
        ans: ['a', 'alter', 'a. alter'],
        k: 'k-vocab-u1',
        exp: '<b>A. alter</b> = thay đổi, biến đổi.'
      },
      {
        id: 'v5_6',
        type: 'fill',
        q: '6. Growing plants and raising animals for food',
        ans: ['k', 'agriculture', 'k. agriculture'],
        k: 'k-vocab-u3',
        exp: '<b>K. agriculture</b> = nông nghiệp (trồng trọt và chăn nuôi).'
      },
      {
        id: 'v5_7',
        type: 'fill',
        q: '7. Money that is saved or collected for a purpose',
        ans: ['d', 'funds', 'd. funds'],
        k: 'k-vocab-u3',
        exp: '<b>D. funds</b> = quỹ, nguồn tiền tiết kiệm hoặc quyên góp cho một mục đích.'
      },
      {
        id: 'v5_8',
        type: 'fill',
        q: '8. Something dangerous',
        ans: ['b', 'hazard', 'b. hazard'],
        k: 'k-vocab-u1',
        exp: '<b>B. hazard</b> = mối nguy hiểm, hiểm họa.'
      },
      {
        id: 'v5_9',
        type: 'fill',
        q: '9. An animal that hunts and eats other animals',
        ans: ['e', 'predator', 'e. predator'],
        k: 'k-vocab-u2',
        exp: '<b>E. predator</b> = động vật săn mồi.'
      },
      {
        id: 'v5_10',
        type: 'fill',
        q: '10. To refuse to buy or use something to make a change',
        ans: ['j', 'boycott', 'j. boycott'],
        k: 'k-vocab-u3',
        exp: '<b>J. boycott</b> = tẩy chay (từ chối mua hoặc sử dụng để tạo ra thay đổi).'
      },
      {
        id: 'v5_11',
        type: 'fill',
        q: '11. A business or a new project',
        ans: ['c', 'enterprise', 'c. enterprise'],
        k: 'k-vocab-u3',
        exp: '<b>C. enterprise</b> = doanh nghiệp, dự án kinh doanh mới.'
      },
      {
        id: 'v5_12',
        type: 'fill',
        q: '12. Something a person is very good at or known for',
        ans: ['h', 'specialty', 'h. specialty'],
        k: 'k-vocab-u3',
        exp: '<b>H. specialty</b> = sở trường, chuyên môn hoặc đặc sản nổi tiếng.'
      },

      // Exercise 6: Multiple Choice Questions (12 items)
      {
        id: 'v6_1',
        group: 'Exercise 6: Multiple Choice Questions. Choose the correct answer.',
        type: 'mcq',
        q: '1. <b>Severe</b> weather is…………….',
        opts: ['very mild', 'very strong or bad', 'sunny and warm', 'easy to predict'],
        ans: 1,
        k: 'k-vocab-u1',
        exp: '<b>severe</b> = khắc nghiệt, dữ dội (very strong or bad).'
      },
      {
        id: 'v6_2',
        type: 'mcq',
        q: '2. An <b>unpredictable</b> storm is …………….',
        opts: ['easy to plan for', 'hard to know about before it comes', 'very small', 'always at night'],
        ans: 1,
        k: 'k-vocab-u1',
        exp: '<b>unpredictable</b> = khó đoán trước (hard to know about before it comes).'
      },
      {
        id: 'v6_3',
        type: 'mcq',
        q: '3. Maya <b>hesitated</b> before she jumped. She …………….',
        opts: ['jumped quickly', 'paused because she was unsure', 'refused to jump', 'laughed loudly'],
        ans: 1,
        k: 'k-vocab-u3',
        exp: '<b>hesitated</b> = do dự, ngập ngừng (paused because she was unsure).'
      },
      {
        id: 'v6_4',
        type: 'mcq',
        q: '4. If you feel <b>humiliated</b>, you feel …………….',
        opts: ['proud', 'excited', 'very embarrassed', 'sleepy'],
        ans: 2,
        k: 'k-vocab-u3',
        exp: '<b>humiliated</b> = cảm thấy xấu hổ, bẽ mặt (very embarrassed).'
      },
      {
        id: 'v6_5',
        type: 'mcq',
        q: '5. An <b>innovative</b> idea is …………….',
        opts: ['old and boring', 'new and creative', 'dangerous', 'copied'],
        ans: 1,
        k: 'k-vocab-u3',
        exp: '<b>innovative</b> = sáng tạo, đổi mới (new and creative).'
      },
      {
        id: 'v6_6',
        type: 'mcq',
        q: '6. A morning <b>routine</b> is …………….',
        opts: ['something you do the same way every day', 'a holiday', 'a surprise', 'a long trip'],
        ans: 0,
        k: 'k-vocab-u3',
        exp: '<b>routine</b> = thói quen hằng ngày (something you do the same way every day).'
      },
      {
        id: 'v6_7',
        type: 'mcq',
        stack: true,
        q: '7. A <b>camouflaged</b> insect is …………….',
        opts: ['very loud', 'brightly coloured', 'hidden because it looks like its surroundings', 'asleep'],
        ans: 2,
        k: 'k-vocab-u2',
        exp: '<b>camouflaged</b> = ngụy trang (ẩn mình nhờ giống môi trường xung quanh).'
      },
      {
        id: 'v6_8',
        type: 'mcq',
        q: '8. When a cat <b>pounces</b>, it …………….',
        opts: ['sleeps', 'jumps on something quickly', 'cries', 'walks away'],
        ans: 1,
        k: 'k-vocab-u2',
        exp: '<b>pounces</b> = vồ lấy, nhảy chồm lên nhanh chóng (jumps on something quickly).'
      },
      {
        id: 'v6_9',
        type: 'mcq',
        q: '9. A <b>cranky</b> person is …………….',
        opts: ['cheerful', 'grumpy and easily annoyed', 'quiet and shy', 'very kind'],
        ans: 1,
        k: 'k-vocab-u2',
        exp: '<b>cranky</b> = cáu kỉnh, dễ bực mình (grumpy and easily annoyed).'
      },
      {
        id: 'v6_10',
        type: 'mcq',
        q: '10. Thin ice is <b>brittle</b>. This means it …………….',
        opts: ['breaks easily', 'is very thick', 'is warm', 'bends without breaking'],
        ans: 0,
        k: 'k-vocab-u2',
        exp: '<b>brittle</b> = giòn, dễ vỡ (breaks easily).'
      },
      {
        id: 'v6_11',
        type: 'mcq',
        q: '11. She walked <b>gingerly</b> on the broken glass. She walked …………….',
        opts: ['Quickly', 'very carefully', 'happily', 'loudly'],
        ans: 1,
        k: 'k-vocab-u3',
        exp: '<b>gingerly</b> = rất cẩn trọng, rón rén (very carefully).'
      },
      {
        id: 'v6_12',
        type: 'mcq',
        q: '12. Rain is <b>prevalent</b> in the rainy season. <i>Prevalent</i> means …………….',
        opts: ['rare', 'common', 'dangerous', 'cold'],
        ans: 1,
        k: 'k-vocab-u3',
        exp: '<b>prevalent</b> = phổ biến, thường xảy ra (common).'
      },

      // Exercise 7: Complete sentences with the word from the box (12 fill items)
      {
        id: 'v7_1',
        group: 'Exercise 7: Complete the sentences with the word from the box.<br/><div class="word-bank" style="margin-top:8px;margin-bottom:0;"><span class="wb-chip">collapse</span><span class="wb-chip">crisis</span><span class="wb-chip">advise</span><span class="wb-chip">inspiration</span><span class="wb-chip">compassionate</span><span class="wb-chip">process</span><span class="wb-chip">vibrations</span><span class="wb-chip">poisonous</span><span class="wb-chip">familiar</span><span class="wb-chip">creative</span><span class="wb-chip">organizations</span><span class="wb-chip">qualified</span></div>',
        type: 'fill',
        q: '1. The strong winds made the old bridge ____________.',
        ans: ['collapse'],
        k: 'k-vocab-u1',
        exp: '<b>collapse</b> = sụp đổ (gió mạnh làm cây cầu cũ bị sập).'
      },
      {
        id: 'v7_2',
        type: 'fill',
        q: '2. Rescue workers help people during a flood or other _______________.',
        ans: ['crisis'],
        k: 'k-vocab-u1',
        exp: '<b>crisis</b> = cuộc khủng hoảng, tình huống khẩn cấp.'
      },
      {
        id: 'v7_3',
        type: 'fill',
        q: '3. Can you _______________ me on which book to read next?',
        ans: ['advise'],
        k: 'k-vocab-u3',
        exp: '<b>advise</b> = khuyên bảo, tư vấn.'
      },
      {
        id: 'v7_4',
        type: 'fill',
        q: '4. My grandmother is my _____________ because she never gives up.',
        ans: ['inspiration'],
        k: 'k-vocab-u3',
        exp: '<b>inspiration</b> = nguồn cảm hứng.'
      },
      {
        id: 'v7_5',
        type: 'fill',
        q: '5. The _____________ nurse was very kind to the sick children.',
        ans: ['compassionate'],
        k: 'k-vocab-u3',
        exp: '<b>compassionate</b> = giàu lòng trắc ẩn, nhân hậu.'
      },
      {
        id: 'v7_6',
        type: 'fill',
        q: '6. Making paper is a long ______________ with many steps.',
        ans: ['process'],
        k: 'k-vocab-u3',
        exp: '<b>process</b> = quy trình, quá trình gồm nhiều bước.'
      },
      {
        id: 'v7_7',
        type: 'fill',
        q: '7. I could feel the _______________ of the drum in my chest.',
        ans: ['vibrations'],
        k: 'k-vocab-u2',
        exp: '<b>vibrations</b> = sự rung động (nhịp rung của tiếng trống).'
      },
      {
        id: 'v7_8',
        type: 'fill',
        q: '8. Do not touch that plant. It is ____________!',
        ans: ['poisonous'],
        k: 'k-vocab-u2',
        exp: '<b>poisonous</b> = có độc.'
      },
      {
        id: 'v7_9',
        type: 'fill',
        q: '9. This song sounds ____________. I think I have heard it before.',
        ans: ['familiar'],
        k: 'k-vocab-u2',
        exp: '<b>familiar</b> = quen thuộc.'
      },
      {
        id: 'v7_10',
        type: 'fill',
        q: '10. Nam is very ____________. He made a robot out of old boxes.',
        ans: ['creative'],
        k: 'k-vocab-u2',
        exp: '<b>creative</b> = sáng tạo.'
      },
      {
        id: 'v7_11',
        type: 'fill',
        q: '11. Many ____________ in our city help collect food for families.',
        ans: ['organizations', 'organisations'],
        k: 'k-vocab-u3',
        exp: '<b>organizations</b> = các tổ chức.'
      },
      {
        id: 'v7_12',
        type: 'fill',
        q: '12. Only a ____________ doctor can tell you which medicine to take.',
        ans: ['qualified'],
        k: 'k-vocab-u3',
        exp: '<b>qualified</b> = có trình độ chuyên môn, đủ tiêu chuẩn.'
      },

      // Exercise 8: Circle the word that best completes each sentence (10 MCQ items)
      {
        id: 'v8_1',
        group: 'Exercise 8: Choose the word that best completes each sentence.',
        type: 'mcq',
        q: '1. The flood caused great _________ in the village.',
        opts: ['destruction', 'routine', 'specialty'],
        ans: 0,
        k: 'k-vocab-u1',
        exp: '<b>destruction</b> = sự tàn phá (trận lũ gây ra sự tàn phá lớn).'
      },
      {
        id: 'v8_2',
        type: 'mcq',
        q: '2. A _________ number of students joined the club.',
        opts: ['substantial', 'brittle', 'cranky'],
        ans: 0,
        k: 'k-vocab-u1',
        exp: '<b>substantial</b> = đáng kể, số lượng lớn.'
      },
      {
        id: 'v8_3',
        type: 'mcq',
        q: '3. You are _________ for your own homework.',
        opts: ['accountable', 'camouflaged', 'prevalent'],
        ans: 0,
        k: 'k-vocab-u3',
        exp: '<b>accountable (for)</b> = chịu trách nhiệm về.'
      },
      {
        id: 'v8_4',
        type: 'mcq',
        q: '4. The lost puppy _________ looked for its owner.',
        opts: ['desperately', 'gingerly', 'uncomfortably'],
        ans: 0,
        k: 'k-vocab-u3',
        exp: '<b>desperately</b> = một cách tuyệt vọng, cuống cuồng.'
      },
      {
        id: 'v8_5',
        type: 'mcq',
        q: '5. Lan is an _________ student who always gets top marks.',
        opts: ['exceptional', 'poisonous', 'unpredictable'],
        ans: 0,
        k: 'k-vocab-u3',
        exp: '<b>exceptional</b> = xuất sắc, phi thường.'
      },
      {
        id: 'v8_6',
        type: 'mcq',
        q: '6. Building a new school is a big _________.',
        opts: ['undertaking', 'hazard', 'commotion'],
        ans: 0,
        k: 'k-vocab-u3',
        exp: '<b>undertaking</b> = một công việc / dự án lớn.'
      },
      {
        id: 'v8_7',
        type: 'mcq',
        q: '7. Water _________ slowly from the leaky tap.',
        opts: ['dribbles', 'pounces', 'inherits'],
        ans: 0,
        k: 'k-vocab-u2',
        exp: '<b>dribbles</b> = nhỏ giọt, chảy rỉ rả.'
      },
      {
        id: 'v8_8',
        type: 'mcq',
        q: '8. The owl has an _________ ability to see at night.',
        opts: ['extraordinary', 'annoyed', 'selfish'],
        ans: 0,
        k: 'k-vocab-u2',
        exp: '<b>extraordinary</b> = phi thường, đặc biệt.'
      },
      {
        id: 'v8_9',
        type: 'mcq',
        q: '9. My little sister was _________ when I took her toy.',
        opts: ['annoyed', 'mature', 'qualified'],
        ans: 0,
        k: 'k-vocab-u2',
        exp: '<b>annoyed</b> = bực mình, khó chịu.'
      },
      {
        id: 'v8_10',
        type: 'mcq',
        q: '10. Tom felt _________ because his kite would not fly.',
        opts: ['frustrated', 'creative', 'registered'],
        ans: 0,
        k: 'k-vocab-u3',
        exp: '<b>frustrated</b> = nản lòng, bực bội vì không làm được.'
      }
    ],

    grammar: [
      // Exercise 9: Subjects and Predicates (10 items)
      {
        id: 'g9_1',
        group: 'Exercise 9A: Subjects and Predicates — Write the SIMPLE SUBJECT on the line.',
        type: 'fill',
        q: '1. The young boy rode the bus to school.',
        ans: ['boy'],
        k: 'k-grammar-sp',
        exp: 'Complete subject: <i>The young boy</i> → Simple subject (danh từ chính): <b>boy</b>.'
      },
      {
        id: 'g9_2',
        type: 'fill',
        q: '2. The two playful children made up a new game.',
        ans: ['children'],
        k: 'k-grammar-sp',
        exp: 'Complete subject: <i>The two playful children</i> → Simple subject: <b>children</b>.'
      },
      {
        id: 'g9_3',
        type: 'fill',
        q: "3. Jan's friendly dog ran very fast.",
        ans: ['dog'],
        k: 'k-grammar-sp',
        exp: "Complete subject: <i>Jan's friendly dog</i> → Simple subject: <b>dog</b>."
      },
      {
        id: 'g9_4',
        group: 'Exercise 9B: Subjects and Predicates — Write the SIMPLE PREDICATE (main verb) on the line.',
        type: 'fill',
        q: '4. My brother Ken collects old stamps.',
        ans: ['collects'],
        k: 'k-grammar-sp',
        exp: 'Complete predicate: <i>collects old stamps</i> → Simple predicate (động từ chính): <b>collects</b>.'
      },
      {
        id: 'g9_5',
        type: 'fill',
        q: '5. Mom works hard all day.',
        ans: ['works'],
        k: 'k-grammar-sp',
        exp: 'Complete predicate: <i>works hard all day</i> → Simple predicate: <b>works</b>.'
      },
      {
        id: 'g9_6',
        type: 'fill',
        q: '6. The shy rabbit hopped away quickly.',
        ans: ['hopped'],
        k: 'k-grammar-sp',
        exp: 'Complete predicate: <i>hopped away quickly</i> → Simple predicate: <b>hopped</b>.'
      },
      {
        id: 'g9_7',
        group: 'Exercise 9C: Compound Subject (CS) or Compound Predicate (CP)?',
        type: 'mcq',
        q: '7. The cat and dog get along very well.',
        opts: ['CS (Compound Subject)', 'CP (Compound Predicate)'],
        ans: 0,
        k: 'k-grammar-sp',
        exp: '<span class="u-mark">The cat and dog</span> là <b>Compound Subject (CS)</b> — 2 chủ ngữ nối bằng <i>and</i>.'
      },
      {
        id: 'g9_8',
        type: 'mcq',
        q: '8. We could drive or walk to school.',
        opts: ['CS (Compound Subject)', 'CP (Compound Predicate)'],
        ans: 1,
        k: 'k-grammar-sp',
        exp: '<span class="u-mark">could drive or walk</span> là <b>Compound Predicate (CP)</b> — 2 động từ nối bằng <i>or</i>.'
      },
      {
        id: 'g9_9',
        type: 'mcq',
        q: '9. My little sisters whine, fuss, and cry at bedtime.',
        opts: ['CS (Compound Subject)', 'CP (Compound Predicate)'],
        ans: 1,
        k: 'k-grammar-sp',
        exp: '<span class="u-mark">whine, fuss, and cry</span> là <b>Compound Predicate (CP)</b> — 3 hành động của cùng 1 chủ ngữ.'
      },
      {
        id: 'g9_10',
        type: 'mcq',
        q: '10. Aunt Eileen and Uncle Will live down the block.',
        opts: ['CS (Compound Subject)', 'CP (Compound Predicate)'],
        ans: 0,
        k: 'k-grammar-sp',
        exp: '<span class="u-mark">Aunt Eileen and Uncle Will</span> là <b>Compound Subject (CS)</b>.'
      },

      // Exercise 10: Simple and Compound Sentences (8 items)
      {
        id: 'g10_1',
        group: 'Exercise 10A: Simple and Compound Sentences — Choose simple or compound.',
        type: 'mcq',
        q: "1. I wanted to go to the concert, but my parents wouldn't let me.",
        opts: ['simple', 'compound'],
        ans: 1,
        k: 'k-grammar-sentences',
        exp: '<b>compound</b> — gồm 2 mệnh đề độc lập nối bằng dấu phẩy + <b>but</b>.'
      },
      {
        id: 'g10_2',
        type: 'mcq',
        q: '2. Mrs. Gupta lives on a very busy road in the middle of the city.',
        opts: ['simple', 'compound'],
        ans: 0,
        k: 'k-grammar-sentences',
        exp: '<b>simple</b> — chỉ có 1 chủ ngữ (<i>Mrs. Gupta</i>) và 1 vị ngữ (<i>lives...</i>).'
      },
      {
        id: 'g10_3',
        type: 'mcq',
        q: '3. We left early, yet the traffic on the highway still made us late.',
        opts: ['simple', 'compound'],
        ans: 1,
        k: 'k-grammar-sentences',
        exp: '<b>compound</b> — gồm 2 mệnh đề độc lập nối bằng dấu phẩy + <b>yet</b>.'
      },
      {
        id: 'g10_4',
        type: 'mcq',
        q: '4. The balloon drifted up into the fluffy clouds above.',
        opts: ['simple', 'compound'],
        ans: 0,
        k: 'k-grammar-sentences',
        exp: '<b>simple</b> — chỉ có 1 mệnh đề độc lập duy nhất.'
      },
      {
        id: 'g10_5',
        group: 'Exercise 10B: Choose the coordinating conjunction that best completes each sentence.',
        type: 'mcq',
        q: '5. We can go to Florida for vacation, (or / nor) we can visit California.',
        opts: ['or', 'nor'],
        ans: 0,
        k: 'k-grammar-sentences',
        exp: 'Dùng <b>or</b> để đưa ra 2 lựa chọn (đi Florida hoặc đi California).'
      },
      {
        id: 'g10_6',
        type: 'mcq',
        q: '6. My sister asked me to go with her, (for / but) I did not want to.',
        opts: ['for', 'but'],
        ans: 1,
        k: 'k-grammar-sentences',
        exp: 'Dùng <b>but</b> để nối 2 ý trái ngược nhau.'
      },
      {
        id: 'g10_7',
        type: 'mcq',
        q: '7. The ostrich has feathers and wings, (yet / nor) this bird cannot fly.',
        opts: ['yet', 'nor'],
        ans: 0,
        k: 'k-grammar-sentences',
        exp: 'Dùng <b>yet</b> (nhưng / tuy nhiên) để nêu sự tương phản bất ngờ.'
      },
      {
        id: 'g10_8',
        type: 'mcq',
        q: '8. Haley is good at math, (but / for) Raul is better at science.',
        opts: ['but', 'for'],
        ans: 0,
        k: 'k-grammar-sentences',
        exp: 'Dùng <b>but</b> để so sánh sự khác biệt giữa Haley và Raul.'
      },

      // Exercise 11: Clauses and Complex Sentences (10 items)
      {
        id: 'g11_1',
        group: 'Exercise 11A: Clauses — Choose I (Independent Clause) or D (Dependent Clause).',
        type: 'mcq',
        q: '1. She got a perfect score.',
        opts: ['I (Independent Clause)', 'D (Dependent Clause)'],
        ans: 0,
        k: 'k-grammar-sentences',
        exp: '<b>I (Independent Clause)</b> — diễn đạt một ý trọn vẹn, có thể đứng một mình thành câu.'
      },
      {
        id: 'g11_2',
        type: 'mcq',
        q: '2. Because she was so smart.',
        opts: ['I (Independent Clause)', 'D (Dependent Clause)'],
        ans: 1,
        k: 'k-grammar-sentences',
        exp: '<b>D (Dependent Clause)</b> — bắt đầu bằng liên từ phụ thuộc <span class="u-mark">Because</span>, chưa đủ ý.'
      },
      {
        id: 'g11_3',
        type: 'mcq',
        q: '3. When it was time to go.',
        opts: ['I (Independent Clause)', 'D (Dependent Clause)'],
        ans: 1,
        k: 'k-grammar-sentences',
        exp: '<b>D (Dependent Clause)</b> — bắt đầu bằng liên từ phụ thuộc <span class="u-mark">When</span>, chưa đủ ý.'
      },
      {
        id: 'g11_4',
        type: 'mcq',
        q: '4. The school bell rang.',
        opts: ['I (Independent Clause)', 'D (Dependent Clause)'],
        ans: 0,
        k: 'k-grammar-sentences',
        exp: '<b>I (Independent Clause)</b> — đủ chủ ngữ, vị ngữ và trọn vẹn nghĩa.'
      },
      {
        id: 'g11_5',
        type: 'mcq',
        q: '5. Before I could ask.',
        opts: ['I (Independent Clause)', 'D (Dependent Clause)'],
        ans: 1,
        k: 'k-grammar-sentences',
        exp: '<b>D (Dependent Clause)</b> — bắt đầu bằng liên từ phụ thuộc <span class="u-mark">Before</span>, chưa đủ ý.'
      },
      {
        id: 'g11_6',
        type: 'mcq',
        q: '6. I felt very sleepy.',
        opts: ['I (Independent Clause)', 'D (Dependent Clause)'],
        ans: 0,
        k: 'k-grammar-sentences',
        exp: '<b>I (Independent Clause)</b> — câu hoàn chỉnh, đứng độc lập được.'
      },
      {
        id: 'g11_7',
        group: 'Exercise 11B: Identify the relative word as a RELATIVE PRONOUN or RELATIVE ADVERB.',
        type: 'mcq',
        q: '7. I remember the day <span class="u-mark">when</span> we first met.',
        opts: ['relative pronoun', 'relative adverb'],
        ans: 1,
        k: 'k-grammar-sentences',
        exp: '<b>when</b> là <b>relative adverb</b> (trạng từ quan hệ chỉ thời gian).'
      },
      {
        id: 'g11_8',
        type: 'mcq',
        q: '8. This is Harry, <span class="u-mark">whom</span> I met yesterday.',
        opts: ['relative pronoun', 'relative adverb'],
        ans: 0,
        k: 'k-grammar-sentences',
        exp: '<b>whom</b> là <b>relative pronoun</b> (đại từ quan hệ thay cho tân ngữ chỉ người).'
      },
      {
        id: 'g11_9',
        type: 'mcq',
        q: '9. This is the place <span class="u-mark">where</span> we had lunch.',
        opts: ['relative pronoun', 'relative adverb'],
        ans: 1,
        k: 'k-grammar-sentences',
        exp: '<b>where</b> là <b>relative adverb</b> (trạng từ quan hệ chỉ nơi chốn).'
      },
      {
        id: 'g11_10',
        type: 'mcq',
        q: "10. I fixed the lock, <span class=\"u-mark\">which</span> wasn't easy!",
        opts: ['relative pronoun', 'relative adverb'],
        ans: 0,
        k: 'k-grammar-sentences',
        exp: '<b>which</b> là <b>relative pronoun</b> (đại từ quan hệ chỉ vật / cả mệnh đề trước).'
      },

      // Exercise 12: Run-On Sentences (3 keyword items)
      {
        id: 'g12_1',
        group: 'Exercise 12: Run-On Sentences. Correct each run-on sentence or comma splice (use a period, semicolon, or comma + conjunction).',
        type: 'keyword',
        q: '1. We have a new car it is bright red.',
        keys: ['car. it is', 'car, and it is', 'car; it is'],
        sample: 'We have a new car. It is bright red. (hoặc: We have a new car, and it is bright red.)',
        k: 'k-grammar-runon',
        exp: 'Tách thành 2 câu bằng dấu chấm (<b>car. It is</b>) hoặc nối bằng <b>, and</b> / dấu chấm phẩy (<b>;</b>).'
      },
      {
        id: 'g12_2',
        type: 'keyword',
        q: '2. I must hurry up, the store will close shortly.',
        keys: ['up. the store', 'up; the store', 'up because the store', 'up, because the store', 'up, for the store', 'up, since the store', 'up, or the store'],
        sample: 'I must hurry up. The store will close shortly. (hoặc: I must hurry up because the store will close shortly.)',
        k: 'k-grammar-runon',
        exp: 'Lỗi <b>comma splice</b> (nối 2 mệnh đề chỉ bằng dấu phẩy). Sửa bằng dấu chấm, dấu chấm phẩy, hoặc thêm <b>because / for</b>.'
      },
      {
        id: 'g12_3',
        type: 'keyword',
        q: '3. The dog ran to meet its owner it was happy to see him.',
        keys: ['owner. it was', 'owner; it was', 'owner, and it was', 'owner because it was', 'owner, for it was'],
        sample: 'The dog ran to meet its owner. It was happy to see him. (hoặc: The dog ran to meet its owner because it was happy to see him.)',
        k: 'k-grammar-runon',
        exp: 'Tách thành 2 câu bằng dấu chấm (<b>owner. It was</b>) hoặc nối bằng <b>, and</b> / <b>because</b>.'
      },

      // Exercise 13: Combining Sentences using "and" (3 fill items)
      {
        id: 'g13_1',
        group: 'Exercise 13: Combining Sentences. Combine each pair of sentences using <b>and</b>.',
        type: 'fill',
        q: '1. Kelsey goes to summer camp. Alvin goes to summer camp.',
        ans: [
          'Kelsey and Alvin go to summer camp.',
          'Kelsey and Alvin go to summer camp',
          'Alvin and Kelsey go to summer camp.',
          'Alvin and Kelsey go to summer camp'
        ],
        k: 'k-grammar-runon',
        exp: 'Gộp thành chủ ngữ ghép <b>Kelsey and Alvin</b> → động từ chia số nhiều: <b>go</b> (<i>Kelsey and Alvin go to summer camp.</i>).'
      },
      {
        id: 'g13_2',
        type: 'fill',
        q: '2. The rabbit hides under a bush. The squirrel hides under a bush.',
        ans: [
          'The rabbit and the squirrel hide under a bush.',
          'The rabbit and the squirrel hide under a bush',
          'The rabbit and squirrel hide under a bush.',
          'The rabbit and squirrel hide under a bush',
          'The squirrel and the rabbit hide under a bush.',
          'The squirrel and the rabbit hide under a bush'
        ],
        k: 'k-grammar-runon',
        exp: 'Gộp thành chủ ngữ ghép <b>The rabbit and the squirrel</b> → động từ chia số nhiều: <b>hide</b>.'
      },
      {
        id: 'g13_3',
        type: 'fill',
        q: '3. I am a student. I am a volunteer.',
        ans: [
          'I am a student and a volunteer.',
          'I am a student and a volunteer',
          'I am a student and volunteer.',
          'I am a student and volunteer',
          'I am a volunteer and a student.',
          'I am a volunteer and a student'
        ],
        k: 'k-grammar-runon',
        exp: 'Cùng chủ ngữ <i>I am</i> → gộp 2 danh từ bằng <b>and</b>: <i>I am a student and a volunteer.</i>'
      }
    ],

    reading: [
      {
        id: 'r14_1',
        group: 'Exercise 14: Choose the correct answer based on "Believe It or Not."',
        type: 'mcq',
        q: '1. "They sent an astronaut to investigate the planet." The root <i>astro</i> means "star." This tells you that astronauts are involved with………..',
        opts: ['movie stars', 'teaching science', 'traveling through space', 'visiting foreign countries'],
        ans: 2,
        k: 'k-reading-skills',
        exp: 'Gốc từ <b>astro</b> = ngôi sao / vũ trụ → <b>astronaut</b> là phi hành gia du hành trong không gian (<b>traveling through space</b>).'
      },
      {
        id: 'r14_2',
        type: 'mcq',
        q: '2. Which word BEST describes Nina at the end of the passage?',
        opts: ['amused', 'embarrassed', 'relieved', 'proud'],
        ans: 1,
        k: 'k-reading-skills',
        exp: 'Chi tiết cuối bài: <i>"Thank you, Mr. Conroy," I said, <b>blushing</b></i> (đỏ mặt khi bị thầy nhắc khéo chuyện bịa chó ăn mất bài tập) → <b>embarrassed</b> (ngượng ngùng/xấu hổ).'
      },
      {
        id: 'r14_3',
        type: 'mcq',
        stack: true,
        q: '3. What is the theme of this passage?',
        opts: [
          'People from other planets do not feel welcome on Earth.',
          'We should always tell the truth, whatever the cost.',
          'Most of what we learn comes from reading books.',
          'Stories can be used to teach important lessons.'
        ],
        ans: 3,
        k: 'k-reading-skills',
        exp: 'Dẫn chứng: <i>"Looking back, I think we learned as much from his stories as we did from the lessons themselves."</i> Thầy Conroy dùng câu chuyện để dạy bài học về sự khác biệt giữa truyện kể và lời nói dối.'
      },
      {
        id: 'r14_4',
        type: 'mcq',
        q: '4. Who is the narrator of this passage?',
        opts: ['Nina', 'Marianne', 'Mr. Conroy', 'an outside observer'],
        ans: 0,
        k: 'k-reading-skills',
        exp: 'Người kể chuyện xưng <b>I</b> và được thầy gọi tên trực tiếp: <i>"Sorry, Nina."</i> và <i>"By the way, Nina..."</i> → <b>Nina</b>.'
      },
      {
        id: 'r14_5',
        type: 'mcq',
        stack: true,
        q: '5. What happens AFTER Mr. Conroy says he is from another planet but BEFORE Marianne says it is a lie?',
        opts: [
          'The students learn about grammar.',
          'Mr. Conroy says he is not really a teacher.',
          'Nina asks him how to spell the name of his planet.',
          'He explains the difference between a story and a lie.'
        ],
        ans: 2,
        k: 'k-reading-skills',
        exp: 'Trình tự sự kiện: (1) Học ngữ pháp → (2) Thầy nói không phải giáo viên → (3) Thầy nói đến từ hành tinh khác → <b>(4) Nina hỏi cách đánh vần tên hành tinh</b> → (5) Marianne bảo đó là lời nói dối → (6) Thầy giải thích story vs. lie.'
      }
    ],

    bonus: [
      {
        id: 'b1',
        group: '🌟 Bonus Challenge — Units 1–3 Phonics, Vocabulary & Grammar Mastery (10 câu)',
        type: 'mcq',
        q: '1. Which word has the SAME long vowel sound as <b>height</b>?',
        opts: ['eight', 'sigh', 'chief', 'obey'],
        ans: 1,
        k: 'k-phonics-vowels',
        exp: '<b>height</b> /haɪt/ và <b>sigh</b> /saɪ/ đều có âm <b>long i /aɪ/</b> (còn <i>eight, obey</i> là long a; <i>chief</i> là long e).'
      },
      {
        id: 'b2',
        type: 'mcq',
        q: '2. Which word has a <b>soft g /j/</b> sound?',
        opts: ['goal', 'garden', 'giraffe', 'guest'],
        ans: 2,
        k: 'k-phonics-softcg',
        exp: '<b>giraffe</b> /dʒəˈræf/ có chữ <b>g</b> đứng trước <b>i</b> → phát âm là <b>soft g /dʒ/</b>.'
      },
      {
        id: 'b3',
        type: 'mcq',
        q: '3. Which word means "without fear"?',
        opts: ['fearful', 'fearless', 'prefear', 'unfear'],
        ans: 1,
        k: 'k-phonics-affixes',
        exp: 'Hậu tố <b>-less</b> nghĩa là "không có" → <b>fearless</b> = không sợ hãi.'
      },
      {
        id: 'b4',
        type: 'mcq',
        q: '4. A chameleon blends in with green leaves to hide from a _________.',
        opts: ['predator', 'enterprise', 'agriculture', 'specialty'],
        ans: 0,
        k: 'k-vocab-u2',
        exp: 'Tắc kè hoa ngụy trang để trốn khỏi <b>predator</b> (động vật săn mồi).'
      },
      {
        id: 'b5',
        type: 'mcq',
        q: '5. After the earthquake, local _________ raised _________ to rebuild homes.',
        opts: ['hazards / prey', 'organizations / funds', 'vibrations / routines', 'commotions / crises'],
        ans: 1,
        k: 'k-vocab-u3',
        exp: '<b>organizations</b> (các tổ chức) quyên góp <b>funds</b> (nguồn quỹ) để xây lại nhà.'
      },
      {
        id: 'b6',
        type: 'mcq',
        q: '6. What is the <b>simple predicate</b> in: "The brave firefighters rescued the puppy quickly."?',
        opts: ['firefighters', 'brave firefighters', 'rescued', 'rescued the puppy quickly'],
        ans: 2,
        k: 'k-grammar-sp',
        exp: '<b>rescued</b> là động từ chính (simple predicate); <i>rescued the puppy quickly</i> là complete predicate.'
      },
      {
        id: 'b7',
        type: 'mcq',
        q: '7. Which sentence is a <b>compound sentence</b>?',
        opts: [
          'Liam and Mia planted trees in the park.',
          'Because it rained, we stayed inside.',
          'The storm was severe, so the school closed early.',
          'The tiny frog jumped into the cool pond.'
        ],
        ans: 2,
        stack: true,
        k: 'k-grammar-sentences',
        exp: 'Câu C gồm 2 mệnh đề độc lập nối bằng dấu phẩy + liên từ <b>so</b> (FANBOYS) → <b>compound sentence</b>.'
      },
      {
        id: 'b8',
        type: 'mcq',
        q: '8. Which word in "That is the library <b>where</b> I volunteer." is a <b>relative adverb</b>?',
        opts: ['That', 'library', 'where', 'volunteer'],
        ans: 2,
        k: 'k-grammar-sentences',
        exp: '<b>where</b> là trạng từ quan hệ (relative adverb) chỉ nơi chốn.'
      },
      {
        id: 'b9',
        type: 'mcq',
        stack: true,
        q: '9. Which sentence correctly fixes the run-on: "The wind blew hard the branches snapped."?',
        opts: [
          'The wind blew hard, the branches snapped.',
          'The wind blew hard, and the branches snapped.',
          'The wind blew hard the branches, snapped.',
          'The wind blew, hard and the branches snapped.'
        ],
        ans: 1,
        k: 'k-grammar-runon',
        exp: 'Nối 2 mệnh đề độc lập bằng dấu phẩy + liên từ đẳng lập <b>, and</b> (câu A vẫn là lỗi comma splice).'
      },
      {
        id: 'b10',
        type: 'mcq',
        q: '10. Combine correctly with <b>and</b>: "Maya reads mysteries. Leo reads mysteries."',
        opts: [
          'Maya and Leo reads mysteries.',
          'Maya and Leo read mysteries.',
          'Maya reads and Leo mysteries.',
          'Maya, Leo read mysteries.'
        ],
        ans: 1,
        stack: true,
        k: 'k-grammar-runon',
        exp: 'Chủ ngữ ghép <b>Maya and Leo</b> là số nhiều → động từ phải chia là <b>read</b> (không có -s).'
      }
    ]
  },

  writing: [
  {
    "id": "w1",
    "title": "Exercise 15: Informative Paragraph — A Holiday You Celebrate",
    "prompt": "Every holiday has special meaning, but different families may celebrate holidays in different ways. Think of a holiday that you celebrate (for example, Tet). Write a paragraph (90–120 words) to give information about the holiday you chose. Explain the history of the holiday. Then describe what happens on this holiday and how you celebrate it.",
    "ideas": [
      {
        "id": "tet",
        "tabLabel": "🧧 1. Tet (Lunar New Year)",
        "shortName": "Tet (Vietnamese Lunar New Year)",
        "parts": [
          {
            "title": "1. TOPIC — Clear Topic Sentence",
            "titleVi": "Câu chủ đề nêu rõ tên ngày lễ, thời điểm và ý nghĩa lớn nhất",
            "think": "How can you introduce Tet clearly so any reader immediately knows what it is and when it happens?",
            "thinkVi": "Làm sao giới thiệu Tết thật rõ ràng để người đọc biết ngay đây là lễ gì và diễn ra khi nào?",
            "rawIdea": "Tet = Vietnamese Lunar New Year, biggest holiday, late Jan or Feb",
            "vocab": [
              {
                "w": "lunar",
                "en": "following the moon's cycle",
                "m": "âm lịch"
              },
              {
                "w": "celebration",
                "en": "a joyful special event",
                "m": "dịp lễ kỷ niệm"
              },
              {
                "w": "important",
                "en": "having great value",
                "m": "quan trọng"
              }
            ],
            "frames": [
              "Tet, or Vietnamese Lunar New Year, is the most important holiday in Vietnam, taking place in...",
              "Every year in late January or February, people across Vietnam celebrate..."
            ],
            "sentences": [
              "Tet, or Vietnamese Lunar New Year, is the most important traditional holiday in Vietnam, celebrated each year in late January or February."
            ]
          },
          {
            "title": "2. HISTORY — Real Historical Fact",
            "titleVi": "Nêu nguồn gốc lịch sử thật: gắn với nông nghiệp lúa nước & tưởng nhớ tổ tiên",
            "think": "Why did Vietnamese people begin celebrating Tet thousands of years ago?",
            "thinkVi": "Vì sao người Việt bắt đầu đón Tết từ hàng nghìn năm trước?",
            "rawIdea": "thousands of years old -> lunar calendar & wet-rice farming -> welcome spring & honor ancestors",
            "vocab": [
              {
                "w": "ancestors",
                "en": "family members from long ago",
                "m": "tổ tiên"
              },
              {
                "w": "harvest",
                "en": "gathering ripe crops",
                "m": "vụ mùa thu hoạch"
              },
              {
                "w": "origin",
                "en": "the beginning of something",
                "m": "nguồn gốc"
              }
            ],
            "frames": [
              "This holiday has been celebrated for thousands of years, beginning when...",
              "Its history goes back thousands of years to when Vietnamese farmers..."
            ],
            "sentences": [
              "This holiday began thousands of years ago as a way for wet-rice farmers to welcome the spring planting season and honor their ancestors."
            ]
          },
          {
            "title": "3. DETAILS — Traditions & Facts",
            "titleVi": "Mô tả phong tục cụ thể (dọn nhà, hoa đào/mai, bánh chưng) kèm từ nối thông tin",
            "think": "What specific traditions happen during Tet, and what does banh chung symbolize?",
            "thinkVi": "Những phong tục cụ thể nào diễn ra dịp Tết và bánh chưng tượng trưng cho điều gì?",
            "rawIdea": "clean homes + peach/apricot blossoms + square banh chung = Earth & gratitude + lucky money",
            "vocab": [
              {
                "w": "symbolize",
                "en": "stand for an idea",
                "m": "tượng trưng cho"
              },
              {
                "w": "blossoms",
                "en": "spring tree flowers",
                "m": "hoa nở mùa xuân"
              },
              {
                "w": "gratitude",
                "en": "feeling thankful",
                "m": "lòng biết ơn"
              }
            ],
            "frames": [
              "Before Tet arrives, families clean their homes and decorate them with...",
              "For example, people make square banh chung, which symbolizes..."
            ],
            "sentences": [
              "Before Tet arrives, families clean their homes to sweep away bad luck and decorate with bright peach or apricot blossoms. For example, people prepare square banh chung, a sticky rice cake that symbolizes the Earth and shows gratitude to ancestors."
            ]
          },
          {
            "title": "4. MY FAMILY — How I Celebrate",
            "titleVi": "Ví dụ thực tế về cách gia đình con đón Tết",
            "think": "What real tradition does your own family do together on New Year's Eve or New Year's Day?",
            "thinkVi": "Gia đình con thực sự làm gì cùng nhau vào đêm Giao thừa hoặc mùng 1?",
            "rawIdea": "reunion dinner on New Year's Eve + visit grandparents + red envelopes + wish health",
            "vocab": [
              {
                "w": "reunion",
                "en": "coming back together",
                "m": "đoàn tụ"
              },
              {
                "w": "envelopes",
                "en": "folded paper pockets",
                "m": "phong bao lì xì"
              },
              {
                "w": "relatives",
                "en": "extended family members",
                "m": "họ hàng"
              }
            ],
            "frames": [
              "In my family, we celebrate by gathering for...",
              "On the first morning of Tet, my parents and I visit..."
            ],
            "sentences": [
              "In my family, we gather for a warm reunion dinner on New Year's Eve, and the next morning we visit my grandparents to wish them good health and receive lucky money in red envelopes."
            ]
          },
          {
            "title": "5. CONCLUDE — Concluding Statement",
            "titleVi": "Câu kết khẳng định ý nghĩa của Tết, liên kết về câu chủ đề",
            "think": "What big idea about Tet's meaning should stay in the reader's mind?",
            "thinkVi": "Ý nghĩa lớn nhất của ngày Tết mà con muốn đọng lại cho người đọc là gì?",
            "rawIdea": "Tet is more than a new year -> time for family love, gratitude, and fresh beginnings",
            "vocab": [
              {
                "w": "meaningful",
                "en": "full of deep value",
                "m": "ý nghĩa"
              },
              {
                "w": "heritage",
                "en": "valued cultural traditions",
                "m": "di sản văn hóa"
              }
            ],
            "frames": [
              "Because of these meaningful customs, Tet remains a special time for...",
              "Through its rich traditions, Tet brings families together and..."
            ],
            "sentences": [
              "Through these rich customs, Tet brings families closer together and marks a hopeful fresh start for the new year."
            ]
          }
        ],
        "reusableStructures": [
          {
            "pattern": "[Holiday], or [English name], is [clear definition], celebrated each year in [time].",
            "why": "A textbook CCSS W.4.2.a Topic Sentence: defines the topic and gives the timing in one smooth sentence.",
            "reuse": "Tet Trung Thu, or the Mid-Autumn Festival, is a beloved family holiday, celebrated each year in autumn.",
            "vi": "Câu chủ đề chuẩn điểm tối đa: giới thiệu tên + giải nghĩa + thời gian trong đúng 1 câu mượt mà."
          },
          {
            "pattern": "For example, people prepare [item], a [short explanation] that symbolizes [meaning].",
            "why": "Uses an informative linking phrase ('For example') plus a clear appositive definition (W.4.2.b–c).",
            "reuse": "For example, people bake round mooncakes, a sweet pastry that symbolizes family unity.",
            "vi": "Cách giải thích đồ vật văn hóa siêu tự nhiên bằng cụm 'For example, ... that symbolizes ...'."
          },
          {
            "pattern": "Through these rich customs, [Holiday] brings [people] together and [core value].",
            "why": "A strong W.4.2.e Concluding Statement that ties back to the topic without sounding robotic like 'In conclusion'.",
            "reuse": "Through these meaningful traditions, Teachers' Day brings students and teachers closer and honors education.",
            "vi": "Câu kết học thuật mà vẫn ấm áp, khẳng định lại ý nghĩa cốt lõi thay cho 'In conclusion' khô cứng."
          }
        ],
        "sample": "Tet, or Vietnamese Lunar New Year, is the most important traditional holiday in Vietnam, celebrated each year in late January or February. This holiday began thousands of years ago as a way for wet-rice farmers to welcome the spring planting season and honor their ancestors. Before Tet arrives, families clean their homes to sweep away bad luck and decorate with bright peach or apricot blossoms. For example, people prepare square banh chung, a sticky rice cake that symbolizes the Earth and shows gratitude to ancestors. In my family, we gather for a warm reunion dinner on New Year's Eve, and the next morning we visit my grandparents to wish them good health and receive lucky money in red envelopes. Through these rich customs, Tet brings families closer together and marks a hopeful fresh start for the new year.",
        "annotatedSample": "<span class=\"ms-1\">Tet, or Vietnamese Lunar New Year, is the most important traditional holiday in Vietnam, celebrated each year in late January or February.</span> <span class=\"ms-2\">This holiday began thousands of years ago as a way for wet-rice farmers to welcome the spring planting season and honor their ancestors.</span> <span class=\"ms-3\">Before Tet arrives, families clean their homes to sweep away bad luck and decorate with bright peach or apricot blossoms. For example, people prepare square banh chung, a sticky rice cake that symbolizes the Earth and shows gratitude to ancestors.</span> <span class=\"ms-4\">In my family, we gather for a warm reunion dinner on New Year's Eve, and the next morning we visit my grandparents to wish them good health and receive lucky money in red envelopes.</span> <span class=\"ms-5\">Through these rich customs, Tet brings families closer together and marks a hopeful fresh start for the new year.</span>",
        "visualCaption": "Key visual facts: pink peach blossoms, square banh chung (Earth & gratitude), red lucky money envelopes (li xi), and glowing lanterns.",
        "videos": [
          {
            "title": "Kids Explore Vietnamese Lunar New Year (Tet)",
            "channel": "Little Treasure",
            "url": "https://www.youtube.com/watch?v=q7gloAyPegM"
          },
          {
            "title": "Tet Together — English Read Aloud",
            "channel": "Retro Read Along",
            "url": "https://www.youtube.com/watch?v=E2JgwQsC_TM"
          }
        ]
      },
      {
        "id": "midautumn",
        "tabLabel": "🏮 2. Mid-Autumn Festival",
        "shortName": "Mid-Autumn Festival (Tet Trung Thu)",
        "parts": [
          {
            "title": "1. TOPIC — Clear Topic Sentence",
            "titleVi": "Câu chủ đề giới thiệu Tết Trung Thu và thời điểm diễn ra",
            "think": "What is the Mid-Autumn Festival, and on which lunar date does it happen?",
            "thinkVi": "Tết Trung Thu là ngày lễ gì và diễn ra vào ngày nào âm lịch?",
            "rawIdea": "Mid-Autumn Festival = Tet Trung Thu, 15th day of 8th lunar month, brightest full moon",
            "vocab": [
              {
                "w": "festival",
                "en": "a joyful public celebration",
                "m": "lễ hội"
              },
              {
                "w": "harvest",
                "en": "gathering autumn crops",
                "m": "mùa thu hoạch"
              },
              {
                "w": "brightest",
                "en": "shining the most",
                "m": "sáng nhất"
              }
            ],
            "frames": [
              "The Mid-Autumn Festival, known in Vietnam as Tet Trung Thu, takes place on...",
              "Celebrated on the 15th day of the eighth lunar month, the Mid-Autumn Festival is..."
            ],
            "sentences": [
              "The Mid-Autumn Festival, known in Vietnam as Tet Trung Thu, is a joyful celebration held on the 15th day of the eighth lunar month, when the moon is at its brightest."
            ]
          },
          {
            "title": "2. HISTORY — Real Historical Fact",
            "titleVi": "Nêu nguồn gốc thật: lễ tạ ơn mùa màng của nông dân & truyền thuyết Chú Cuội",
            "think": "How did this festival begin among farming families, and what folk legend is linked to it?",
            "thinkVi": "Lễ hội bắt nguồn từ cuộc sống nông dân thế nào và gắn với sự tích nào?",
            "rawIdea": "centuries ago -> farmers finished harvest -> thanked nature & spent time with children + legend of Chu Cuoi",
            "vocab": [
              {
                "w": "legend",
                "en": "a famous old folk story",
                "m": "truyền thuyết"
              },
              {
                "w": "nature",
                "en": "the earth and sky",
                "m": "thiên nhiên"
              },
              {
                "w": "originated",
                "en": "first began",
                "m": "bắt nguồn từ"
              }
            ],
            "frames": [
              "This festival originated centuries ago as a harvest celebration when farmers...",
              "It is also connected to the famous Vietnamese legend of..."
            ],
            "sentences": [
              "The festival originated centuries ago as an autumn harvest celebration, when farmers thanked nature for good crops and spent extra time with their children. It is also linked to the folk legend of Chu Cuoi, who sits beneath a banyan tree on the moon."
            ]
          },
          {
            "title": "3. DETAILS — Traditions & Facts",
            "titleVi": "Mô tả phong tục đặc trưng: đèn ông sao, múa lân, bánh trung thu",
            "think": "What main traditions happen on Mid-Autumn night, and what do round mooncakes represent?",
            "thinkVi": "Đêm Trung Thu có những hoạt động đặc trưng nào và bánh trung thu hình tròn mang ý nghĩa gì?",
            "rawIdea": "children carry star lanterns + lion dances with drums + round mooncakes symbolize reunion",
            "vocab": [
              {
                "w": "lanterns",
                "en": "glowing paper lamps",
                "m": "đèn lồng"
              },
              {
                "w": "parade",
                "en": "a festive group walk",
                "m": "đoàn rước đèn"
              },
              {
                "w": "unity",
                "en": "being together as one",
                "m": "sự đoàn viên"
              }
            ],
            "frames": [
              "During this celebration, children carry glowing star-shaped lanterns and watch...",
              "Another important tradition is sharing round mooncakes, which represent..."
            ],
            "sentences": [
              "During this celebration, children carry star-shaped lanterns in lively parades and watch colorful lion dances. Another tradition is sharing round mooncakes, whose shape represents family unity and completeness."
            ]
          },
          {
            "title": "4. MY FAMILY — How I Celebrate",
            "titleVi": "Kể hoạt động thực tế của con cùng gia đình/bạn bè đêm Trung Thu",
            "think": "What do you and your family or neighborhood friends do on Mid-Autumn night?",
            "thinkVi": "Con cùng gia đình hoặc các bạn ở khu phố thường làm gì đêm Trung Thu?",
            "rawIdea": "walk with paper lantern + cut mooncakes & fruit tray + admire full moon",
            "vocab": [
              {
                "w": "admire",
                "en": "look at with joy",
                "m": "ngắm nhìn"
              },
              {
                "w": "courtyard",
                "en": "open yard outside a home",
                "m": "sân nhà"
              },
              {
                "w": "neighborhood",
                "en": "local area where you live",
                "m": "khu phố"
              }
            ],
            "frames": [
              "In my neighborhood, my friends and I walk together with...",
              "Later, my family sits together to share mooncakes and..."
            ],
            "sentences": [
              "On this night, I walk with my friends carrying a glowing star lantern, and later my family gathers to share sweet mooncakes and fruit while admiring the full moon."
            ]
          },
          {
            "title": "5. CONCLUDE — Concluding Statement",
            "titleVi": "Câu kết nhấn mạnh ý nghĩa ngày Tết Thiếu Nhi & Tết Đoàn Viên",
            "think": "Why is the Mid-Autumn Festival called both a Children's Festival and a Reunion Festival?",
            "thinkVi": "Vì sao Trung Thu vừa là Tết của trẻ em vừa là dịp đoàn viên?",
            "rawIdea": "keeps folk stories alive + celebrates childhood and family closeness",
            "vocab": [
              {
                "w": "cherish",
                "en": "love and value deeply",
                "m": "trân trọng"
              },
              {
                "w": "childhood",
                "en": "the years of being a kid",
                "m": "tuổi thơ"
              }
            ],
            "frames": [
              "Altogether, the Mid-Autumn Festival keeps Vietnamese folklore alive while...",
              "Because it honors both children and family reunion, this festival..."
            ],
            "sentences": [
              "Altogether, the Mid-Autumn Festival keeps beloved Vietnamese folk traditions alive while celebrating both childhood joy and family closeness."
            ]
          }
        ],
        "reusableStructures": [
          {
            "pattern": "The [Holiday], known in Vietnam as [Vietnamese name], is held on [date], when [fact].",
            "why": "Explains a local holiday clearly to international readers using a smooth relative clause ('when...').",
            "reuse": "Hung Kings' Day, known in Vietnam as Gio To Hung Vuong, is held on the 10th day of the third lunar month.",
            "vi": "Cách giới thiệu tên tiếng Việt của ngày lễ cho độc giả quốc tế siêu tự nhiên."
          },
          {
            "pattern": "Another tradition is + [V-ing], whose [feature] represents [meaning].",
            "why": "Connects two customs smoothly ('Another tradition is...') and adds a precise explanation (W.4.2.c).",
            "reuse": "Another tradition is offering banh giay, whose round shape represents the sky.",
            "vi": "Từ nối 'Another tradition is...' giúp liệt kê phong tục mạch lạc hơn hẳn 'Also, people...'."
          },
          {
            "pattern": "Altogether, [Holiday] keeps [tradition] alive while celebrating [value].",
            "why": "A crisp, natural Grade 4 concluding sentence that sums up cultural importance.",
            "reuse": "Altogether, Tet keeps family customs alive while celebrating hope for the new year.",
            "vi": "Câu kết mẫu mực dùng 'Altogether, ... keeps ... alive while celebrating ...'."
          }
        ],
        "sample": "The Mid-Autumn Festival, known in Vietnam as Tet Trung Thu, is a joyful celebration held on the 15th day of the eighth lunar month, when the moon is at its brightest. The festival originated centuries ago as an autumn harvest celebration, when farmers thanked nature for good crops and spent extra time with their children. It is also linked to the folk legend of Chu Cuoi, who sits beneath a banyan tree on the moon. During this celebration, children carry star-shaped lanterns in lively parades and watch colorful lion dances. Another tradition is sharing round mooncakes, whose shape represents family unity and completeness. On this night, I walk with my friends carrying a glowing star lantern, and later my family gathers to share sweet mooncakes and fruit while admiring the full moon. Altogether, the Mid-Autumn Festival keeps beloved Vietnamese folk traditions alive while celebrating both childhood joy and family closeness.",
        "annotatedSample": "<span class=\"ms-1\">The Mid-Autumn Festival, known in Vietnam as Tet Trung Thu, is a joyful celebration held on the 15th day of the eighth lunar month, when the moon is at its brightest.</span> <span class=\"ms-2\">The festival originated centuries ago as an autumn harvest celebration, when farmers thanked nature for good crops and spent extra time with their children. It is also linked to the folk legend of Chu Cuoi, who sits beneath a banyan tree on the moon.</span> <span class=\"ms-3\">During this celebration, children carry star-shaped lanterns in lively parades and watch colorful lion dances. Another tradition is sharing round mooncakes, whose shape represents family unity and completeness.</span> <span class=\"ms-4\">On this night, I walk with my friends carrying a glowing star lantern, and later my family gathers to share sweet mooncakes and fruit while admiring the full moon.</span> <span class=\"ms-5\">Altogether, the Mid-Autumn Festival keeps beloved Vietnamese folk traditions alive while celebrating both childhood joy and family closeness.</span>",
        "visualCaption": "Key visual facts: bright full moon (15th of 8th lunar month), glowing 5-point star lantern, and round mooncakes symbolizing family unity.",
        "videos": [
          {
            "title": "Mid-Autumn Festival for Kids: Mooncakes, Lanterns & Fun Learning",
            "channel": "Little Learners Network",
            "url": "https://www.youtube.com/watch?v=rhQBhv7agtQ"
          },
          {
            "title": "The Mooncake Story — Mid-Autumn Festival Legend for Kids",
            "channel": "Kidsy Media",
            "url": "https://www.youtube.com/watch?v=KaM-_WLSY2Q"
          }
        ]
      },
      {
        "id": "hungkings",
        "tabLabel": "👑 3. Hung Kings' Day",
        "shortName": "Hung Kings' Commemoration Day",
        "parts": [
          {
            "title": "1. TOPIC — Clear Topic Sentence",
            "titleVi": "Câu chủ đề giới thiệu ngày Giỗ Tổ Hùng Vương (10/3 âm lịch)",
            "think": "What is Hung Kings' Commemoration Day, and when do Vietnamese people observe it?",
            "thinkVi": "Giỗ Tổ Hùng Vương là ngày lễ gì và diễn ra vào ngày nào?",
            "rawIdea": "Hung Kings' Commemoration Day = national holiday on 10th day of 3rd lunar month -> honor Vietnam's founders",
            "vocab": [
              {
                "w": "commemorate",
                "en": "honor and remember",
                "m": "tưởng nhớ, kỷ niệm"
              },
              {
                "w": "founders",
                "en": "people who built a nation",
                "m": "những người dựng nước"
              },
              {
                "w": "national",
                "en": "belonging to the whole country",
                "m": "quốc gia"
              }
            ],
            "frames": [
              "Hung Kings' Commemoration Day is an important national holiday in Vietnam held on...",
              "Every year on the 10th day of the third lunar month, Vietnamese people observe..."
            ],
            "sentences": [
              "Hung Kings' Commemoration Day, or Gio To Hung Vuong, is a national holiday in Vietnam observed on the 10th day of the third lunar month to honor the nation's founders."
            ]
          },
          {
            "title": "2. HISTORY — Real Historical Fact",
            "titleVi": "Nêu sự kiện lịch sử thật: 18 đời Vua Hùng dựng nước Văn Lang & truyền thuyết Lạc Long Quân – Âu Cơ",
            "think": "Who were the Hung Kings, and what ancient nation did they build?",
            "thinkVi": "Các Vua Hùng là ai và các ngài đã xây dựng đất nước cổ đại nào?",
            "rawIdea": "18 generations of Hung Kings founded Van Lang (first Vietnamese state) thousands of years ago",
            "vocab": [
              {
                "w": "generations",
                "en": "groups of people in family lines",
                "m": "thế hệ, đời"
              },
              {
                "w": "ancient",
                "en": "very old from long ago",
                "m": "cổ đại"
              },
              {
                "w": "heritage",
                "en": "shared history and culture",
                "m": "di sản"
              }
            ],
            "frames": [
              "According to Vietnamese history and legend, eighteen generations of Hung Kings founded...",
              "Thousands of years ago, the Hung Kings built Van Lang, the first..."
            ],
            "sentences": [
              "According to Vietnamese history and legend, eighteen generations of Hung Kings founded Van Lang, the first ancient Vietnamese nation, thousands of years ago."
            ]
          },
          {
            "title": "3. DETAILS — Traditions & Facts",
            "titleVi": "Mô tả lễ hội Đền Hùng (Phú Thọ), dâng hương và bánh chưng – bánh giầy",
            "think": "Where does the main ceremony take place, and what two traditional cakes do people offer?",
            "thinkVi": "Lễ chính diễn ra ở đâu và mọi người dâng hai loại bánh truyền thống nào?",
            "rawIdea": "Hung Temple in Phu Tho + burn incense + offer square banh chung (Earth) & round banh giay (Sky) + folk games",
            "vocab": [
              {
                "w": "ceremony",
                "en": "a formal traditional event",
                "m": "nghi lễ"
              },
              {
                "w": "incense",
                "en": "fragrant sticks burned in respect",
                "m": "hương / nhang"
              },
              {
                "w": "offerings",
                "en": "gifts presented in respect",
                "m": "lễ vật dâng cúng"
              }
            ],
            "frames": [
              "During this holiday, thousands of visitors travel to Hung Temple in Phu Tho Province to...",
              "As part of the ceremony, people offer square banh chung and round banh giay, which stand for..."
            ],
            "sentences": [
              "During the festival, thousands of visitors travel to Hung Temple in Phu Tho Province to light incense and watch traditional music and folk games. People also offer square banh chung and round banh giay, which represent the Earth and the Sky."
            ]
          },
          {
            "title": "4. MY FAMILY — How I Celebrate",
            "titleVi": "Kể cách con và gia đình/trường học tưởng nhớ ngày Giỗ Tổ",
            "think": "What does your family or school do on Hung Kings' Day?",
            "thinkVi": "Nhà con hoặc trường con thường làm gì vào dịp Giỗ Tổ Hùng Vương?",
            "rawIdea": "watch ceremony on TV / read story of Prince Lang Lieu + share banh chung with family",
            "vocab": [
              {
                "w": "respect",
                "en": "deep care and honor",
                "m": "lòng tôn kính"
              },
              {
                "w": "roots",
                "en": "where a people came from",
                "m": "cội nguồn"
              }
            ],
            "frames": [
              "In my family, we have a day off together, watch the ceremony on television, and...",
              "At school before the holiday, my class learns about..."
            ],
            "sentences": [
              "In my family, we enjoy the day off together, watch the Hung Temple ceremony on television, and talk about the story of Prince Lang Lieu while sharing banh chung."
            ]
          },
          {
            "title": "5. CONCLUDE — Concluding Statement",
            "titleVi": "Câu kết nhắc tinh thần 'Uống nước nhớ nguồn' (nhớ về cội nguồn)",
            "think": "What famous Vietnamese value does Hung Kings' Day teach every generation?",
            "thinkVi": "Ngày Giỗ Tổ dạy các thế hệ người Việt bài học quý giá nào?",
            "rawIdea": "reminds every Vietnamese person to remember their roots and feel proud of their history",
            "vocab": [
              {
                "w": "proud",
                "en": "feeling pleased with one's heritage",
                "m": "tự hào"
              },
              {
                "w": "grateful",
                "en": "feeling thankful",
                "m": "biết ơn"
              }
            ],
            "frames": [
              "In this way, Hung Kings' Commemoration Day reminds every Vietnamese citizen to...",
              "Because it honors our shared roots, this holiday teaches us to..."
            ],
            "sentences": [
              "In this way, Hung Kings' Commemoration Day reminds every generation to remember their roots and feel proud of Vietnam's long history."
            ]
          }
        ],
        "reusableStructures": [
          {
            "pattern": "According to [source: Vietnamese history and legend], [historical fact].",
            "why": "A classic, accurate informative starter when combining real history with cultural legend (W.4.2.b).",
            "reuse": "According to ancient legend, Prince Lang Lieu created banh chung to honor the Earth.",
            "vi": "Cụm 'According to ...' cực chuẩn cho văn phong Informative khi trích dẫn lịch sử hoặc truyền thuyết."
          },
          {
            "pattern": "People also offer [A] and [B], which represent [meaning A] and [meaning B].",
            "why": "Links an extra detail cleanly ('also') and explains symbolism in one crisp sentence.",
            "reuse": "People also hang red lanterns, which represent good luck and happiness.",
            "vi": "Cách mở rộng thông tin mạch lạc kèm giải nghĩa biểu tượng bằng 'which represent...'."
          },
          {
            "pattern": "In this way, [Holiday] reminds every generation to [value].",
            "why": "Natural, mature Grade 4 concluding transition that ties back to the topic's purpose.",
            "reuse": "In this way, National Day reminds every generation to value peace and independence.",
            "vi": "Từ nối kết bài 'In this way, ... reminds ...' mượt và tự nhiên hơn hẳn 'In conclusion'."
          }
        ],
        "sample": "Hung Kings' Commemoration Day, or Gio To Hung Vuong, is a national holiday in Vietnam observed on the 10th day of the third lunar month to honor the nation's founders. According to Vietnamese history and legend, eighteen generations of Hung Kings founded Van Lang, the first ancient Vietnamese nation, thousands of years ago. During the festival, thousands of visitors travel to Hung Temple in Phu Tho Province to light incense and watch traditional music and folk games. People also offer square banh chung and round banh giay, which represent the Earth and the Sky. In my family, we enjoy the day off together, watch the Hung Temple ceremony on television, and talk about the story of Prince Lang Lieu while sharing banh chung. In this way, Hung Kings' Commemoration Day reminds every generation to remember their roots and feel proud of Vietnam's long history.",
        "annotatedSample": "<span class=\"ms-1\">Hung Kings' Commemoration Day, or Gio To Hung Vuong, is a national holiday in Vietnam observed on the 10th day of the third lunar month to honor the nation's founders.</span> <span class=\"ms-2\">According to Vietnamese history and legend, eighteen generations of Hung Kings founded Van Lang, the first ancient Vietnamese nation, thousands of years ago.</span> <span class=\"ms-3\">During the festival, thousands of visitors travel to Hung Temple in Phu Tho Province to light incense and watch traditional music and folk games. People also offer square banh chung and round banh giay, which represent the Earth and the Sky.</span> <span class=\"ms-4\">In my family, we enjoy the day off together, watch the Hung Temple ceremony on television, and talk about the story of Prince Lang Lieu while sharing banh chung.</span> <span class=\"ms-5\">In this way, Hung Kings' Commemoration Day reminds every generation to remember their roots and feel proud of Vietnam's long history.</span>",
        "visualCaption": "Key visual facts: Hung Temple in Phu Tho, square banh chung (Earth) and round banh giay (Sky) honoring the 18 Hung Kings of Van Lang.",
        "videos": [
          {
            "title": "The Hung Kings Festival: Vietnam's Oldest Celebration",
            "channel": "Vietnam Explained",
            "url": "https://www.youtube.com/watch?v=Z45OCZE3Mho"
          },
          {
            "title": "Vietnam's Ancestors Day | What is Hung Kings Festival?",
            "channel": "Custom Asia Travel",
            "url": "https://www.youtube.com/watch?v=IVtzM0dtShQ"
          }
        ]
      },
      {
        "id": "teachersday",
        "tabLabel": "💐 4. Teachers' Day (Nov 20)",
        "shortName": "Vietnamese Teachers' Day (November 20th)",
        "parts": [
          {
            "title": "1. TOPIC — Clear Topic Sentence",
            "titleVi": "Câu chủ đề giới thiệu Ngày Nhà giáo Việt Nam 20/11",
            "think": "What is Vietnamese Teachers' Day, and why is November 20th special across Vietnam?",
            "thinkVi": "Ngày Nhà giáo Việt Nam 20/11 là ngày gì và có ý nghĩa gì trên cả nước?",
            "rawIdea": "Vietnamese Teachers' Day on Nov 20 -> special day to thank and honor teachers",
            "vocab": [
              {
                "w": "educators",
                "en": "teachers and school guides",
                "m": "nhà giáo, thầy cô"
              },
              {
                "w": "appreciation",
                "en": "showing thankful respect",
                "m": "lòng biết ơn, sự trân trọng"
              },
              {
                "w": "honor",
                "en": "show great respect for",
                "m": "tôn vinh"
              }
            ],
            "frames": [
              "Vietnamese Teachers' Day, celebrated every year on November 20th, is a special day to...",
              "Every November 20th, students and families across Vietnam celebrate..."
            ],
            "sentences": [
              "Vietnamese Teachers' Day, celebrated every year on November 20th, is a meaningful holiday dedicated to honoring teachers across the country."
            ]
          },
          {
            "title": "2. HISTORY — Real Historical Fact",
            "titleVi": "Nêu mốc lịch sử chính xác: lần đầu tổ chức 20/11/1958 và chính thức toàn quốc năm 1982",
            "think": "When was Teachers' Day first celebrated in Vietnam, and when did it become an official national day?",
            "thinkVi": "Ngày Nhà giáo được tổ chức lần đầu tại Việt Nam năm nào và chính thức trở thành ngày lễ quốc gia năm nào?",
            "rawIdea": "inspired by 1949 International Teachers' Charter -> first held Nov 20, 1958 -> official in 1982",
            "vocab": [
              {
                "w": "official",
                "en": "approved by the government",
                "m": "chính thức"
              },
              {
                "w": "dedication",
                "en": "hard work and care",
                "m": "sự tận tụy"
              },
              {
                "w": "tradition",
                "en": "a long-standing custom",
                "m": "truyền thống"
              }
            ],
            "frames": [
              "The holiday was first celebrated in Vietnam on November 20, 1958, and became...",
              "It grew out of Vietnam's long tradition of respecting teachers and became an official celebration in..."
            ],
            "sentences": [
              "Inspired by an international teachers' charter, Vietnam first celebrated this day on November 20, 1958, and the government made it an official national celebration in 1982."
            ]
          },
          {
            "title": "3. DETAILS — Traditions & Facts",
            "titleVi": "Mô tả hoạt động phổ biến ở các trường học (văn nghệ, báo tường, tặng hoa, thăm thầy cô cũ)",
            "think": "What specific activities happen at schools across Vietnam on November 20th?",
            "thinkVi": "Các trường học trên cả nước thường tổ chức những hoạt động gì vào dịp 20/11?",
            "rawIdea": "music & dance shows + wall newspapers + fresh flowers & handmade cards + former students visit old teachers",
            "vocab": [
              {
                "w": "performances",
                "en": "stage shows of music or dance",
                "m": "tiết mục biểu diễn"
              },
              {
                "w": "bouquets",
                "en": "bunches of fresh flowers",
                "m": "bó hoa tươi"
              },
              {
                "w": "handmade",
                "en": "crafted by hand",
                "m": "tự làm bằng tay"
              }
            ],
            "frames": [
              "On this day, schools hold special assemblies with student music performances and...",
              "In addition, both current and former students visit their teachers with..."
            ],
            "sentences": [
              "On this day, schools host joyful assemblies featuring student songs, dances, and class wall newspapers. In addition, both current and former students bring fresh flower bouquets and thank-you cards to show their gratitude."
            ]
          },
          {
            "title": "4. MY FAMILY — How I Celebrate",
            "titleVi": "Kể hoạt động thực tế của con và lớp mình dịp 20/11",
            "think": "How do you and your classmates personally thank your teachers on November 20th?",
            "thinkVi": "Con và các bạn trong lớp thường làm gì để tri ân thầy cô ngày 20/11?",
            "rawIdea": "make handmade card with thank-you note + practice class song + give flowers to homeroom & English teachers",
            "vocab": [
              {
                "w": "homeroom",
                "en": "main class teacher",
                "m": "chủ nhiệm"
              },
              {
                "w": "thoughtful",
                "en": "kind and caring",
                "m": "chu đáo, tình cảm"
              }
            ],
            "frames": [
              "At my school, my classmates and I practice a song and...",
              "I also write a handmade card to thank my teachers for..."
            ],
            "sentences": [
              "At my school, my classmates and I perform a cheerful song on stage, and I always write a handmade card to thank my teachers for guiding us every day."
            ]
          },
          {
            "title": "5. CONCLUDE — Concluding Statement",
            "titleVi": "Câu kết nhấn mạnh truyền thống 'Tôn sư trọng đạo'",
            "think": "Why does Teachers' Day matter so much in Vietnamese culture?",
            "thinkVi": "Vì sao ngày 20/11 lại có ý nghĩa sâu sắc trong văn hóa Việt Nam?",
            "rawIdea": "shows how deeply Vietnam values learning and the people who shape our future",
            "vocab": [
              {
                "w": "education",
                "en": "teaching and learning",
                "m": "giáo dục"
              },
              {
                "w": "inspire",
                "en": "encourage to do great things",
                "m": "truyền cảm hứng"
              }
            ],
            "frames": [
              "Because teachers help shape the future, Vietnamese Teachers' Day reflects...",
              "More than just a school event, November 20th reflects..."
            ],
            "sentences": [
              "More than just a school event, Vietnamese Teachers' Day reflects how deeply our culture values education and the teachers who inspire us to grow."
            ]
          }
        ],
        "reusableStructures": [
          {
            "pattern": "[Holiday], celebrated every year on [date], is a meaningful holiday dedicated to + [V-ing].",
            "why": "Packs date + purpose into a clear, polished W.4.2.a Topic Sentence.",
            "reuse": "International Children's Day, celebrated every year on June 1st, is a joyful day dedicated to caring for children.",
            "vi": "Mẫu câu chủ đề cực chuẩn với cụm 'dedicated to + V-ing' (dành riêng để...)."
          },
          {
            "pattern": "In addition, [group] bring [items] to show their [feeling/value].",
            "why": "Uses a smooth Grade 4 informative connector ('In addition') to add a second fact.",
            "reuse": "In addition, families hang red flags outside their homes to show their pride.",
            "vi": "Từ nối 'In addition' tự nhiên và lịch sự hơn hẳn 'Furthermore' cho học sinh lớp 4."
          },
          {
            "pattern": "More than just a [simple label], [Holiday] reflects how deeply [people] value [big idea].",
            "why": "An elevated, natural Concluding Statement that connects back to the topic's deeper meaning.",
            "reuse": "More than just a day off school, National Day reflects how deeply people value freedom.",
            "vi": "Câu kết nâng tầm bài viết: 'Không chỉ đơn thuần là..., ngày lễ này thể hiện...'"
          }
        ],
        "sample": "Vietnamese Teachers' Day, celebrated every year on November 20th, is a meaningful holiday dedicated to honoring teachers across the country. Inspired by an international teachers' charter, Vietnam first celebrated this day on November 20, 1958, and the government made it an official national celebration in 1982. On this day, schools host joyful assemblies featuring student songs, dances, and class wall newspapers. In addition, both current and former students bring fresh flower bouquets and thank-you cards to show their gratitude. At my school, my classmates and I perform a cheerful song on stage, and I always write a handmade card to thank my teachers for guiding us every day. More than just a school event, Vietnamese Teachers' Day reflects how deeply our culture values education and the teachers who inspire us to grow.",
        "annotatedSample": "<span class=\"ms-1\">Vietnamese Teachers' Day, celebrated every year on November 20th, is a meaningful holiday dedicated to honoring teachers across the country.</span> <span class=\"ms-2\">Inspired by an international teachers' charter, Vietnam first celebrated this day on November 20, 1958, and the government made it an official national celebration in 1982.</span> <span class=\"ms-3\">On this day, schools host joyful assemblies featuring student songs, dances, and class wall newspapers. In addition, both current and former students bring fresh flower bouquets and thank-you cards to show their gratitude.</span> <span class=\"ms-4\">At my school, my classmates and I perform a cheerful song on stage, and I always write a handmade card to thank my teachers for guiding us every day.</span> <span class=\"ms-5\">More than just a school event, Vietnamese Teachers' Day reflects how deeply our culture values education and the teachers who inspire us to grow.</span>",
        "visualCaption": "Key visual facts: November 20th school celebration, fresh flower bouquets, and handmade thank-you cards honoring Vietnam's teachers.",
        "videos": [
          {
            "title": "Vietnamese Teachers' Day (20/11) — Thank You, Teacher!",
            "channel": "Active Language Academy",
            "url": "https://www.youtube.com/watch?v=IDQKio37y14"
          },
          {
            "title": "Happy Vietnamese Teachers' Day (English Version)",
            "channel": "dtuTV",
            "url": "https://www.youtube.com/watch?v=-kyqXyrLMjA"
          }
        ]
      },
      {
        "id": "childrensday",
        "tabLabel": "🎈 5. Children's Day (June 1)",
        "shortName": "International Children's Day (June 1st)",
        "parts": [
          {
            "title": "1. TOPIC — Clear Topic Sentence",
            "titleVi": "Câu chủ đề giới thiệu Ngày Quốc tế Thiếu nhi 1/6",
            "think": "What is International Children's Day, and when is it celebrated in Vietnam?",
            "thinkVi": "Ngày Quốc tế Thiếu nhi 1/6 là ngày gì và được đón khi nào tại Việt Nam?",
            "rawIdea": "International Children's Day on June 1st -> special day celebrating kids' rights & happiness",
            "vocab": [
              {
                "w": "international",
                "en": "shared by many countries",
                "m": "quốc tế"
              },
              {
                "w": "rights",
                "en": "basic freedoms and care",
                "m": "quyền lợi"
              },
              {
                "w": "protect",
                "en": "keep safe from harm",
                "m": "bảo vệ"
              }
            ],
            "frames": [
              "International Children's Day, celebrated on June 1st, is a joyful holiday that honors...",
              "Every June 1st, families and communities across Vietnam celebrate..."
            ],
            "sentences": [
              "International Children's Day, celebrated on June 1st, is a special holiday that honors children and reminds adults to protect and care for them."
            ]
          },
          {
            "title": "2. HISTORY — Real Historical Fact",
            "titleVi": "Nêu mốc lịch sử có thật: lần đầu tổ chức tại Việt Nam ngày 1/6/1950 (Bác Hồ gửi thư cho thiếu nhi)",
            "think": "When was International Children's Day first celebrated in Vietnam?",
            "thinkVi": "Ngày Quốc tế Thiếu nhi lần đầu tiên được tổ chức ở Việt Nam vào năm nào?",
            "rawIdea": "began worldwide in 1949 -> Vietnam first celebrated on June 1, 1950 -> President Ho Chi Minh sent loving letter to kids",
            "vocab": [
              {
                "w": "established",
                "en": "officially started",
                "m": "được thành lập"
              },
              {
                "w": "encourage",
                "en": "give hope and support",
                "m": "động viên, khích lệ"
              },
              {
                "w": "generation",
                "en": "young people growing up together",
                "m": "thế hệ"
              }
            ],
            "frames": [
              "After the holiday was established internationally in 1949, Vietnam first celebrated it on...",
              "On June 1, 1950, President Ho Chi Minh sent a warm letter to..."
            ],
            "sentences": [
              "After the holiday was established worldwide in 1949, Vietnam became one of the first Asian countries to celebrate it on June 1, 1950, when President Ho Chi Minh sent a loving letter encouraging young children."
            ]
          },
          {
            "title": "3. DETAILS — Traditions & Facts",
            "titleVi": "Mô tả hoạt động phổ biến ngày 1/6 (công viên, trò chơi, tặng sách/quà, hoạt động cộng đồng)",
            "think": "What kinds of events and gifts are common across Vietnam on June 1st?",
            "thinkVi": "Những hoạt động và món quà nào phổ biến trên khắp Việt Nam vào ngày 1/6?",
            "rawIdea": "parks & cultural centers hold games, puppet shows + parents give books/toys + charities give gifts to kids in need",
            "vocab": [
              {
                "w": "communities",
                "en": "local neighborhoods and groups",
                "m": "cộng đồng"
              },
              {
                "w": "puppets",
                "en": "dolls moved in a show",
                "m": "rối (múa rối)"
              },
              {
                "w": "charities",
                "en": "groups that help people in need",
                "m": "tổ chức thiện nguyện"
              }
            ],
            "frames": [
              "During this holiday, parks and schools organize fun games, music shows, and...",
              "Also, many parents give their children books or small gifts, while..."
            ],
            "sentences": [
              "On June 1st, parks and community centers organize fun games, art contests, and puppet shows for kids. Also, parents give their children books or toys, while volunteer groups share gifts with children in remote areas."
            ]
          },
          {
            "title": "4. MY FAMILY — How I Celebrate",
            "titleVi": "Kể cách gia đình con đón ngày 1/6 thực tế",
            "think": "How do your parents celebrate Children's Day with you each summer?",
            "thinkVi": "Bố mẹ thường tổ chức ngày 1/6 cho con như thế nào mỗi dịp đầu hè?",
            "rawIdea": "go to bookstore to pick a new book + eat ice cream + visit the park together",
            "vocab": [
              {
                "w": "outing",
                "en": "a fun family trip outside",
                "m": "chuyến đi chơi"
              },
              {
                "w": "summer",
                "en": "warm season after school ends",
                "m": "mùa hè"
              }
            ],
            "frames": [
              "In my family, my parents celebrate June 1st by taking me to...",
              "Because it comes right at the start of summer break, we usually..."
            ],
            "sentences": [
              "In my family, my parents take me to the bookstore to pick out a new adventure book, and then we go to the park for ice cream together."
            ]
          },
          {
            "title": "5. CONCLUDE — Concluding Statement",
            "titleVi": "Câu kết khẳng định ý nghĩa bảo vệ và yêu thương trẻ em",
            "think": "Why is having a special day for children important for the whole society?",
            "thinkVi": "Vì sao một ngày dành riêng cho trẻ em lại quan trọng với cả xã hội?",
            "rawIdea": "reminds everyone that every child deserves love, safety, and a bright future",
            "vocab": [
              {
                "w": "deserve",
                "en": "should rightly have",
                "m": "xứng đáng được hưởng"
              },
              {
                "w": "bright",
                "en": "full of hope and promise",
                "m": "tươi sáng"
              }
            ],
            "frames": [
              "Above all, International Children's Day reminds society that every child deserves...",
              "Because children are the future, June 1st is a meaningful reminder to..."
            ],
            "sentences": [
              "Above all, International Children's Day reminds every community that children deserve love, safety, and a bright future."
            ]
          }
        ],
        "reusableStructures": [
          {
            "pattern": "After [event] was established in [year], Vietnam became one of the first countries to...",
            "why": "Presents a real historical timeline clearly using a complex sentence (Grammar Ex 10–11 + W.4.2.b).",
            "reuse": "After the school club was established in 2020, our class became one of the first teams to join.",
            "vi": "Câu phức lịch sử siêu mượt kết hợp kiến thức Complex Sentence (Ex 10–11) vừa học!"
          },
          {
            "pattern": "Also, [group A] do [action A], while [group B] do [action B].",
            "why": "Connects two parallel traditions smoothly in one balanced sentence.",
            "reuse": "Also, families decorate their homes, while cities light up the main streets.",
            "vi": "Dùng 'while' nối 2 hoạt động song song giúp câu văn gọn và giàu thông tin."
          },
          {
            "pattern": "Above all, [Holiday] reminds every community that [core truth].",
            "why": "A warm, clear Concluding Statement that highlights the biggest takeaway.",
            "reuse": "Above all, Earth Day reminds every community that protecting nature is everyone's job.",
            "vi": "Cụm kết bài 'Above all, ... reminds ... that ...' tự nhiên, trang trọng vừa phải cho lớp 4."
          }
        ],
        "sample": "International Children's Day, celebrated on June 1st, is a special holiday that honors children and reminds adults to protect and care for them. After the holiday was established worldwide in 1949, Vietnam became one of the first Asian countries to celebrate it on June 1, 1950, when President Ho Chi Minh sent a loving letter encouraging young children. On June 1st, parks and community centers organize fun games, art contests, and puppet shows for kids. Also, parents give their children books or toys, while volunteer groups share gifts with children in remote areas. In my family, my parents take me to the bookstore to pick out a new adventure book, and then we go to the park for ice cream together. Above all, International Children's Day reminds every community that children deserve love, safety, and a bright future.",
        "annotatedSample": "<span class=\"ms-1\">International Children's Day, celebrated on June 1st, is a special holiday that honors children and reminds adults to protect and care for them.</span> <span class=\"ms-2\">After the holiday was established worldwide in 1949, Vietnam became one of the first Asian countries to celebrate it on June 1, 1950, when President Ho Chi Minh sent a loving letter encouraging young children.</span> <span class=\"ms-3\">On June 1st, parks and community centers organize fun games, art contests, and puppet shows for kids. Also, parents give their children books or toys, while volunteer groups share gifts with children in remote areas.</span> <span class=\"ms-4\">In my family, my parents take me to the bookstore to pick out a new adventure book, and then we go to the park for ice cream together.</span> <span class=\"ms-5\">Above all, International Children's Day reminds every community that children deserve love, safety, and a bright future.</span>",
        "visualCaption": "Key visual facts: June 1st balloons, open books, and park outings celebrating children's rights, safety, and summer joy.",
        "videos": [
          {
            "title": "What Is World Children's Day? A Simple History for Kids",
            "channel": "Moonbow Kids",
            "url": "https://www.youtube.com/watch?v=-JdDnAG0Haw"
          },
          {
            "title": "How Kids Are Celebrated Around the World on Children's Day",
            "channel": "Moonbow Kids",
            "url": "https://www.youtube.com/watch?v=AINnvMBDY_4"
          }
        ]
      },
      {
        "id": "nationalday",
        "tabLabel": "🇻🇳 6. National Day (Sept 2)",
        "shortName": "Vietnam National Day (September 2nd)",
        "parts": [
          {
            "title": "1. TOPIC — Clear Topic Sentence",
            "titleVi": "Câu chủ đề giới thiệu Ngày Quốc khánh Việt Nam 2/9",
            "think": "What is Vietnam National Day, and why is September 2nd one of the proudest days of the year?",
            "thinkVi": "Ngày Quốc khánh 2/9 là ngày gì và vì sao đây là một trong những ngày đáng tự hào nhất trong năm?",
            "rawIdea": "Vietnam National Day on Sept 2 -> celebrates Vietnam's independence",
            "vocab": [
              {
                "w": "independence",
                "en": "freedom as a self-ruled nation",
                "m": "độc lập"
              },
              {
                "w": "freedom",
                "en": "being free and independent",
                "m": "tự do"
              },
              {
                "w": "patriotic",
                "en": "showing love for one's country",
                "m": "yêu nước"
              }
            ],
            "frames": [
              "Vietnam National Day, observed every year on September 2nd, is a proud holiday that celebrates...",
              "Every September 2nd, people across Vietnam celebrate the birth of..."
            ],
            "sentences": [
              "Vietnam National Day, observed every year on September 2nd, is a proud holiday celebrating the country's independence."
            ]
          },
          {
            "title": "2. HISTORY — Real Historical Fact",
            "titleVi": "Nêu sự kiện lịch sử 2/9/1945 tại Quảng trường Ba Đình, Hà Nội",
            "think": "What historic event happened on September 2, 1945, at Ba Dinh Square in Hanoi?",
            "thinkVi": "Sự kiện lịch sử trọng đại nào đã diễn ra ngày 2/9/1945 tại Quảng trường Ba Đình, Hà Nội?",
            "rawIdea": "Sept 2, 1945 -> President Ho Chi Minh read Declaration of Independence at Ba Dinh Square in Hanoi",
            "vocab": [
              {
                "w": "declaration",
                "en": "an official public announcement",
                "m": "bản tuyên ngôn"
              },
              {
                "w": "square",
                "en": "a large open public plaza",
                "m": "quảng trường"
              },
              {
                "w": "historic",
                "en": "very important in history",
                "m": "mang tính lịch sử"
              }
            ],
            "frames": [
              "This holiday marks September 2, 1945, when President Ho Chi Minh read...",
              "On that historic morning in Hanoi, thousands of people gathered at..."
            ],
            "sentences": [
              "This holiday commemorates September 2, 1945, when President Ho Chi Minh read the Declaration of Independence at Ba Dinh Square in Hanoi, marking the birth of modern Vietnam."
            ]
          },
          {
            "title": "3. DETAILS — Traditions & Facts",
            "titleVi": "Mô tả hình ảnh cờ đỏ sao vàng, lễ thượng cờ, bắn pháo hoa và triển lãm",
            "think": "How do streets and cities look on September 2nd, and what public events take place?",
            "thinkVi": "Đường phố ngày 2/9 trang trí thế nào và có những hoạt động cộng đồng gì?",
            "rawIdea": "red flags with gold stars on every street + flag-raising ceremony at Ba Dinh Square + fireworks & concerts",
            "vocab": [
              {
                "w": "banners",
                "en": "long colorful cloth signs",
                "m": "biểu ngữ, băng rôn"
              },
              {
                "w": "fireworks",
                "en": "bright explosions of light in the sky",
                "m": "pháo hoa"
              },
              {
                "w": "citizens",
                "en": "people who belong to a country",
                "m": "công dân, người dân"
              }
            ],
            "frames": [
              "On this day, streets and homes are decorated with bright red flags with...",
              "For example, many cities hold outdoor concerts, flag-raising ceremonies, and..."
            ],
            "sentences": [
              "On this day, homes and streets across the country display the bright red flag with a yellow star. For example, Hanoi hosts a respectful flag-raising ceremony at Ba Dinh Square, and major cities hold concerts and evening fireworks."
            ]
          },
          {
            "title": "4. MY FAMILY — How I Celebrate",
            "titleVi": "Kể hoạt động thực tế của gia đình con dịp nghỉ lễ 2/9",
            "think": "What does your family do together during the September 2nd holiday?",
            "thinkVi": "Gia đình con thường làm gì cùng nhau trong kỳ nghỉ lễ 2/9?",
            "rawIdea": "hang national flag outside our home + visit a history museum or walk around Hoan Kiem Lake + watch fireworks",
            "vocab": [
              {
                "w": "museum",
                "en": "a place showing history and art",
                "m": "bảo tàng"
              },
              {
                "w": "peaceful",
                "en": "calm and free from war",
                "m": "hòa bình, yên bình"
              }
            ],
            "frames": [
              "In my family, we hang the Vietnamese flag outside our home and...",
              "During the holiday, my parents and I often visit..."
            ],
            "sentences": [
              "In my family, we hang the Vietnamese flag outside our home, cook a special lunch together, and walk around the lake in the evening to enjoy the festive lights."
            ]
          },
          {
            "title": "5. CONCLUDE — Concluding Statement",
            "titleVi": "Câu kết khẳng định lòng biết ơn và niềm tự hào dân tộc",
            "think": "What lasting message does Vietnam National Day share with young students?",
            "thinkVi": "Ngày Quốc khánh gửi gắm thông điệp ý nghĩa nào tới thế hệ trẻ?",
            "rawIdea": "honors people who fought for freedom + inspires us to study hard and build a peaceful country",
            "vocab": [
              {
                "w": "sacrifices",
                "en": "brave efforts for others",
                "m": "sự hy sinh"
              },
              {
                "w": "peace",
                "en": "a time without war",
                "m": "hòa bình"
              }
            ],
            "frames": [
              "Because it honors those who worked for freedom, National Day inspires us to...",
              "As a result, September 2nd remains a powerful reminder to value..."
            ],
            "sentences": [
              "As a result, Vietnam National Day remains a powerful reminder to value peace and work hard to build a bright future for our country."
            ]
          }
        ],
        "reusableStructures": [
          {
            "pattern": "This holiday commemorates [exact date], when [person] [action], marking [result].",
            "why": "A gold-standard historical fact sentence with exact date, event, and impact (W.4.2.b).",
            "reuse": "This holiday commemorates November 20, 1958, when Vietnam first celebrated Teachers' Day.",
            "vi": "Cấu trúc 'commemorates [ngày], when ..., marking ...' kể sự kiện lịch sử cực chuẩn xác."
          },
          {
            "pattern": "On this day, [places] display [symbol]. For example, [specific city/event].",
            "why": "Moves smoothly from a general fact to a concrete example using 'For example' (W.4.2.c).",
            "reuse": "On this day, streets display glowing lanterns. For example, Old Quarter shops hang colorful star lamps.",
            "vi": "Kỹ thuật 'Ý khái quát + For example + Ví dụ cụ thể' là chìa khóa đạt điểm tối đa Informative Writing."
          },
          {
            "pattern": "As a result, [Holiday] remains a powerful reminder to [value].",
            "why": "Links the history and customs directly to the concluding meaning.",
            "reuse": "As a result, Hung Kings' Day remains a powerful reminder to respect our ancestors.",
            "vi": "Từ nối 'As a result, ... remains a powerful reminder to ...' kết bài cực chắc tay."
          }
        ],
        "sample": "Vietnam National Day, observed every year on September 2nd, is a proud holiday celebrating the country's independence. This holiday commemorates September 2, 1945, when President Ho Chi Minh read the Declaration of Independence at Ba Dinh Square in Hanoi, marking the birth of modern Vietnam. On this day, homes and streets across the country display the bright red flag with a yellow star. For example, Hanoi hosts a respectful flag-raising ceremony at Ba Dinh Square, and major cities hold concerts and evening fireworks. In my family, we hang the Vietnamese flag outside our home, cook a special lunch together, and walk around the lake in the evening to enjoy the festive lights. As a result, Vietnam National Day remains a powerful reminder to value peace and work hard to build a bright future for our country.",
        "annotatedSample": "<span class=\"ms-1\">Vietnam National Day, observed every year on September 2nd, is a proud holiday celebrating the country's independence.</span> <span class=\"ms-2\">This holiday commemorates September 2, 1945, when President Ho Chi Minh read the Declaration of Independence at Ba Dinh Square in Hanoi, marking the birth of modern Vietnam.</span> <span class=\"ms-3\">On this day, homes and streets across the country display the bright red flag with a yellow star. For example, Hanoi hosts a respectful flag-raising ceremony at Ba Dinh Square, and major cities hold concerts and evening fireworks.</span> <span class=\"ms-4\">In my family, we hang the Vietnamese flag outside our home, cook a special lunch together, and walk around the lake in the evening to enjoy the festive lights.</span> <span class=\"ms-5\">As a result, Vietnam National Day remains a powerful reminder to value peace and work hard to build a bright future for our country.</span>",
        "visualCaption": "Key visual facts: Vietnam's bright red flag with a five-pointed gold star, commemorating September 2, 1945 at Ba Dinh Square in Hanoi.",
        "videos": [
          {
            "title": "September 2nd: Vietnamese National Day",
            "channel": "Office Holidays",
            "url": "https://www.youtube.com/watch?v=Swg1KF6yz8U"
          },
          {
            "title": "The History of Vietnam National Day — Ba Dinh Square & Celebrations",
            "channel": "Globe Travel Adventures",
            "url": "https://www.youtube.com/watch?v=soQRae-aKPA"
          }
        ]
      },
      {
        "id": "christmas",
        "tabLabel": "🎄 7. Christmas (Dec 25)",
        "shortName": "Christmas (December 25th)",
        "parts": [
          {
            "title": "1. TOPIC — Clear Topic Sentence",
            "titleVi": "Câu chủ đề giới thiệu lễ Giáng Sinh (25/12) phổ biến trên toàn thế giới và tại Việt Nam",
            "think": "What is Christmas, and when is it celebrated around the world?",
            "thinkVi": "Giáng Sinh là ngày lễ gì và được tổ chức khi nào trên khắp thế giới?",
            "rawIdea": "Christmas on Dec 25 -> joyful winter holiday celebrated worldwide & in Vietnamese cities",
            "vocab": [
              {
                "w": "worldwide",
                "en": "all around the world",
                "m": "trên toàn thế giới"
              },
              {
                "w": "generosity",
                "en": "kindness and sharing",
                "m": "lòng hào phóng, sẻ chia"
              },
              {
                "w": "season",
                "en": "a special time of year",
                "m": "mùa lễ"
              }
            ],
            "frames": [
              "Christmas, celebrated on December 25th, is a joyful winter holiday enjoyed by...",
              "Every December, people in many countries, including Vietnam, celebrate..."
            ],
            "sentences": [
              "Christmas, celebrated every year on December 25th, is a joyful winter holiday enjoyed by millions of people around the world, including many families in Vietnam."
            ]
          },
          {
            "title": "2. HISTORY — Real Historical Fact",
            "titleVi": "Nêu nguồn gốc thật: lễ tôn giáo từ hàng thế kỷ trước & hình tượng Ông già Noel từ Thánh Nicholas",
            "think": "How did Christmas begin centuries ago, and where did the tradition of gift-giving come from?",
            "thinkVi": "Giáng Sinh bắt nguồn từ đâu hàng thế kỷ trước và phong tục tặng quà xuất phát từ ai?",
            "rawIdea": "began centuries ago as Christian holiday + Saint Nicholas (kind bishop who gave gifts to kids) inspired Santa Claus",
            "vocab": [
              {
                "w": "centuries",
                "en": "hundreds of years",
                "m": "nhiều thế kỷ"
              },
              {
                "w": "inspired",
                "en": "gave the idea for",
                "m": "truyền cảm hứng tạo nên"
              },
              {
                "w": "kindness",
                "en": "caring for others",
                "m": "lòng nhân hậu"
              }
            ],
            "frames": [
              "Christmas began centuries ago as a Christian celebration, and over time...",
              "The tradition of Santa Claus was inspired by Saint Nicholas, a kind man who..."
            ],
            "sentences": [
              "The holiday began centuries ago as a Christian celebration of peace and kindness, and the tradition of Santa Claus was inspired by Saint Nicholas, a generous bishop known for giving gifts to children."
            ]
          },
          {
            "title": "3. DETAILS — Traditions & Facts",
            "titleVi": "Mô tả phong tục trang trí cây thông, đèn sáng, hát nhạc Giáng Sinh và trao quà",
            "think": "What main traditions do people enjoy during the Christmas season?",
            "thinkVi": "Mọi người thường làm những hoạt động quen thuộc nào vào mùa Giáng Sinh?",
            "rawIdea": "decorate pine trees with lights & ornaments + sing carols + exchange gifts + visit decorated streets/churches",
            "vocab": [
              {
                "w": "ornaments",
                "en": "small tree decorations",
                "m": "đồ trang trí cây thông"
              },
              {
                "w": "carols",
                "en": "traditional Christmas songs",
                "m": "bài hát Giáng Sinh"
              },
              {
                "w": "exchange",
                "en": "give and receive",
                "m": "trao đổi (quà)"
              }
            ],
            "frames": [
              "During December, families and shops decorate evergreen trees with...",
              "People also sing festive carols, share warm meals, and..."
            ],
            "sentences": [
              "During December, shops, schools, and homes decorate evergreen trees with twinkling lights and shiny ornaments. People also sing cheerful carols, enjoy warm meals, and exchange thoughtful gifts with friends and relatives."
            ]
          },
          {
            "title": "4. MY FAMILY — How I Celebrate",
            "titleVi": "Kể cách gia đình hoặc lớp học của con đón Giáng Sinh tại Việt Nam",
            "think": "How do you celebrate Christmas with your family or classmates in December?",
            "thinkVi": "Con thường đón Giáng Sinh cùng gia đình hay các bạn ở lớp như thế nào?",
            "rawIdea": "decorate a small tree at home + write wish cards at school + walk downtown to see Christmas lights & eat warm dinner",
            "vocab": [
              {
                "w": "cozy",
                "en": "warm and comfortable",
                "m": "ấm cúng"
              },
              {
                "w": "downtown",
                "en": "the busy center of a city",
                "m": "trung tâm thành phố"
              }
            ],
            "frames": [
              "In my family, we decorate a small Christmas tree together and...",
              "On Christmas Eve, we often go out to see the glowing city lights and..."
            ],
            "sentences": [
              "In my family, we decorate a small Christmas tree at home, exchange little gifts with my friends at school, and take an evening walk to admire the bright holiday lights downtown."
            ]
          },
          {
            "title": "5. CONCLUDE — Concluding Statement",
            "titleVi": "Câu kết nhấn mạnh tinh thần sẻ chia, ấm áp và bình an",
            "think": "What core message makes Christmas meaningful even for people of different cultures?",
            "thinkVi": "Thông điệp cốt lõi nào khiến Giáng Sinh trở nên ý nghĩa với mọi nền văn hóa?",
            "rawIdea": "brings warmth to winter by encouraging kindness, sharing, and time with loved ones",
            "vocab": [
              {
                "w": "warmth",
                "en": "friendly love and care",
                "m": "sự ấm áp"
              },
              {
                "w": "peaceful",
                "en": "calm and harmonious",
                "m": "bình an"
              }
            ],
            "frames": [
              "Ultimately, Christmas brings warmth to the winter season by encouraging...",
              "Through its spirit of giving, Christmas reminds people to share..."
            ],
            "sentences": [
              "Through its spirit of generosity, Christmas brings warmth to the winter season and encourages people to share kindness with everyone around them."
            ]
          }
        ],
        "reusableStructures": [
          {
            "pattern": "[Holiday] is enjoyed by millions of people around the world, including [local group].",
            "why": "Connects a global holiday authentically to your own life in Vietnam.",
            "reuse": "Halloween is enjoyed by kids in many countries, including students at my school in Vietnam.",
            "vi": "Cụm ', including ...' giúp liên kết tự nhiên lễ hội quốc tế với thực tế tại Việt Nam."
          },
          {
            "pattern": "The tradition of [X] was inspired by [person/event], known for + [V-ing].",
            "why": "Explains historical origin clearly and accurately without sounding like a textbook robot.",
            "reuse": "The tradition of making banh chung was inspired by Prince Lang Lieu, known for his gratitude.",
            "vi": "Cấu trúc 'was inspired by ..., known for V-ing' giải thích nguồn gốc cực mượt."
          },
          {
            "pattern": "Through its spirit of [value], [Holiday] brings [feeling] and encourages people to [action].",
            "why": "A warm, cohesive concluding statement that echoes the topic's meaning.",
            "reuse": "Through its spirit of gratitude, Teachers' Day brings joy to schools and encourages students to respect learning.",
            "vi": "Câu kết 'Through its spirit of ...' giàu cảm xúc nhưng vẫn chuẩn mực Informative."
          }
        ],
        "sample": "Christmas, celebrated every year on December 25th, is a joyful winter holiday enjoyed by millions of people around the world, including many families in Vietnam. The holiday began centuries ago as a Christian celebration of peace and kindness, and the tradition of Santa Claus was inspired by Saint Nicholas, a generous bishop known for giving gifts to children. During December, shops, schools, and homes decorate evergreen trees with twinkling lights and shiny ornaments. People also sing cheerful carols, enjoy warm meals, and exchange thoughtful gifts with friends and relatives. In my family, we decorate a small Christmas tree at home, exchange little gifts with my friends at school, and take an evening walk to admire the bright holiday lights downtown. Through its spirit of generosity, Christmas brings warmth to the winter season and encourages people to share kindness with everyone around them.",
        "annotatedSample": "<span class=\"ms-1\">Christmas, celebrated every year on December 25th, is a joyful winter holiday enjoyed by millions of people around the world, including many families in Vietnam.</span> <span class=\"ms-2\">The holiday began centuries ago as a Christian celebration of peace and kindness, and the tradition of Santa Claus was inspired by Saint Nicholas, a generous bishop known for giving gifts to children.</span> <span class=\"ms-3\">During December, shops, schools, and homes decorate evergreen trees with twinkling lights and shiny ornaments. People also sing cheerful carols, enjoy warm meals, and exchange thoughtful gifts with friends and relatives.</span> <span class=\"ms-4\">In my family, we decorate a small Christmas tree at home, exchange little gifts with my friends at school, and take an evening walk to admire the bright holiday lights downtown.</span> <span class=\"ms-5\">Through its spirit of generosity, Christmas brings warmth to the winter season and encourages people to share kindness with everyone around them.</span>",
        "visualCaption": "Key visual facts: evergreen Christmas tree with twinkling lights and ornaments, gift-giving inspired by Saint Nicholas, and cozy winter warmth.",
        "videos": [
          {
            "title": "Christmas Facts for Kids",
            "channel": "Homeschool Pop",
            "url": "https://www.youtube.com/watch?v=sCAnZWzgvSk"
          },
          {
            "title": "Christmas for Kids | 25 December | History & Traditions",
            "channel": "Twinkl USA",
            "url": "https://www.youtube.com/watch?v=GfNOUAsctsA"
          }
        ]
      },
      {
        "id": "halloween",
        "tabLabel": "🎃 8. Halloween (Oct 31)",
        "shortName": "Halloween (October 31st)",
        "parts": [
          {
            "title": "1. TOPIC — Clear Topic Sentence",
            "titleVi": "Câu chủ đề giới thiệu lễ Halloween (31/10) — ngày hội hóa trang mùa thu",
            "think": "What is Halloween, and on what date is it celebrated?",
            "thinkVi": "Halloween là lễ hội gì và diễn ra vào ngày nào?",
            "rawIdea": "Halloween on Oct 31 -> creative autumn festival of costumes, pumpkins & fun",
            "vocab": [
              {
                "w": "creative",
                "en": "full of new ideas",
                "m": "sáng tạo"
              },
              {
                "w": "costumes",
                "en": "special dress-up outfits",
                "m": "trang phục hóa trang"
              },
              {
                "w": "autumn",
                "en": "the fall season",
                "m": "mùa thu"
              }
            ],
            "frames": [
              "Halloween, celebrated on October 31st, is a creative autumn festival known for...",
              "Every October 31st, children and schools in many countries celebrate..."
            ],
            "sentences": [
              "Halloween, celebrated every year on October 31st, is a creative autumn festival known for costumes, carved pumpkins, and playful fun."
            ]
          },
          {
            "title": "2. HISTORY — Real Historical Fact",
            "titleVi": "Nêu nguồn gốc lịch sử thật: lễ hội thu hoạch Samhain của người Celt hơn 2.000 năm trước",
            "think": "Which ancient people started the festival that became Halloween over 2,000 years ago?",
            "thinkVi": "Dân tộc cổ đại nào đã khởi nguồn lễ hội trở thành Halloween hơn 2.000 năm trước?",
            "rawIdea": "over 2,000 years ago -> ancient Celtic harvest festival Samhain -> lit bonfires & wore costumes to welcome winter",
            "vocab": [
              {
                "w": "ancient",
                "en": "from thousands of years ago",
                "m": "cổ đại"
              },
              {
                "w": "bonfires",
                "en": "large outdoor fires",
                "m": "đống lửa lớn"
              },
              {
                "w": "harvest",
                "en": "end-of-season crop gathering",
                "m": "mùa thu hoạch"
              }
            ],
            "frames": [
              "The holiday began over 2,000 years ago with an ancient Celtic harvest festival called Samhain, when people...",
              "Long ago in Europe, people lit bonfires and wore costumes to mark..."
            ],
            "sentences": [
              "The holiday grew from Samhain, an ancient Celtic harvest festival held over 2,000 years ago, when people lit bonfires and wore disguises to mark the end of autumn and the start of winter."
            ]
          },
          {
            "title": "3. DETAILS — Traditions & Facts",
            "titleVi": "Mô tả phong tục khắc bí ngô jack-o'-lantern, hóa trang và xin kẹo trick-or-treating",
            "think": "What famous traditions happen on Halloween today?",
            "thinkVi": "Những phong tục nổi tiếng nào diễn ra vào dịp Halloween ngày nay?",
            "rawIdea": "carve smiling pumpkins (jack-o'-lanterns) + wear creative costumes + go trick-or-treating for candy",
            "vocab": [
              {
                "w": "carve",
                "en": "cut shapes into a pumpkin",
                "m": "khắc, tỉa"
              },
              {
                "w": "disguises",
                "en": "outfits that change how you look",
                "m": "đồ hóa trang"
              },
              {
                "w": "treats",
                "en": "candies and small snacks",
                "m": "bánh kẹo"
              }
            ],
            "frames": [
              "Today, people celebrate by carving pumpkins into glowing jack-o'-lanterns and...",
              "In many neighborhoods, children dress up as superheroes or storybook characters and..."
            ],
            "sentences": [
              "Today, people carve pumpkins into glowing jack-o'-lanterns and decorate doorways with paper bats and spiderwebs. In many countries, children also dress up as superheroes or storybook characters and go trick-or-treating for candy."
            ]
          },
          {
            "title": "4. MY FAMILY — How I Celebrate",
            "titleVi": "Kể cách con và lớp học ở trường đón Halloween thực tế",
            "think": "What fun activities do you join at school or with friends on Halloween?",
            "thinkVi": "Con thường tham gia hoạt động gì cùng bạn bè ở trường vào dịp Halloween?",
            "rawIdea": "wear costume to school Halloween parade + play classroom games + share candy with classmates",
            "vocab": [
              {
                "w": "parade",
                "en": "a fun costume march",
                "m": "buổi diễu hành"
              },
              {
                "w": "classmates",
                "en": "friends in your class",
                "m": "bạn cùng lớp"
              }
            ],
            "frames": [
              "At my school, my classmates and I wear creative costumes for a Halloween parade and...",
              "During the party, we play team games and..."
            ],
            "sentences": [
              "At my school, my classmates and I dress up for a lively costume parade, decorate our classroom with paper pumpkins, and share candy while playing fun team games."
            ]
          },
          {
            "title": "5. CONCLUDE — Concluding Statement",
            "titleVi": "Câu kết tóm ý nghĩa: biến lễ hội cổ xưa thành ngày hội sáng tạo và gắn kết bạn bè",
            "think": "How has Halloween changed from an ancient harvest festival into what kids love today?",
            "thinkVi": "Halloween đã thay đổi từ lễ hội thu hoạch cổ đại thành ngày lễ thú vị ngày nay như thế nào?",
            "rawIdea": "from ancient harvest custom -> lighthearted festival celebrating imagination, creativity, and friendship",
            "vocab": [
              {
                "w": "imagination",
                "en": "creating fun ideas in your mind",
                "m": "trí tưởng tượng"
              },
              {
                "w": "lighthearted",
                "en": "fun and cheerful",
                "m": "vui tươi, nhẹ nhàng"
              }
            ],
            "frames": [
              "Over the centuries, Halloween has grown from an ancient harvest custom into...",
              "Today, this lighthearted festival encourages kids to use their imagination and..."
            ],
            "sentences": [
              "Over the centuries, Halloween has grown from an ancient harvest custom into a lighthearted festival that celebrates imagination, creativity, and friendship."
            ]
          }
        ],
        "reusableStructures": [
          {
            "pattern": "The holiday grew from [origin], an ancient [type] held over [time] ago, when [fact].",
            "why": "Combines a real historical name, time period, and explanation into one crisp W.4.2.b sentence.",
            "reuse": "The festival grew from an autumn harvest custom held centuries ago, when farmers thanked nature.",
            "vi": "Cấu trúc 'grew from ..., an ancient ... held over ... ago, when ...' kể lịch sử cực kỳ chuyên nghiệp."
          },
          {
            "pattern": "Today, people [modern tradition]. In many countries, children also [second tradition].",
            "why": "Creates a smooth time contrast ('over 2,000 years ago' → 'Today') that guides the reader effortlessly.",
            "reuse": "Today, people visit temples and parks. In many cities, families also watch evening fireworks.",
            "vi": "Cặp chuyển thời gian 'Over 2,000 years ago...' → 'Today...' tạo mạch logic hoàn hảo."
          },
          {
            "pattern": "Over the centuries, [Holiday] has grown from [old origin] into [modern meaning].",
            "why": "A brilliant concluding sentence that connects Part 2 (History) back to Part 1 (Topic).",
            "reuse": "Over the centuries, Christmas has grown from a winter religious day into a global season of kindness.",
            "vi": "Câu kết đỉnh cao nối thẳng Lịch sử với Ý nghĩa hiện đại: 'Trải qua nhiều thế kỷ, ... đã phát triển từ ... thành ...'"
          }
        ],
        "sample": "Halloween, celebrated every year on October 31st, is a creative autumn festival known for costumes, carved pumpkins, and playful fun. The holiday grew from Samhain, an ancient Celtic harvest festival held over 2,000 years ago, when people lit bonfires and wore disguises to mark the end of autumn and the start of winter. Today, people carve pumpkins into glowing jack-o'-lanterns and decorate doorways with paper bats and spiderwebs. In many countries, children also dress up as superheroes or storybook characters and go trick-or-treating for candy. At my school, my classmates and I dress up for a lively costume parade, decorate our classroom with paper pumpkins, and share candy while playing fun team games. Over the centuries, Halloween has grown from an ancient harvest custom into a lighthearted festival that celebrates imagination, creativity, and friendship.",
        "annotatedSample": "<span class=\"ms-1\">Halloween, celebrated every year on October 31st, is a creative autumn festival known for costumes, carved pumpkins, and playful fun.</span> <span class=\"ms-2\">The holiday grew from Samhain, an ancient Celtic harvest festival held over 2,000 years ago, when people lit bonfires and wore disguises to mark the end of autumn and the start of winter.</span> <span class=\"ms-3\">Today, people carve pumpkins into glowing jack-o'-lanterns and decorate doorways with paper bats and spiderwebs. In many countries, children also dress up as superheroes or storybook characters and go trick-or-treating for candy.</span> <span class=\"ms-4\">At my school, my classmates and I dress up for a lively costume parade, decorate our classroom with paper pumpkins, and share candy while playing fun team games.</span> <span class=\"ms-5\">Over the centuries, Halloween has grown from an ancient harvest custom into a lighthearted festival that celebrates imagination, creativity, and friendship.</span>",
        "visualCaption": "Key visual facts: glowing carved jack-o'-lantern under the October moon, rooted in the ancient Celtic harvest festival of Samhain.",
        "videos": [
          {
            "title": "Halloween Facts for Kids",
            "channel": "Homeschool Pop",
            "url": "https://www.youtube.com/watch?v=p4mkO7038JY"
          },
          {
            "title": "Everything About Halloween | The Dr. Binocs Show",
            "channel": "Peekaboo Kidz",
            "url": "https://www.youtube.com/watch?v=CMX_xRM0b14"
          }
        ]
      }
    ],
    "skillVideos": [
      {
        "title": "Informational Writing for Kids — Ep 1: What Is It?",
        "channel": "Teaching Without Frills",
        "url": "https://www.youtube.com/watch?v=DN4d76QP_MA"
      },
      {
        "title": "Informational Writing for Kids — Ep 3: Making a Plan",
        "channel": "Teaching Without Frills",
        "url": "https://www.youtube.com/watch?v=ehzBzAo3h44"
      }
    ]
  }
],

  flashcards: [
  {
    "u": "Unit 1: Natural Disasters",
    "e": "🔄",
    "w": "alter",
    "ipa": "/ˈɔːltər/",
    "sio": "AWL-ter",
    "m": "(v.) Thay đổi, biến đổi",
    "d": "To change something.",
    "ex": "A big flood can alter the shape of a riverbank overnight."
  },
  {
    "u": "Unit 1: Natural Disasters",
    "e": "⚠️",
    "w": "hazard",
    "ipa": "/ˈhæzərd/",
    "sio": "HAZ-erd",
    "m": "(n.) Mối nguy hiểm, hiểm họa",
    "d": "Something dangerous that can cause harm.",
    "ex": "Fallen power lines are a serious hazard after a severe storm."
  },
  {
    "u": "Unit 1: Natural Disasters",
    "e": "⛈️",
    "w": "severe",
    "ipa": "/sɪˈvɪr/",
    "sio": "suh-VEER",
    "m": "(adj.) Khắc nghiệt, dữ dội",
    "d": "Very strong, harsh, or bad.",
    "ex": "Severe weather forced our school to close early today."
  },
  {
    "u": "Unit 1: Natural Disasters",
    "e": "🌪️",
    "w": "unpredictable",
    "ipa": "/ˌʌnprɪˈdɪktəbl/",
    "sio": "un-prih-DIK-tuh-bul",
    "m": "(adj.) Khó đoán trước",
    "d": "Hard to know about before it happens.",
    "ex": "An unpredictable mountain storm can arrive without warning."
  },
  {
    "u": "Unit 1: Natural Disasters",
    "e": "🏚️",
    "w": "collapse",
    "ipa": "/kəˈlæps/",
    "sio": "kuh-LAPS",
    "m": "(v.) Sụp đổ",
    "d": "To fall down suddenly.",
    "ex": "The strong winds made the old wooden bridge collapse."
  },
  {
    "u": "Unit 1: Natural Disasters",
    "e": "🚨",
    "w": "crisis",
    "ipa": "/ˈkraɪsɪs/",
    "sio": "KRY-sis",
    "m": "(n.) Cuộc khủng hoảng, tình huống khẩn cấp",
    "d": "A dangerous or difficult situation.",
    "ex": "Rescue workers help people during a flood or other crisis."
  },
  {
    "u": "Unit 1: Natural Disasters",
    "e": "💥",
    "w": "destruction",
    "ipa": "/dɪˈstrʌkʃn/",
    "sio": "dih-STRUK-shun",
    "m": "(n.) Sự tàn phá",
    "d": "Great damage or ruin.",
    "ex": "The flood caused great destruction in the small village."
  },
  {
    "u": "Unit 1: Natural Disasters",
    "e": "📊",
    "w": "substantial",
    "ipa": "/səbˈstænʃl/",
    "sio": "sub-STAN-shul",
    "m": "(adj.) Đáng kể, số lượng lớn",
    "d": "Large in amount, size, or importance.",
    "ex": "A substantial number of students joined the science club."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "🦁",
    "w": "predator",
    "ipa": "/ˈpredətər/",
    "sio": "PRED-uh-ter",
    "m": "(n.) Động vật săn mồi",
    "d": "An animal that hunts and eats other animals.",
    "ex": "The eagle is a sharp-eyed predator in the sky."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "🐇",
    "w": "prey",
    "ipa": "/preɪ/",
    "sio": "PRAY",
    "m": "(n.) Con mồi",
    "d": "An animal that is hunted and eaten by another animal.",
    "ex": "Wild rabbits are prey for foxes and hungry owls."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "🧬",
    "w": "inherit",
    "ipa": "/ɪnˈherɪt/",
    "sio": "in-HAIR-it",
    "m": "(v.) Thừa hưởng, di truyền",
    "d": "To get traits or things from your parents.",
    "ex": "Polar bear cubs inherit thick white fur from their parents."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "🦎",
    "w": "camouflaged",
    "ipa": "/ˈkæməflɑːʒd/",
    "sio": "KAM-uh-flahzhd",
    "m": "(adj.) Được ngụy trang",
    "d": "Hidden because it looks like its surroundings.",
    "ex": "A camouflaged green insect is very hard for birds to spot."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "🐆",
    "w": "pounces",
    "ipa": "/ˈpaʊnsɪz/",
    "sio": "POWN-siz",
    "m": "(v.) Vồ lấy, nhảy chồm lên nhanh",
    "d": "Jumps on something suddenly to catch it.",
    "ex": "When a cat pounces, it jumps on its toy mouse very quickly."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "😠",
    "w": "cranky",
    "ipa": "/ˈkræŋki/",
    "sio": "KRANG-kee",
    "m": "(adj.) Cáu kỉnh, dễ bực mình",
    "d": "Grumpy and easily annoyed.",
    "ex": "He gets cranky when he does not get enough sleep."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "🧊",
    "w": "brittle",
    "ipa": "/ˈbrɪtl/",
    "sio": "BRIT-ul",
    "m": "(adj.) Giòn, dễ vỡ",
    "d": "Hard, but breaks easily.",
    "ex": "Thin ice on the pond is brittle and unsafe to walk on."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "🥁",
    "w": "vibrations",
    "ipa": "/vaɪˈbreɪʃnz/",
    "sio": "vy-BRAY-shunz",
    "m": "(n.) Sự rung động",
    "d": "Quick back-and-forth movements.",
    "ex": "I could feel the loud vibrations of the drum in my chest."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "☠️",
    "w": "poisonous",
    "ipa": "/ˈpɔɪzənəs/",
    "sio": "POY-zuh-nus",
    "m": "(adj.) Có độc",
    "d": "Containing poison that can harm or kill.",
    "ex": "Do not touch that bright red plant because it is poisonous!"
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "🎵",
    "w": "familiar",
    "ipa": "/fəˈmɪliər/",
    "sio": "fuh-MIL-yer",
    "m": "(adj.) Quen thuộc",
    "d": "Well known or easily recognized.",
    "ex": "This song sounds familiar; I think I have heard it before."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "🎨",
    "w": "creative",
    "ipa": "/kriˈeɪtɪv/",
    "sio": "kree-AY-tiv",
    "m": "(adj.) Sáng tạo",
    "d": "Having original and imaginative ideas.",
    "ex": "Nam is very creative and made a robot out of old boxes."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "💧",
    "w": "dribbles",
    "ipa": "/ˈdrɪblz/",
    "sio": "DRIB-ulz",
    "m": "(v.) Nhỏ giọt, chảy rỉ rả",
    "d": "Flows or falls slowly in small drops.",
    "ex": "Water dribbles slowly from the leaky kitchen tap."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "🦉",
    "w": "extraordinary",
    "ipa": "/ɪkˈstrɔːrdəneri/",
    "sio": "ik-STROR-duh-nair-ee",
    "m": "(adj.) Phi thường, đặc biệt",
    "d": "Very unusual, remarkable, or amazing.",
    "ex": "The owl has an extraordinary ability to see clearly at night."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "😤",
    "w": "annoyed",
    "ipa": "/əˈnɔɪd/",
    "sio": "uh-NOYD",
    "m": "(adj.) Bực mình, khó chịu",
    "d": "Slightly angry or bothered.",
    "ex": "My little sister was annoyed when I took her toy."
  },
  {
    "u": "Unit 2: Animal Survival",
    "e": "🙅",
    "w": "selfish",
    "ipa": "/ˈselfɪʃ/",
    "sio": "SEL-fish",
    "m": "(adj.) Ích kỷ",
    "d": "Caring only about yourself and not others.",
    "ex": "It is selfish to keep all the snacks without sharing."
  },
  {
    "u": "Unit 3: Community",
    "e": "🏢",
    "w": "enterprise",
    "ipa": "/ˈentərpraɪz/",
    "sio": "EN-ter-pryze",
    "m": "(n.) Doanh nghiệp, dự án mới",
    "d": "A business or a bold new project.",
    "ex": "Starting a neighborhood recycling club was an exciting enterprise."
  },
  {
    "u": "Unit 3: Community",
    "e": "💰",
    "w": "funds",
    "ipa": "/fʌndz/",
    "sio": "FUNDZ",
    "m": "(n.) Nguồn quỹ, tiền quyên góp",
    "d": "Money saved or collected for a purpose.",
    "ex": "Our class raised funds to buy new storybooks for the library."
  },
  {
    "u": "Unit 3: Community",
    "e": "📢",
    "w": "commotion",
    "ipa": "/kəˈmoʊʃn/",
    "sio": "kuh-MOH-shun",
    "m": "(n.) Sự náo loạn, ồn ào hỗn loạn",
    "d": "A noisy, confused activity or disturbance.",
    "ex": "There was a loud commotion outside the school hall."
  },
  {
    "u": "Unit 3: Community",
    "e": "⭐",
    "w": "specialty",
    "ipa": "/ˈspeʃəlti/",
    "sio": "SPESH-ul-tee",
    "m": "(n.) Sở trường, chuyên môn, đặc sản",
    "d": "Something a person is very good at or known for.",
    "ex": "Baking apple pie is my grandmother's specialty."
  },
  {
    "u": "Unit 3: Community",
    "e": "🏘️",
    "w": "residents",
    "ipa": "/ˈrezɪdənts/",
    "sio": "REZ-ih-dunts",
    "m": "(n.) Cư dân",
    "d": "People who live in a certain place.",
    "ex": "Local residents worked together to clean up the community park."
  },
  {
    "u": "Unit 3: Community",
    "e": "✊",
    "w": "boycott",
    "ipa": "/ˈbɔɪkɑːt/",
    "sio": "BOY-kot",
    "m": "(v.) Tẩy chay",
    "d": "To refuse to buy or use something to make a change.",
    "ex": "Many people decided to boycott single-use plastic bags to protect nature."
  },
  {
    "u": "Unit 3: Community",
    "e": "🌾",
    "w": "agriculture",
    "ipa": "/ˈæɡrɪkʌltʃər/",
    "sio": "AG-rih-kul-cher",
    "m": "(n.) Nông nghiệp",
    "d": "Growing plants and raising animals for food.",
    "ex": "Modern agriculture helps provide fresh vegetables for the whole city."
  },
  {
    "u": "Unit 3: Community",
    "e": "🤔",
    "w": "hesitated",
    "ipa": "/ˈhezɪteɪtɪd/",
    "sio": "HEZ-ih-tay-tid",
    "m": "(v.) Do dự, ngập ngừng",
    "d": "Paused because of being unsure.",
    "ex": "Maya hesitated before she jumped into the deep pool."
  },
  {
    "u": "Unit 3: Community",
    "e": "😳",
    "w": "humiliated",
    "ipa": "/hjuːˈmɪlieɪtɪd/",
    "sio": "hyoo-MIL-ee-ay-tid",
    "m": "(adj.) Xấu hổ, bẽ mặt",
    "d": "Made to feel very embarrassed or ashamed.",
    "ex": "He felt humiliated when he forgot his lines on stage."
  },
  {
    "u": "Unit 3: Community",
    "e": "💡",
    "w": "innovative",
    "ipa": "/ˈɪnəveɪtɪv/",
    "sio": "IN-uh-vay-tiv",
    "m": "(adj.) Sáng tạo, đổi mới",
    "d": "New, original, and creative.",
    "ex": "She came up with an innovative way to save rainwater."
  },
  {
    "u": "Unit 3: Community",
    "e": "📅",
    "w": "routine",
    "ipa": "/ruːˈtiːn/",
    "sio": "roo-TEEN",
    "m": "(n.) Thói quen hằng ngày",
    "d": "Something you do the same way every day.",
    "ex": "Brushing my teeth and reading are part of my evening routine."
  },
  {
    "u": "Unit 3: Community",
    "e": "🦶",
    "w": "gingerly",
    "ipa": "/ˈdʒɪndʒərli/",
    "sio": "JIN-jer-lee",
    "m": "(adv.) Rất cẩn trọng, rón rén",
    "d": "Very carefully or cautiously.",
    "ex": "She walked gingerly around the broken glass on the floor."
  },
  {
    "u": "Unit 3: Community",
    "e": "🌧️",
    "w": "prevalent",
    "ipa": "/ˈprevələnt/",
    "sio": "PREV-uh-lunt",
    "m": "(adj.) Phổ biến, thường xảy ra",
    "d": "Common or widespread in a place or time.",
    "ex": "Heavy rain is very prevalent during the summer rainy season."
  },
  {
    "u": "Unit 3: Community",
    "e": "🗣️",
    "w": "advise",
    "ipa": "/ədˈvaɪz/",
    "sio": "ad-VYZ",
    "m": "(v.) Khuyên bảo, tư vấn",
    "d": "To give helpful suggestions or guidance.",
    "ex": "Can you advise me on which adventure book to read next?"
  },
  {
    "u": "Unit 3: Community",
    "e": "✨",
    "w": "inspiration",
    "ipa": "/ˌɪnspəˈreɪʃn/",
    "sio": "in-spuh-RAY-shun",
    "m": "(n.) Nguồn cảm hứng",
    "d": "A person or thing that motivates you to do great things.",
    "ex": "My grandmother is my inspiration because she never gives up."
  },
  {
    "u": "Unit 3: Community",
    "e": "❤️",
    "w": "compassionate",
    "ipa": "/kəmˈpæʃənət/",
    "sio": "kum-PASH-uh-nut",
    "m": "(adj.) Giàu lòng trắc ẩn, nhân hậu",
    "d": "Showing kindness and care for others.",
    "ex": "The compassionate nurse was very kind to all the sick children."
  },
  {
    "u": "Unit 3: Community",
    "e": "⚙️",
    "w": "process",
    "ipa": "/ˈprɑːses/",
    "sio": "PRAH-ses",
    "m": "(n.) Quy trình, quá trình",
    "d": "A series of steps to achieve a result.",
    "ex": "Making paper from recycled pulp is a long process with many steps."
  },
  {
    "u": "Unit 3: Community",
    "e": "🤝",
    "w": "organizations",
    "ipa": "/ˌɔːrɡənəˈzeɪʃnz/",
    "sio": "or-guh-nuh-ZAY-shunz",
    "m": "(n.) Các tổ chức",
    "d": "Groups of people working together for a shared purpose.",
    "ex": "Many organizations in our city help collect food for families in need."
  },
  {
    "u": "Unit 3: Community",
    "e": "🎓",
    "w": "qualified",
    "ipa": "/ˈkwɑːlɪfaɪd/",
    "sio": "KWAH-lih-fyd",
    "m": "(adj.) Có trình độ chuyên môn, đủ tiêu chuẩn",
    "d": "Having the training or skills needed for a job.",
    "ex": "Only a qualified doctor can tell you which medicine to take."
  },
  {
    "u": "Unit 3: Community",
    "e": "✅",
    "w": "accountable",
    "ipa": "/əˈkaʊntəbl/",
    "sio": "uh-KOWN-tuh-bul",
    "m": "(adj.) Chịu trách nhiệm",
    "d": "Responsible for your actions or duties.",
    "ex": "Every student is accountable for completing their own homework."
  },
  {
    "u": "Unit 3: Community",
    "e": "🆘",
    "w": "desperately",
    "ipa": "/ˈdespərətli/",
    "sio": "DES-per-ut-lee",
    "m": "(adv.) Tuyệt vọng, cuống cuồng",
    "d": "In a way that shows extreme urgency or need.",
    "ex": "The lost puppy desperately looked around for its owner."
  },
  {
    "u": "Unit 3: Community",
    "e": "🏆",
    "w": "exceptional",
    "ipa": "/ɪkˈsepʃənl/",
    "sio": "ik-SEP-shuh-nul",
    "m": "(adj.) Xuất sắc, phi thường",
    "d": "Unusually good; much better than average.",
    "ex": "Lan is an exceptional student who always gets top marks."
  },
  {
    "u": "Unit 3: Community",
    "e": "🏗️",
    "w": "undertaking",
    "ipa": "/ˌʌndərˈteɪkɪŋ/",
    "sio": "un-der-TAY-king",
    "m": "(n.) Dự án / công việc lớn",
    "d": "A large, important, or difficult project.",
    "ex": "Building a brand-new school for the town is a big undertaking."
  },
  {
    "u": "Unit 3: Community",
    "e": "😣",
    "w": "frustrated",
    "ipa": "/ˈfrʌstreɪtɪd/",
    "sio": "FRUS-tray-tid",
    "m": "(adj.) Nản lòng, bực bội",
    "d": "Feeling upset because you cannot do or achieve something.",
    "ex": "Tom felt frustrated because his kite would not fly."
  },
  {
    "u": "Unit 3: Community",
    "e": "🌱",
    "w": "mature",
    "ipa": "/məˈtʃʊr/",
    "sio": "muh-CHOOR",
    "m": "(adj.) Trưởng thành, chín chắn",
    "d": "Behaving in a sensible, grown-up way.",
    "ex": "Helping younger siblings shows a very mature attitude."
  },
  {
    "u": "Reading: Believe It or Not",
    "e": "✨",
    "w": "glinted",
    "ipa": "/ˈɡlɪntɪd/",
    "sio": "GLIN-tid",
    "m": "(v.) Lóe sáng, ánh lên",
    "d": "Gave out small flashes of light.",
    "ex": "Mr. Conroy's brass-rimmed glasses glinted in the late afternoon sunlight."
  },
  {
    "u": "Reading: Believe It or Not",
    "e": "👂",
    "w": "attentive",
    "ipa": "/əˈtentɪv/",
    "sio": "uh-TEN-tiv",
    "m": "(adj.) Chăm chú, chú tâm",
    "d": "Paying close and careful attention.",
    "ex": "Edwin always liked to show how attentive and curious he was in class."
  },
  {
    "u": "Reading: Believe It or Not",
    "e": "🌟",
    "w": "enthusiastic",
    "ipa": "/ɪnˌθuːziˈæstɪk/",
    "sio": "in-thoo-zee-AS-tik",
    "m": "(adj.) Nhiệt tình, hào hứng",
    "d": "Showing strong excitement and interest.",
    "ex": "When something caught Marianne's interest, she could be very enthusiastic."
  },
  {
    "u": "Reading: Believe It or Not",
    "e": "🙏",
    "w": "pleaded",
    "ipa": "/ˈpliːdɪd/",
    "sio": "PLEE-did",
    "m": "(v.) Nài nỉ, van xin",
    "d": "Asked in a very strong, emotional way.",
    "ex": "'Come on, Mr. Conroy, tell us!' Marianne pleaded."
  },
  {
    "u": "Reading: Believe It or Not",
    "e": "🏙️",
    "w": "overcrowded",
    "ipa": "/ˌoʊvərˈkraʊdɪd/",
    "sio": "oh-ver-KROW-did",
    "m": "(adj.) Quá đông đúc, chật chội",
    "d": "Filled with too many people or things.",
    "ex": "Mr. Conroy told us about his planet, which was severely overcrowded."
  },
  {
    "u": "Reading: Believe It or Not",
    "e": "🔎",
    "w": "investigate",
    "ipa": "/ɪnˈvestɪɡeɪt/",
    "sio": "in-VES-tih-gayt",
    "m": "(v.) Điều tra, khảo sát, thám hiểm",
    "d": "To examine or study something carefully.",
    "ex": "The scientists sent an astronaut to investigate the blue planet."
  },
  {
    "u": "Reading: Believe It or Not",
    "e": "😲",
    "w": "appalled",
    "ipa": "/əˈpɔːld/",
    "sio": "uh-PAWLD",
    "m": "(adj.) Sững sờ, sửng sốt",
    "d": "Shocked and deeply surprised.",
    "ex": "Mr. Conroy looked appalled when Marianne called his story a lie."
  },
  {
    "u": "Reading: Believe It or Not",
    "e": "🗣️",
    "w": "stammered",
    "ipa": "/ˈstæmərd/",
    "sio": "STAM-erd",
    "m": "(v.) Nói lắp bắp",
    "d": "Spoke with sudden pauses or repeating sounds.",
    "ex": "'A lie, Marianne?' he stammered in surprise."
  },
  {
    "u": "Reading: Believe It or Not",
    "e": "💭",
    "w": "reconsidered",
    "ipa": "/ˌriːkənˈsɪdərd/",
    "sio": "ree-kun-SID-erd",
    "m": "(v.) Suy nghĩ lại, cân nhắc lại",
    "d": "Thought again about something and changed your mind.",
    "ex": "Marianne reconsidered and said, 'I meant a tall tale, a story.'"
  },
  {
    "u": "Reading: Believe It or Not",
    "e": "😳",
    "w": "blushing",
    "ipa": "/ˈblʌʃɪŋ/",
    "sio": "BLUSH-ing",
    "m": "(v.) Đỏ mặt (vì ngượng)",
    "d": "Turning red in the face from embarrassment.",
    "ex": "'Thank you, Mr. Conroy,' Nina said, blushing."
  },
  {"u": "Unit 4 (Mở rộng)", "e": "🛡️", "w": "careful", "ipa": "/ˈkerfl/", "sio": "KAIR-ful", "m": "Cẩn thận, đầy sự cẩn trọng", "ex": "Be careful when you cross the busy street!", "d": "(adj.) Full of care; paying close attention."},
  {"u": "Unit 4 (Mở rộng)", "e": "⚡", "w": "careless", "ipa": "/ˈkerləs/", "sio": "KAIR-lus", "m": "Bất cẩn, thiếu cẩn thận", "ex": "A careless mistake cost him two points on the quiz.", "d": "(adj.) Not paying enough attention; without care."},
  {"u": "Unit 4 (Mở rộng)", "e": "🌸", "w": "beautify", "ipa": "/ˈbjuːtɪfaɪ/", "sio": "BYOO-tih-fy", "m": "Làm đẹp, tô điểm", "ex": "Students planted bright flowers to beautify the school yard.", "d": "(v.) To make a place or thing look more beautiful."},
  {"u": "Unit 4 (Mở rộng)", "e": "🔓", "w": "unlock", "ipa": "/ʌnˈlɑːk/", "sio": "un-LOK", "m": "Mở khóa", "ex": "Use the silver key to unlock the front door.", "d": "(v.) To open a lock using a key or code."},
  {"u": "Unit 4 (Mở rộng)", "e": "🔮", "w": "predict", "ipa": "/prɪˈdɪkt/", "sio": "prih-DIKT", "m": "Dự đoán", "ex": "Scientists use radar to predict where a storm will move.", "d": "(v.) To say what you think will happen in the future."},
  {"u": "Unit 4 (Mở rộng)", "e": "🔭", "w": "astronomy", "ipa": "/əˈstrɑːnəmi/", "sio": "uh-STRON-uh-mee", "m": "Thiên văn học", "ex": "Minh loves studying astronomy with his new telescope.", "d": "(n.) The scientific study of stars, planets, and space."},
  {"u": "Unit 4 (Mở rộng)", "e": "🌌", "w": "astronomer", "ipa": "/əˈstrɑːnəmər/", "sio": "uh-STRON-uh-mer", "m": "Nhà thiên văn học", "ex": "The astronomer discovered a bright new comet last night.", "d": "(n.) A scientist who studies stars, moons, and planets."},
  {"u": "Unit 4 (Mở rộng)", "e": "☄️", "w": "asteroid", "ipa": "/ˈæstərɔɪd/", "sio": "AS-tuh-royd", "m": "Tiểu hành tinh", "ex": "A rocky asteroid flew past Mars in outer space.", "d": "(n.) A small rocky object that travels around the sun."},
  {"u": "Unit 4 (Mở rộng)", "e": "🤔", "w": "reconsider", "ipa": "/ˌriːkənˈsɪdər/", "sio": "ree-kun-SID-er", "m": "Cân nhắc lại", "ex": "Please reconsider joining the school art club with us.", "d": "(v.) To think about a decision again in order to change it."},
  {"u": "Unit 4 (Mở rộng)", "e": "🏛️", "w": "commemorate", "ipa": "/kəˈmeməreɪt/", "sio": "kuh-MEM-uh-rayt", "m": "Tưởng nhớ, kỷ niệm", "ex": "Vietnam National Day helps commemorate September 2, 1945.", "d": "(v.) To honor and remember an important person or historical event."},
  {"u": "Unit 4 (Mở rộng)", "e": "🏺", "w": "heritage", "ipa": "/ˈherɪtɪdʒ/", "sio": "HAIR-ih-tij", "m": "Di sản văn hóa", "ex": "Traditional folk songs are a proud part of our cultural heritage.", "d": "(n.) Valued traditions, history, and culture passed down through generations."},
  {"u": "Unit 4 (Mở rộng)", "e": "🧧", "w": "symbolize", "ipa": "/ˈsɪmbəlaɪz/", "sio": "SIM-buh-lyz", "m": "Tượng trưng cho", "ex": "Square banh chung cakes symbolize the Earth and gratitude.", "d": "(v.) To stand for or represent an important idea."},
  {"u": "Unit 4 (Mở rộng)", "e": "💐", "w": "gratitude", "ipa": "/ˈɡrætɪtuːd/", "sio": "GRAT-ih-tood", "m": "Lòng biết ơn", "ex": "Students bring flowers on November 20th to show their gratitude.", "d": "(n.) A warm feeling of being thankful and appreciative."},
  {"u": "Unit 4 (Mở rộng)", "e": "🕯️", "w": "ancestors", "ipa": "/ˈænsestərz/", "sio": "AN-ses-terz", "m": "Tổ tiên", "ex": "During Tet, Vietnamese families light incense to honor their ancestors.", "d": "(n.) Family members who lived many generations ago."},
  {"u": "Unit 4 (Mở rộng)", "e": "🏮", "w": "tradition", "ipa": "/trəˈdɪʃn/", "sio": "truh-DISH-un", "m": "Truyền thống", "ex": "Carrying star-shaped lanterns is a joyful Mid-Autumn tradition.", "d": "(n.) A custom or belief passed down from parents to children."},
  {"u": "Unit 4 (Mở rộng)", "e": "📌", "w": "evidence", "ipa": "/ˈevɪdəns/", "sio": "EV-ih-duns", "m": "Dẫn chứng, bằng chứng", "ex": "Always point to one sentence of evidence before circling your answer.", "d": "(n.) Facts or clues in a text that prove an answer is true."},
  {"u": "Unit 4 (Mở rộng)", "e": "🎙️", "w": "narrator", "ipa": "/ˈnæreɪtər/", "sio": "NAIR-ay-ter", "m": "Người kể chuyện", "ex": "Nina is the first-person narrator in the story 'Believe It or Not'.", "d": "(n.) The person or voice who tells a story."},
  {"u": "Unit 4 (Mở rộng)", "e": "🔢", "w": "sequence", "ipa": "/ˈsiːkwəns/", "sio": "SEE-kwuns", "m": "Trình tự sự kiện", "ex": "Putting story cards in the right sequence helps you understand the plot.", "d": "(n.) The exact order in which events happen from start to finish."},
  {"u": "Unit 4 (Mở rộng)", "e": "💡", "w": "theme", "ipa": "/θiːm/", "sio": "THEEM", "m": "Chủ đề, bài học", "ex": "The theme of the story is that tales can teach important lessons.", "d": "(n.) The central message or life lesson a story teaches readers."},
  {"u": "Unit 4 (Mở rộng)", "e": "🧱", "w": "clause", "ipa": "/klɔːz/", "sio": "KLAWZ", "m": "Mệnh đề", "ex": "An independent clause can stand alone as a complete sentence.", "d": "(n.) A group of words that has both a subject and a predicate."},
  {"u": "Unit 4 (Mở rộng)", "e": "🔗", "w": "compound", "ipa": "/ˈkɑːmpaʊnd/", "sio": "KOM-pownd", "m": "Ghép (câu ghép)", "ex": "A compound sentence joins two complete thoughts with a comma and FANBOYS.", "d": "(adj.) Made by joining two or more equal parts together."},
  {"u": "Unit 4 (Mở rộng)", "e": "🎉", "w": "celebration", "ipa": "/ˌselɪˈbreɪʃn/", "sio": "sel-uh-BRAY-shun", "m": "Lễ kỷ niệm", "ex": "Tet is the biggest family celebration of the year in Vietnam.", "d": "(n.) A joyful special event or party for an important occasion."}
],

  knowledgeHtml: `
    <div class="card k-section gram-card gc-blue" id="k-phonics-vowels" data-group="I. PHONICS &amp; WORD STUDY" data-nav="1.1 Long &amp; Short Vowels">
      <div class="card-title"><span>🔊 1.1 LONG VOWELS &amp; SHORT VOWELS (Kèm Phiên Âm IPA Chi Tiết)</span><span class="badge b-blue">Phonics Ex 1–2</span></div>
      <div class="chant-box">
        <div class="chant-head">🎵 KHẨU QUYẾT NHỚ LONG VOWELS <span class="badge b-purple">Quy tắc Vowel Teams &amp; Magic E</span></div>
        <div class="chant-rule">
          <b>📌 Quy tắc rõ ràng:</b>
          <ul class="indent-list">
            <li><b>1. Vowel Teams:</b> 2 nguyên âm đứng cạnh nhau thì chữ thứ nhất đọc dài giống tên chữ cái (<i>ai, ay, ee, ea, ie, oa, oe</i>).</li>
            <li><b>2. Magic E (Silent E):</b> Chữ <code>e</code> cuối từ câm nhưng làm nguyên âm phía trước đọc dài (<i>slice, stove</i>).</li>
            <li><b>3. Cụm <code>igh / eigh</code>:</b> Chữ <code>gh</code> câm, chỉ đọc nguyên âm đứng trước (<i>eight, sigh, height</i>).</li>
          </ul>
        </div>
        <div class="chant-legend">
          <span>🔎 <b>Cách nhìn màu:</b></span>
          <span><span class="vt-pair"><span class="vt-talk">Chữ ĐỎ ĐẬM</span><span class="vt-silent">chữ xanh nghiêng</span></span> = gạch chân cả cặp (chữ đầu đọc to, chữ sau câm)</span>
          <span><span class="gh-wrap"><span class="gh-silent">gh</span></span> = gạch ngang là câm</span>
        </div>
        <div class="chant-rhyme">
          🎶 <b>1. Hai nguyên âm đi đôi — Chữ đầu lên tiếng thôi!</b>
          <div class="ph-demo-row">
            <span class="ph-demo-word">cl<span class="vt-pair"><span class="vt-talk">a</span><span class="vt-silent">i</span></span>m <span class="ipa">/kleɪm/</span></span>
            <span class="ph-demo-word">d<span class="vt-pair"><span class="vt-talk">a</span><span class="vt-silent">y</span></span> <span class="ipa">/deɪ/</span></span>
            <span class="ph-demo-word">br<span class="vt-pair"><span class="vt-talk">e</span><span class="vt-silent">a</span></span>the <span class="ipa">/briːð/</span></span>
            <span class="ph-demo-word">g<span class="vt-pair"><span class="vt-talk">o</span><span class="vt-silent">a</span></span>l <span class="ipa">/ɡoʊl/</span></span>
            <span class="ph-demo-word">w<span class="vt-pair"><span class="vt-talk">o</span><span class="vt-silent">e</span></span> <span class="ipa">/woʊ/</span></span>
          </div>
          🎶 <b>2. Chữ E cuối đứng im hơi — Nhảy qua một chữ, nguyên âm đọc dài!</b>
          <div class="ph-demo-row">
            <span class="ph-demo-word">sl<span class="me-wrap"><span class="vt-talk">i</span>c<span class="vt-silent">e</span></span> <span class="ipa">/slaɪs/</span></span>
            <span class="ph-demo-word">st<span class="me-wrap"><span class="vt-talk">o</span>v<span class="vt-silent">e</span></span> <span class="ipa">/stoʊv/</span></span>
          </div>
          🎶 <b>3. Gặp GH nhớ đừng đọc — Kéo dài âm trước là xong ngay!</b>
          <div class="ph-demo-row">
            <span class="ph-demo-word"><span class="gh-wrap"><span class="vt-talk">ei</span><span class="gh-silent">gh</span></span>t <span class="ipa">/eɪt/</span></span>
            <span class="ph-demo-word">s<span class="gh-wrap"><span class="vt-talk">i</span><span class="gh-silent">gh</span></span> <span class="ipa">/saɪ/</span></span>
            <span class="ph-demo-word">h<span class="gh-wrap"><span class="vt-talk">ei</span><span class="gh-silent">gh</span></span>t <span class="ipa">/haɪt/</span></span>
          </div>
        </div>
      </div>
      <div class="rule-card" style="margin-bottom:12px;">
        <b>🌟 NGUYÊN ÂM DÀI (LONG VOWELS — đọc giống tên chữ cái, kèm IPA cấu tạo âm):</b>
        <ul class="indent-list">
          <li><b>Long a <span class="hl-red">/eɪ/</span></b> (các cụm chữ: <code>eigh, ai, ey, ea, ay</code>):<br/>
            <button class="ph-chip" onclick="SQAudio.speakWord('eight')">🔊 <span class="u-mark">eigh</span>t <span class="ipa">/eɪt/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('claim')">🔊 cl<span class="u-mark">ai</span>m <span class="ipa">/kleɪm/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('obey')">🔊 ob<span class="u-mark">ey</span> <span class="ipa">/oʊˈbeɪ/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('break')">🔊 br<span class="u-mark">ea</span>k <span class="ipa">/breɪk/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('day')">🔊 d<span class="u-mark">ay</span> <span class="ipa">/deɪ/</span></button>
          </li>
          <li><b>Long e <span class="hl-red">/iː/</span></b> (các cụm chữ: <code>ie, ey, ee, ea</code>):<br/>
            <button class="ph-chip" onclick="SQAudio.speakWord('chief')">🔊 ch<span class="u-mark">ie</span>f <span class="ipa">/tʃiːf/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('honey')">🔊 hon<span class="u-mark">ey</span> <span class="ipa">/ˈhʌni/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('speech')">🔊 sp<span class="u-mark">ee</span>ch <span class="ipa">/spiːtʃ/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('breathe')">🔊 br<span class="u-mark">ea</span>the <span class="ipa">/briːð/</span></button>
          </li>
          <li><b>Long i <span class="hl-red">/aɪ/</span></b> (các cụm chữ: <code>igh, i_e, y, eigh</code>):<br/>
            <button class="ph-chip" onclick="SQAudio.speakWord('sigh')">🔊 s<span class="u-mark">igh</span> <span class="ipa">/saɪ/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('slice')">🔊 sl<span class="u-mark">i</span>c<span class="u-mark">e</span> <span class="ipa">/slaɪs/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('shy')">🔊 sh<span class="u-mark">y</span> <span class="ipa">/ʃaɪ/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('height')">🔊 h<span class="u-mark">eigh</span>t <span class="ipa">/haɪt/</span></button>
          </li>
          <li><b>Long o <span class="hl-red">/oʊ/</span></b> (các cụm chữ: <code>oa, oe, o_e</code>):<br/>
            <button class="ph-chip" onclick="SQAudio.speakWord('goal')">🔊 g<span class="u-mark">oa</span>l <span class="ipa">/ɡoʊl/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('woe')">🔊 w<span class="u-mark">oe</span> <span class="ipa">/woʊ/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('stove')">🔊 st<span class="u-mark">o</span>v<span class="u-mark">e</span> <span class="ipa">/stoʊv/</span></button>
          </li>
        </ul>
      </div>
      <div class="rule-card">
        <b>🎵 NGUYÊN ÂM NGẮN &amp; CẶP VẦN (SHORT VOWELS — RHYMING, bấm để nghe từng từ):</b>
        <ul class="indent-list">
          <li><b>Short o <span class="hl-red">/ɑː/</span>:</b>
            <button class="ph-chip" onclick="SQAudio.speakWord('clock')">🔊 clock <span class="ipa">/klɑːk/</span></button> ↔
            <button class="ph-chip" onclick="SQAudio.speakWord('dock')">🔊 dock <span class="ipa">/dɑːk/</span></button>
          </li>
          <li><b>Short a <span class="hl-red">/æ/</span>:</b>
            <button class="ph-chip" onclick="SQAudio.speakWord('dash')">🔊 dash <span class="ipa">/dæʃ/</span></button> ↔
            <button class="ph-chip" onclick="SQAudio.speakWord('cash')">🔊 cash <span class="ipa">/kæʃ/</span></button> &nbsp;|&nbsp;
            <button class="ph-chip" onclick="SQAudio.speakWord('stand')">🔊 stand <span class="ipa">/stænd/</span></button> ↔
            <button class="ph-chip" onclick="SQAudio.speakWord('band')">🔊 band <span class="ipa">/bænd/</span></button>
          </li>
          <li><b>Short i <span class="hl-red">/ɪ/</span>:</b>
            <button class="ph-chip" onclick="SQAudio.speakWord('pill')">🔊 pill <span class="ipa">/pɪl/</span></button> ↔
            <button class="ph-chip" onclick="SQAudio.speakWord('mill')">🔊 mill <span class="ipa">/mɪl/</span></button> &nbsp;|&nbsp;
            <button class="ph-chip" onclick="SQAudio.speakWord('trim')">🔊 trim <span class="ipa">/trɪm/</span></button> ↔
            <button class="ph-chip" onclick="SQAudio.speakWord('gym')">🔊 gym <span class="ipa">/dʒɪm/</span></button>
          </li>
          <li><b>Short e <span class="hl-red">/e/</span>:</b>
            <button class="ph-chip" onclick="SQAudio.speakWord('health')">🔊 health <span class="ipa">/helθ/</span></button> ↔
            <button class="ph-chip" onclick="SQAudio.speakWord('wealth')">🔊 wealth <span class="ipa">/welθ/</span></button>
          </li>
        </ul>
      </div>
    </div>

    <div class="card k-section gram-card gc-teal" id="k-phonics-softcg" data-group="I. PHONICS &amp; WORD STUDY" data-nav="1.2 Soft C /s/ &amp; Soft G /dʒ/">
      <div class="card-title"><span>🐍 3. SOFT c /s/ &amp; SOFT g /dʒ/ (Kèm Phiên Âm IPA Chi Tiết)</span><span class="badge b-teal">Phonics Ex 4</span></div>
      <div class="chant-box">
        <div class="chant-head">🎵 KHẨU QUYẾT "GENTLE CINDY" <span class="badge b-teal">Mẹo Phonics nổi tiếng lớp 4</span></div>
        <div class="chant-rule">
          <b>📌 Quy tắc rõ ràng:</b>
          <ul class="indent-list">
            <li><b>Âm MỀM (Soft C / Soft G):</b> Khi chữ <b>C</b> hoặc <b>G</b> đứng ngay trước 3 chữ cái <span class="hl-red">E – I – Y</span> → đọc là <b>Soft C = /s/</b> và <b>Soft G = /dʒ/</b>.</li>
            <li><b>Âm CỨNG (Hard C / Hard G):</b> Khi đứng trước <i>A, O, U</i> → giữ nguyên âm cứng (<b>/k/</b> như <i>cat</i>, <b>/g/</b> như <i>goal</i>).</li>
            <li><b>💡 Mẹo hình ảnh:</b> Nhớ khuôn mặt cô bé <b><u>Ge</u>ntle <u>Ci</u>nd<u>y</u></b> — Mắt chữ <b>E</b>, Mũi chữ <b>I</b>, Miệng chữ <b>Y</b>!</li>
          </ul>
        </div>
        <div class="chant-legend">
          <span>🔎 <b>Cách nhìn màu:</b></span>
          <span><span class="sc-wrap"><span class="vt-talk">c / g ĐỎ ĐẬM</span><span class="vt-silent">e / i / y xanh nghiêng</span></span> = gạch chân cả cặp (chữ xanh kích hoạt làm C/G mềm đi)</span>
        </div>
        <div class="chant-rhyme">
          🎶 "Gặp <b>E – I – Y</b> như cô bé <b><span class="sc-wrap"><span class="vt-talk">G</span><span class="vt-silent">e</span></span>ntle <span class="sc-wrap"><span class="vt-talk">C</span><span class="vt-silent">i</span></span>nd<span class="vt-silent">y</span></b> — C và G lập tức mềm đi!"<br/>
          🎶 <b>C đọc /s/ như tiếng rắn xì:</b>
          <div class="ph-demo-row">
            <span class="ph-demo-word"><span class="sc-wrap"><span class="vt-talk">c</span><span class="vt-silent">i</span></span>rcus <span class="ipa">/ˈsɜːrkəs/</span></span>
            <span class="ph-demo-word">poli<span class="sc-wrap"><span class="vt-talk">c</span><span class="vt-silent">e</span></span> <span class="ipa">/pəˈliːs/</span></span>
            <span class="ph-demo-word">spi<span class="sc-wrap"><span class="vt-talk">c</span><span class="vt-silent">e</span></span> <span class="ipa">/spaɪs/</span></span>
            <span class="ph-demo-word"><span class="sc-wrap"><span class="vt-talk">c</span><span class="vt-silent">e</span></span>ment <span class="ipa">/sɪˈment/</span></span>
            <span class="ph-demo-word">oun<span class="sc-wrap"><span class="vt-talk">c</span><span class="vt-silent">e</span></span> <span class="ipa">/aʊns/</span></span>
          </div>
          🎶 <b>G đọc /dʒ/ như tiếng nhảy đi:</b>
          <div class="ph-demo-row">
            <span class="ph-demo-word">oran<span class="sc-wrap"><span class="vt-talk">g</span><span class="vt-silent">e</span></span> <span class="ipa">/ˈɔːrɪndʒ/</span></span>
            <span class="ph-demo-word">brid<span class="sc-wrap"><span class="vt-talk">g</span><span class="vt-silent">e</span></span> <span class="ipa">/brɪdʒ/</span></span>
            <span class="ph-demo-word"><span class="sc-wrap"><span class="vt-talk">g</span><span class="vt-silent">e</span></span>rms <span class="ipa">/dʒɜːrmz/</span></span>
            <span class="ph-demo-word">villa<span class="sc-wrap"><span class="vt-talk">g</span><span class="vt-silent">e</span></span> <span class="ipa">/ˈvɪlɪdʒ/</span></span>
            <span class="ph-demo-word"><span class="sc-wrap"><span class="vt-talk">g</span><span class="vt-silent">i</span></span>raffe <span class="ipa">/dʒəˈræf/</span></span>
          </div>
        </div>
      </div>
      <div class="rule-card">
        <b>📌 QUY TẮC NHẬN BIẾT C &amp; G MỀM:</b>
        <ul class="indent-list">
          <li><b>SOFT C <span class="hl-red">/s/</span></b> — Khi chữ <b>c</b> đứng trước <b>e, i, y</b>:<br/>
            <button class="ph-chip" onclick="SQAudio.speakWord('circus')">🔊 <span class="u-mark">c</span>ircus <span class="ipa">/ˈsɜːrkəs/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('police')">🔊 poli<span class="u-mark">c</span>e <span class="ipa">/pəˈliːs/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('spice')">🔊 spi<span class="u-mark">c</span>e <span class="ipa">/spaɪs/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('cement')">🔊 <span class="u-mark">c</span>ement <span class="ipa">/sɪˈment/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('ounce')">🔊 oun<span class="u-mark">c</span>e <span class="ipa">/aʊns/</span></button>
          </li>
          <li><b>SOFT G <span class="hl-red">/dʒ/</span></b> — Khi chữ <b>g</b> đứng trước <b>e, i, y</b>:<br/>
            <button class="ph-chip" onclick="SQAudio.speakWord('orange')">🔊 oran<span class="u-mark">g</span>e <span class="ipa">/ˈɔːrɪndʒ/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('bridge')">🔊 brid<span class="u-mark">g</span>e <span class="ipa">/brɪdʒ/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('germs')">🔊 <span class="u-mark">g</span>erms <span class="ipa">/dʒɜːrmz/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('village')">🔊 villa<span class="u-mark">g</span>e <span class="ipa">/ˈvɪlɪdʒ/</span></button>
            <button class="ph-chip" onclick="SQAudio.speakWord('giraffe')">🔊 <span class="u-mark">g</span>iraffe <span class="ipa">/dʒəˈræf/</span></button>
          </li>
        </ul>
      </div>
      <div class="mini-game-wrap">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <b style="color:#312e81;">🎮 FUNNY MINI-GAME: Thử Tài Phân Loại Tốc Độ (10 Từ Ngẫu Nhiên!)</b>
          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" onclick="SQGames.startPhonicsSorter('phonicsSorterHost','softcg')">🐍 Chơi Soft C vs. Soft G</button>
            <button class="btn btn-purple btn-sm" onclick="SQGames.startPhonicsSorter('phonicsSorterHost','vowels')">🎵 Chơi Long vs. Short Vowel</button>
          </div>
        </div>
        <div id="phonicsSorterHost"></div>
      </div>
    </div>

    <div class="card k-section gram-card gc-purple" id="k-phonics-affixes" data-group="I. PHONICS &amp; WORD STUDY" data-nav="1.3 Prefixes, Suffixes &amp; Mindmaps">
      <div class="card-title"><span>🌳 2. MINDMAP PHÁT TRIỂN TỪ TỪ GỐC (Prefixes, Suffixes &amp; Root Words)</span><span class="badge b-purple">Phonics Ex 3 &amp; Reading</span></div>
      <div class="kid-tip-box">
        <b>🧠 Bí kíp nhớ nhanh cho các bạn 9 tuổi:</b> Một từ gốc giống như <b>THÂN CÂY</b> 🌱. Khi con gắn thêm <b>TIỀN TỐ (PREFIX)</b> ở đằng trước hoặc <b>HẬU TỐ (SUFFIX)</b> ở đằng sau, cây sẽ mọc ra rất nhiều <b>NHÁNH TỪ MỚI</b> với từ loại và nghĩa mới!
        <div style="margin-top:8px;"><b>📌 PREFIX (TIỀN TỐ — ĐỨNG ĐẦU TỪ):</b></div>
        <ul class="indent-list">
          <li><span class="hl-red">UN-</span> = không / làm ngược lại <i>(VD: un + lock = <b>unlock</b> — mở khóa)</i></li>
          <li><span class="hl-red">PRE-</span> = trước / làm sẵn <i>(VD: pre + mix = <b>premix</b> — trộn sẵn trước)</i></li>
          <li><span class="hl-red">OVER-</span> = quá mức <i>(VD: over + act = <b>overact</b> — diễn quá lố)</i></li>
          <li><span class="hl-red">RE-</span> = làm lại lần nữa <i>(VD: re + learn = <b>relearn</b> — học lại)</i></li>
        </ul>
        <div><b>📌 SUFFIX (HẬU TỐ — ĐỨNG CUỐI TỪ):</b></div>
        <ul class="indent-list">
          <li><span class="hl-blue">-FUL</span> = đầy (tạo Tính từ <i>adj.</i>) <i>(VD: beauty + ful = <b>beautiful</b>)</i></li>
          <li><span class="hl-blue">-LESS</span> = không có (tạo Tính từ <i>adj.</i>) <i>(VD: pain + less = <b>painless</b>)</i></li>
          <li><span class="hl-blue">-LY</span> = một cách... (tạo Trạng từ <i>adv.</i>) <i>(VD: careful + ly = <b>carefully</b>)</i></li>
          <li><span class="hl-blue">-NESS</span> = trạng thái / sự... (tạo Danh từ <i>n.</i>) <i>(VD: dark + ness = <b>darkness</b>)</i></li>
        </ul>
        <div><b>⚠️ QUY TẮC CHÍNH TẢ VÀNG:</b> Từ kết thúc bằng phụ âm + <b>Y</b> thì phải đổi <span class="hl-red">Y → I</span> trước khi thêm hậu tố! VD: <code>beaut<span class="hl-red">y</span> + ful = beaut<span class="hl-red">i</span>ful</code></div>
      </div>
      <div class="chant-box">
        <div class="chant-head">🎵 KHẨU QUYẾT GHÉP TỪ (PREFIXES &amp; SUFFIXES) <span class="badge b-purple">Nhớ 1 lần dùng cả năm</span></div>
        <div class="chant-rule">
          <b>📌 Quy tắc rõ ràng:</b>
          <ul class="indent-list">
            <li><b>Prefix (Tiền tố):</b> Gắn ở <b>đầu từ</b> để <b>đổi nghĩa</b> (thường giữ nguyên từ loại).</li>
            <li><b>Suffix (Hậu tố):</b> Gắn ở <b>cuối từ</b> để <b>đổi từ loại</b> (<i>-ful / -less</i> → Tính từ, <i>-ly</i> → Trạng từ, <i>-ness</i> → Danh từ).</li>
          </ul>
        </div>
        <div class="chant-rhyme">
          🎶 "<b>Tiền tố</b> đứng đầu đổi <b>NGHĨA</b> ngay: <b>UN</b> mở ngược, <b>PRE</b> làm trước, <b>OVER</b> quá tay, <b>RE</b> làm lại!"
          <div class="ph-demo-row">
            <span class="ph-demo-word"><span class="sc-wrap"><span class="vt-talk">un</span></span>+lock</span>
            <span class="ph-demo-word"><span class="sc-wrap"><span class="vt-talk">pre</span></span>+mix</span>
            <span class="ph-demo-word"><span class="sc-wrap"><span class="vt-talk">over</span></span>+act</span>
            <span class="ph-demo-word"><span class="sc-wrap"><span class="vt-talk">re</span></span>+learn</span>
          </div>
          🎶 "<b>Hậu tố</b> đứng cuối đổi <b>TỪ LOẠI</b>: <b>-FUL</b> là đầy, <b>-LESS</b> là không, <b>-LY</b> một cách, <b>-NESS</b> trạng thái!"<br/>
          🎶 "Phụ âm đứng trước chữ <b>Y</b> — Đổi ngay <b>Y → I</b> rồi hãy thêm đuôi!"
          <div class="ph-demo-row">
            <span class="ph-demo-word">beaut<span class="vt-pair"><span class="gh-silent">y</span>→<span class="vt-talk">i</span></span><span class="vt-silent">ful</span></span>
            <span class="ph-demo-word">care<span class="me-wrap"><span class="vt-talk">ful</span><span class="vt-silent">ly</span></span></span>
            <span class="ph-demo-word">pain<span class="gh-wrap"><span class="vt-talk">less</span></span></span>
            <span class="ph-demo-word">dark<span class="gh-wrap"><span class="vt-talk">ness</span></span></span>
          </div>
        </div>
      </div>

      <div class="wm-studio">
        <div class="pos-legend">
          <div class="pos-legend-title">📚 Chú thích viết tắt Từ loại (Parts of Speech — Ghi nhớ để đọc hiểu mọi từ điển):</div>
          <div class="pos-legend-grid">
            <span class="pos-leg-item"><span class="pos-badge pos-n">(n.)</span> <b>noun</b> <i>(danh từ)</i></span>
            <span class="pos-leg-item"><span class="pos-badge pos-v">(v.)</span> <b>verb</b> <i>(động từ)</i></span>
            <span class="pos-leg-item"><span class="pos-badge pos-adj">(adj.)</span> <b>adjective</b> <i>(tính từ)</i></span>
            <span class="pos-leg-item"><span class="pos-badge pos-adv">(adv.)</span> <b>adverb</b> <i>(trạng từ)</i></span>
            <span class="pos-leg-item"><span class="pos-badge pos-n">(pron.)</span> <b>pronoun</b> <i>(đại từ)</i></span>
            <span class="pos-leg-item"><span class="pos-badge pos-v">(prep.)</span> <b>preposition</b> <i>(giới từ)</i></span>
            <span class="pos-leg-item"><span class="pos-badge pos-adj">(conj.)</span> <b>conjunction</b> <i>(liên từ)</i></span>
            <span class="pos-leg-item"><span class="pos-badge pos-adv">(interj.)</span> <b>interjection</b> <i>(thán từ)</i></span>
            <span class="pos-leg-item"><span class="pos-badge pos-n">(root)</span> <b>root</b> <i>(gốc từ Hy Lạp/Latin)</i></span>
          </div>
        </div>
        <div style="font-weight:900;color:#312e81;margin-bottom:10px;font-size:0.95rem;">👇 Chọn 1 TỪ GỐC để xem sơ đồ Mindmap các nhánh từ mới (đủ Từ loại • Nghĩa Anh/Việt • IPA • Sound It Out • Ví dụ):</div>
        <div class="wm-tabs">
          <button class="wm-tab active" onclick="SQEngine.filterWordMindmap('care', this)">🌱 CARE</button>
          <button class="wm-tab" onclick="SQEngine.filterWordMindmap('beauty', this)">🌸 BEAUTY</button>
          <button class="wm-tab" onclick="SQEngine.filterWordMindmap('lock', this)">🔓 LOCK</button>
          <button class="wm-tab" onclick="SQEngine.filterWordMindmap('act', this)">🎭 ACT</button>
          <button class="wm-tab" onclick="SQEngine.filterWordMindmap('pain', this)">🩹 PAIN</button>
          <button class="wm-tab" onclick="SQEngine.filterWordMindmap('dark', this)">🌙 DARK</button>
          <button class="wm-tab" onclick="SQEngine.filterWordMindmap('astro', this)">🚀 ASTRO</button>
          <button class="wm-tab" onclick="SQEngine.filterWordMindmap('predict', this)">🌪️ PREDICT</button>
          <button class="wm-tab" onclick="SQEngine.filterWordMindmap('all', this)">🌟 XEM TẤT CẢ (8 CÂY)</button>
        </div>

        <div class="wm-tree" data-root="care">
          <div class="wm-hub-wrap">
            <div class="wm-hub">
              <div class="wm-hub-word">🌱 GỐC: CARE <span class="hub-pos">(n. / v.)</span> <button class="wm-speak-btn" style="margin-left:8px;vertical-align:middle;" onclick="SQAudio.speakWord('care')">🔊</button></div>
              <div class="wm-hub-sub">Nghĩa gốc: quan tâm, cẩn thận (/ker/ • KAIR)</div>
            </div>
            <div class="wm-trunk"></div>
            <div class="wm-rail"></div>
          </div>
          <div class="wm-branches">
            <div class="wm-branch wm-b1">
              <div class="wm-eq-line"><span>care + <span class="hl-red">ful</span></span> <span>=</span> <b class="wm-eq-word">careful</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('careful')" title="Listen to careful">🔊</button> <span class="pos-badge pos-adj">(adj.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈkerfl/</span><span class="wm-sio-pill">KAIR-ful</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">Full of care; paying close attention.</div>
                <div class="wm-vi-def">(Cẩn thận (đầy sự cẩn trọng))</div>
              </div>
              <ul class="wm-ex-list">
                <li>Be <b>careful</b> when you cross the busy street!</li>
                <li>She was very <b>careful</b> not to spill hot soup on the table.</li>
                <li>A <b>careful</b> student always checks every answer before turning in the test.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b2">
              <div class="wm-eq-line"><span>care + <span class="hl-red">ful</span> + <span class="hl-blue">ly</span></span> <span>=</span> <b class="wm-eq-word">carefully</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('carefully')" title="Listen to carefully">🔊</button> <span class="pos-badge pos-adv">(adv.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈkerfəli/</span><span class="wm-sio-pill">KAIR-fuh-lee</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">In a careful way; with great attention.</div>
                <div class="wm-vi-def">(Một cách cẩn thận)</div>
              </div>
              <ul class="wm-ex-list">
                <li>She painted the model plane very <b>carefully</b>.</li>
                <li>Please read the instructions <b>carefully</b> before starting the science experiment.</li>
                <li>He placed the fragile ceramic vase <b>carefully</b> on the top shelf.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b3">
              <div class="wm-eq-line"><span>care + <span class="hl-red">less</span></span> <span>=</span> <b class="wm-eq-word">careless</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('careless')" title="Listen to careless">🔊</button> <span class="pos-badge pos-adj">(adj.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈkerləs/</span><span class="wm-sio-pill">KAIR-lus</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">Not paying enough attention; without care.</div>
                <div class="wm-vi-def">(Bất cẩn (không cẩn thận))</div>
              </div>
              <ul class="wm-ex-list">
                <li>A <b>careless</b> mistake cost him two points on the quiz.</li>
                <li>Leaving the front door open was a <b>careless</b> habit.</li>
                <li>Try not to make <b>careless</b> spelling errors when writing your paragraph.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b4">
              <div class="wm-eq-line"><span>care + <span class="hl-red">less</span> + <span class="hl-blue">ness</span></span> <span>=</span> <b class="wm-eq-word">carelessness</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('carelessness')" title="Listen to carelessness">🔊</button> <span class="pos-badge pos-n">(n.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈkerləsnəs/</span><span class="wm-sio-pill">KAIR-lus-nus</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">The state of not being careful.</div>
                <div class="wm-vi-def">(Sự bất cẩn)</div>
              </div>
              <ul class="wm-ex-list">
                <li>He broke the glass cup because of his <b>carelessness</b>.</li>
                <li>His <b>carelessness</b> led to a messy spill across the desk.</li>
                <li>We can avoid accidents by replacing <b>carelessness</b> with patience.</li>
              </ul>
            </div>
          </div>
        </div>
        <div class="wm-tree" data-root="beauty" style="display:none;">
          <div class="wm-hub-wrap">
            <div class="wm-hub">
              <div class="wm-hub-word">🌸 GỐC: BEAUTY <span class="hub-pos">(n.)</span> <button class="wm-speak-btn" style="margin-left:8px;vertical-align:middle;" onclick="SQAudio.speakWord('beauty')">🔊</button></div>
              <div class="wm-hub-sub">Nghĩa gốc: vẻ đẹp — Nhớ đổi Y → I khi thêm hậu tố!</div>
            </div>
            <div class="wm-trunk"></div>
            <div class="wm-rail"></div>
          </div>
          <div class="wm-branches">
            <div class="wm-branch wm-b1">
              <div class="wm-eq-line"><span>beaut<span class="hl-red">i</span> + <span class="hl-blue">ful</span></span> <span>=</span> <b class="wm-eq-word">beautiful</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('beautiful')" title="Listen to beautiful">🔊</button> <span class="pos-badge pos-adj">(adj.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈbjuːtɪfl/</span><span class="wm-sio-pill">BYOO-tih-ful</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">Full of beauty; very pleasing to look at.</div>
                <div class="wm-vi-def">(Xinh đẹp (đầy vẻ đẹp))</div>
              </div>
              <ul class="wm-ex-list">
                <li>The rainbow after the storm looks <b>beautiful</b>.</li>
                <li>Bright peach blossoms make the streets look <b>beautiful</b> during Tet.</li>
                <li>We visited a <b>beautiful</b> mountain lake during our summer trip.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b2">
              <div class="wm-eq-line"><span>beaut<span class="hl-red">i</span> + ful + <span class="hl-blue">ly</span></span> <span>=</span> <b class="wm-eq-word">beautifully</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('beautifully')" title="Listen to beautifully">🔊</button> <span class="pos-badge pos-adv">(adv.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈbjuːtɪfli/</span><span class="wm-sio-pill">BYOO-tih-flee</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">In a very beautiful or pleasing way.</div>
                <div class="wm-vi-def">(Một cách tuyệt đẹp)</div>
              </div>
              <ul class="wm-ex-list">
                <li>Linh sang the Tet song <b>beautifully</b> on stage.</li>
                <li>The children decorated their classroom <b>beautifully</b> with star lanterns.</li>
                <li>She wrote her thank-you card so <b>beautifully</b> that her teacher smiled.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b3">
              <div class="wm-eq-line"><span>beaut<span class="hl-red">i</span> + <span class="hl-blue">fy</span></span> <span>=</span> <b class="wm-eq-word">beautify</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('beautify')" title="Listen to beautify">🔊</button> <span class="pos-badge pos-v">(v.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈbjuːtɪfaɪ/</span><span class="wm-sio-pill">BYOO-tih-fy</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">To make a place or thing look more beautiful.</div>
                <div class="wm-vi-def">(Làm đẹp, tô điểm)</div>
              </div>
              <ul class="wm-ex-list">
                <li>Students planted flowers to <b>beautify</b> the school yard.</li>
                <li>Neighbors painted colorful murals to <b>beautify</b> the old park wall.</li>
                <li>Adding green potted plants can quickly <b>beautify</b> any small balcony.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b4">
              <div class="wm-eq-line"><span>beaut<span class="hl-red">i</span> + <span class="hl-blue">cian</span></span> <span>=</span> <b class="wm-eq-word">beautician</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('beautician')" title="Listen to beautician">🔊</button> <span class="pos-badge pos-n">(n.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/bjuːˈtɪʃn/</span><span class="wm-sio-pill">byoo-TISH-un</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">A person whose job is to care for hair, skin, or nails.</div>
                <div class="wm-vi-def">(Chuyên viên làm đẹp)</div>
              </div>
              <ul class="wm-ex-list">
                <li>My aunt works as a skilled <b>beautician</b> in the city.</li>
                <li>The friendly <b>beautician</b> braided my sister's hair for the wedding.</li>
                <li>A good <b>beautician</b> knows how to take gentle care of skin and hair.</li>
              </ul>
            </div>
          </div>
        </div>
        <div class="wm-tree" data-root="lock" style="display:none;">
          <div class="wm-hub-wrap">
            <div class="wm-hub">
              <div class="wm-hub-word">🔓 GỐC: LOCK <span class="hub-pos">(v. / n.)</span> <button class="wm-speak-btn" style="margin-left:8px;vertical-align:middle;" onclick="SQAudio.speakWord('lock')">🔊</button></div>
              <div class="wm-hub-sub">Nghĩa gốc: khóa lại (/lɑːk/ • LOK)</div>
            </div>
            <div class="wm-trunk"></div>
            <div class="wm-rail"></div>
          </div>
          <div class="wm-branches">
            <div class="wm-branch wm-b1">
              <div class="wm-eq-line"><span><span class="hl-red">un</span> + lock</span> <span>=</span> <b class="wm-eq-word">unlock</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('unlock')" title="Listen to unlock">🔊</button> <span class="pos-badge pos-v">(v.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ʌnˈlɑːk/</span><span class="wm-sio-pill">un-LOK</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">To open a lock using a key or code.</div>
                <div class="wm-vi-def">(Mở khóa (làm ngược lại))</div>
              </div>
              <ul class="wm-ex-list">
                <li>Use the silver key to <b>unlock</b> the front door.</li>
                <li>Can you help me <b>unlock</b> this heavy wooden chest?</li>
                <li>Reading every day can <b>unlock</b> a whole world of new ideas.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b2">
              <div class="wm-eq-line"><span><span class="hl-red">re</span> + lock</span> <span>=</span> <b class="wm-eq-word">relock</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('relock')" title="Listen to relock">🔊</button> <span class="pos-badge pos-v">(v.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˌriːˈlɑːk/</span><span class="wm-sio-pill">ree-LOK</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">To lock something again.</div>
                <div class="wm-vi-def">(Khóa lại lần nữa)</div>
              </div>
              <ul class="wm-ex-list">
                <li>Please <b>relock</b> the gate after you bring the bike in.</li>
                <li>Remember to <b>relock</b> your classroom cabinet before going home.</li>
                <li>Mom asked me to <b>relock</b> the back door after letting the dog inside.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b3">
              <div class="wm-eq-line"><span>lock + <span class="hl-blue">er</span></span> <span>=</span> <b class="wm-eq-word">locker</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('locker')" title="Listen to locker">🔊</button> <span class="pos-badge pos-n">(n.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈlɑːkər/</span><span class="wm-sio-pill">LOK-er</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">A small storage cupboard that can be locked.</div>
                <div class="wm-vi-def">(Tủ cá nhân có khóa)</div>
              </div>
              <ul class="wm-ex-list">
                <li>I keep my sports shoes inside my school <b>locker</b>.</li>
                <li>He forgot his math notebook inside his hallway <b>locker</b>.</li>
                <li>Every swimmer puts their backpack in a clean <b>locker</b> at the pool.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b4">
              <div class="wm-eq-line"><span><span class="hl-red">un</span> + lock + <span class="hl-blue">ed</span></span> <span>=</span> <b class="wm-eq-word">unlocked</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('unlocked')" title="Listen to unlocked">🔊</button> <span class="pos-badge pos-adj">(adj.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ʌnˈlɑːkt/</span><span class="wm-sio-pill">un-LOKT</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">Not fastened with a lock.</div>
                <div class="wm-vi-def">(Không khóa / đang mở khóa)</div>
              </div>
              <ul class="wm-ex-list">
                <li>Never leave your bicycle <b>unlocked</b> outside.</li>
                <li>The classroom door was already <b>unlocked</b> when we arrived early.</li>
                <li>Make sure the garden gate is not left <b>unlocked</b> at night.</li>
              </ul>
            </div>
          </div>
        </div>
        <div class="wm-tree" data-root="act" style="display:none;">
          <div class="wm-hub-wrap">
            <div class="wm-hub">
              <div class="wm-hub-word">🎭 GỐC: ACT <span class="hub-pos">(v. / n.)</span> <button class="wm-speak-btn" style="margin-left:8px;vertical-align:middle;" onclick="SQAudio.speakWord('act')">🔊</button></div>
              <div class="wm-hub-sub">Nghĩa gốc: hành động, diễn xuất (/ækt/ • AKT)</div>
            </div>
            <div class="wm-trunk"></div>
            <div class="wm-rail"></div>
          </div>
          <div class="wm-branches">
            <div class="wm-branch wm-b1">
              <div class="wm-eq-line"><span><span class="hl-red">over</span> + act</span> <span>=</span> <b class="wm-eq-word">overact</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('overact')" title="Listen to overact">🔊</button> <span class="pos-badge pos-v">(v.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˌoʊvərˈækt/</span><span class="wm-sio-pill">oh-ver-AKT</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">To act in an exaggerated way.</div>
                <div class="wm-vi-def">(Diễn quá lố, làm quá mức)</div>
              </div>
              <ul class="wm-ex-list">
                <li>The funny clown likes to <b>overact</b> to make kids laugh.</li>
                <li>Our drama teacher told us not to <b>overact</b> during the serious scene.</li>
                <li>Sometimes cartoon villains <b>overact</b> to make their role extra funny.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b2">
              <div class="wm-eq-line"><span><span class="hl-red">re</span> + act</span> <span>=</span> <b class="wm-eq-word">react</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('react')" title="Listen to react">🔊</button> <span class="pos-badge pos-v">(v.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/riˈækt/</span><span class="wm-sio-pill">ree-AKT</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">To respond to something that happens.</div>
                <div class="wm-vi-def">(Phản ứng lại)</div>
              </div>
              <ul class="wm-ex-list">
                <li>How did your puppy <b>react</b> to the loud thunder?</li>
                <li>How do you <b>react</b> when a friend gives you a surprise gift?</li>
                <li>Plants <b>react</b> to sunlight by slowly turning their leaves toward it.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b3">
              <div class="wm-eq-line"><span>act + <span class="hl-blue">ion</span></span> <span>=</span> <b class="wm-eq-word">action</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('action')" title="Listen to action">🔊</button> <span class="pos-badge pos-n">(n.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈækʃn/</span><span class="wm-sio-pill">AK-shun</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">Something that a person does.</div>
                <div class="wm-vi-def">(Hành động)</div>
              </div>
              <ul class="wm-ex-list">
                <li>Quick <b>action</b> by firefighters saved the house.</li>
                <li>Protecting the environment starts with one small <b>action</b> each day.</li>
                <li>The brave dog jumped into <b>action</b> when it heard the whistle.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b4">
              <div class="wm-eq-line"><span>act + <span class="hl-blue">ive</span></span> <span>=</span> <b class="wm-eq-word">active</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('active')" title="Listen to active">🔊</button> <span class="pos-badge pos-adj">(adj.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈæktɪv/</span><span class="wm-sio-pill">AK-tiv</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">Full of energy and always moving or doing things.</div>
                <div class="wm-vi-def">(Năng động, tích cực)</div>
              </div>
              <ul class="wm-ex-list">
                <li>Playing soccer keeps children healthy and <b>active</b>.</li>
                <li>My grandfather stays <b>active</b> by walking in the park every morning.</li>
                <li>She is an <b>active</b> member of our school's English reading club.</li>
              </ul>
            </div>
          </div>
        </div>
        <div class="wm-tree" data-root="pain" style="display:none;">
          <div class="wm-hub-wrap">
            <div class="wm-hub">
              <div class="wm-hub-word">🩹 GỐC: PAIN <span class="hub-pos">(n. / v.)</span> <button class="wm-speak-btn" style="margin-left:8px;vertical-align:middle;" onclick="SQAudio.speakWord('pain')">🔊</button></div>
              <div class="wm-hub-sub">Nghĩa gốc: cơn đau (/peɪn/ • PAYN)</div>
            </div>
            <div class="wm-trunk"></div>
            <div class="wm-rail"></div>
          </div>
          <div class="wm-branches">
            <div class="wm-branch wm-b1">
              <div class="wm-eq-line"><span>pain + <span class="hl-red">less</span></span> <span>=</span> <b class="wm-eq-word">painless</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('painless')" title="Listen to painless">🔊</button> <span class="pos-badge pos-adj">(adj.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈpeɪnləs/</span><span class="wm-sio-pill">PAYN-lus</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">Causing no pain; without pain.</div>
                <div class="wm-vi-def">(Không đau)</div>
              </div>
              <ul class="wm-ex-list">
                <li>The dentist promised the checkup would be <b>painless</b>.</li>
                <li>Getting a flu shot was much faster and more <b>painless</b> than I expected.</li>
                <li>The nurse made removing the bandage completely <b>painless</b>.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b2">
              <div class="wm-eq-line"><span>pain + <span class="hl-blue">ful</span></span> <span>=</span> <b class="wm-eq-word">painful</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('painful')" title="Listen to painful">🔊</button> <span class="pos-badge pos-adj">(adj.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈpeɪnfl/</span><span class="wm-sio-pill">PAYN-ful</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">Causing physical or emotional pain; full of pain.</div>
                <div class="wm-vi-def">(Đau đớn)</div>
              </div>
              <ul class="wm-ex-list">
                <li>A bee sting on the finger can be very <b>painful</b>.</li>
                <li>Scraping your knee on the playground gravel can feel quite <b>painful</b>.</li>
                <li>Saying goodbye to a close friend who moves away is a <b>painful</b> moment.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b3">
              <div class="wm-eq-line"><span>pain + ful + <span class="hl-blue">ly</span></span> <span>=</span> <b class="wm-eq-word">painfully</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('painfully')" title="Listen to painfully">🔊</button> <span class="pos-badge pos-adv">(adv.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈpeɪnfəli/</span><span class="wm-sio-pill">PAYN-fuh-lee</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">In a way that causes pain.</div>
                <div class="wm-vi-def">(Một cách đau đớn)</div>
              </div>
              <ul class="wm-ex-list">
                <li>He walked <b>painfully</b> after twisting his ankle.</li>
                <li>The tired runner limped <b>painfully</b> toward the finish line.</li>
                <li>She realized <b>painfully</b> that she had forgotten her lines on stage.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b4">
              <div class="wm-eq-line"><span>pain + <span class="hl-blue">killer</span></span> <span>=</span> <b class="wm-eq-word">painkiller</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('painkiller')" title="Listen to painkiller">🔊</button> <span class="pos-badge pos-n">(n.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈpeɪnkɪlər/</span><span class="wm-sio-pill">PAYN-kil-er</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">A medicine that reduces or stops pain.</div>
                <div class="wm-vi-def">(Thuốc giảm đau)</div>
              </div>
              <ul class="wm-ex-list">
                <li>Only a qualified doctor should prescribe a <b>painkiller</b>.</li>
                <li>The doctor gave my dad a mild <b>painkiller</b> after his tooth surgery.</li>
                <li>Always ask a parent or doctor before taking any <b>painkiller</b>.</li>
              </ul>
            </div>
          </div>
        </div>
        <div class="wm-tree" data-root="dark" style="display:none;">
          <div class="wm-hub-wrap">
            <div class="wm-hub">
              <div class="wm-hub-word">🌙 GỐC: DARK <span class="hub-pos">(adj. / n.)</span> <button class="wm-speak-btn" style="margin-left:8px;vertical-align:middle;" onclick="SQAudio.speakWord('dark')">🔊</button></div>
              <div class="wm-hub-sub">Nghĩa gốc: tối, bóng đêm (/dɑːrk/ • DARK)</div>
            </div>
            <div class="wm-trunk"></div>
            <div class="wm-rail"></div>
          </div>
          <div class="wm-branches">
            <div class="wm-branch wm-b1">
              <div class="wm-eq-line"><span>dark + <span class="hl-red">ness</span></span> <span>=</span> <b class="wm-eq-word">darkness</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('darkness')" title="Listen to darkness">🔊</button> <span class="pos-badge pos-n">(n.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈdɑːrknəs/</span><span class="wm-sio-pill">DARK-nus</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">The state of having little or no light.</div>
                <div class="wm-vi-def">(Bóng tối (trạng thái tối))</div>
              </div>
              <ul class="wm-ex-list">
                <li>Owls can hunt easily in complete <b>darkness</b>.</li>
                <li>When the power went out, we lit candles to push back the <b>darkness</b>.</li>
                <li>Fireflies glowed like tiny golden stars in the evening <b>darkness</b>.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b2">
              <div class="wm-eq-line"><span>dark + <span class="hl-blue">en</span></span> <span>=</span> <b class="wm-eq-word">darken</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('darken')" title="Listen to darken">🔊</button> <span class="pos-badge pos-v">(v.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈdɑːrkən/</span><span class="wm-sio-pill">DAR-kun</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">To become dark or make something darker.</div>
                <div class="wm-vi-def">(Làm tối đi / sầm tối lại)</div>
              </div>
              <ul class="wm-ex-list">
                <li>Heavy storm clouds began to <b>darken</b> the afternoon sky.</li>
                <li>Thick rain clouds began to <b>darken</b> the sky before the picnic ended.</li>
                <li>We pulled the curtains closed to <b>darken</b> the room for the movie.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b3">
              <div class="wm-eq-line"><span>dark + <span class="hl-blue">ly</span></span> <span>=</span> <b class="wm-eq-word">darkly</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('darkly')" title="Listen to darkly">🔊</button> <span class="pos-badge pos-adv">(adv.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈdɑːrkli/</span><span class="wm-sio-pill">DARK-lee</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">In a dark, gloomy, or mysterious way.</div>
                <div class="wm-vi-def">(Một cách u tối / bí ẩn)</div>
              </div>
              <ul class="wm-ex-list">
                <li>The mysterious cave glowed <b>darkly</b> in the moonlight.</li>
                <li>The stormy sea rolled <b>darkly</b> beneath the gray autumn clouds.</li>
                <li>Tall pine trees stood <b>darkly</b> along the edge of the quiet road.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b4">
              <div class="wm-eq-line"><span>dark + <span class="hl-blue">ish</span></span> <span>=</span> <b class="wm-eq-word">darkish</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('darkish')" title="Listen to darkish">🔊</button> <span class="pos-badge pos-adj">(adj.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈdɑːrkɪʃ/</span><span class="wm-sio-pill">DAR-kish</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">Somewhat dark in color or shade.</div>
                <div class="wm-vi-def">(Hơi tối, sẫm màu)</div>
              </div>
              <ul class="wm-ex-list">
                <li>She wore a <b>darkish</b> blue jacket during winter.</li>
                <li>He picked a <b>darkish</b> green notebook for his science class.</li>
                <li>The sky turned a <b>darkish</b> purple right after sunset.</li>
              </ul>
            </div>
          </div>
        </div>
        <div class="wm-tree" data-root="astro" style="display:none;">
          <div class="wm-hub-wrap">
            <div class="wm-hub">
              <div class="wm-hub-word">🚀 GỐC HY LẠP: ASTRO <span class="hub-pos">(root)</span> <button class="wm-speak-btn" style="margin-left:8px;vertical-align:middle;" onclick="SQAudio.speakWord('astronaut')">🔊</button></div>
              <div class="wm-hub-sub">Nghĩa gốc: ngôi sao / vũ trụ (Từ bài đọc Ex 14!)</div>
            </div>
            <div class="wm-trunk"></div>
            <div class="wm-rail"></div>
          </div>
          <div class="wm-branches">
            <div class="wm-branch wm-b1">
              <div class="wm-eq-line"><span><span class="hl-red">astro</span> + naut (người lái tàu)</span> <span>=</span> <b class="wm-eq-word">astronaut</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('astronaut')" title="Listen to astronaut">🔊</button> <span class="pos-badge pos-n">(n.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈæstrənɔːt/</span><span class="wm-sio-pill">AS-truh-nawt</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">A person trained to travel and work in space.</div>
                <div class="wm-vi-def">(Phi hành gia)</div>
              </div>
              <ul class="wm-ex-list">
                <li>They sent an <b>astronaut</b> to investigate the blue planet.</li>
                <li>Every <b>astronaut</b> trains for years before flying to the space station.</li>
                <li>The <b>astronaut</b> floated weightlessly inside the bright spacecraft.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b2">
              <div class="wm-eq-line"><span><span class="hl-red">astro</span> + nomy (khoa học)</span> <span>=</span> <b class="wm-eq-word">astronomy</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('astronomy')" title="Listen to astronomy">🔊</button> <span class="pos-badge pos-n">(n.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/əˈstrɑːnəmi/</span><span class="wm-sio-pill">uh-STRON-uh-mee</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">The scientific study of stars, planets, and space.</div>
                <div class="wm-vi-def">(Thiên văn học)</div>
              </div>
              <ul class="wm-ex-list">
                <li>Minh loves studying <b>astronomy</b> with his telescope.</li>
                <li>Our science museum has an exciting <b>astronomy</b> hall about the solar system.</li>
                <li>Studying <b>astronomy</b> helps us understand why eclipses happen.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b3">
              <div class="wm-eq-line"><span><span class="hl-red">astro</span> + nomer (nhà nghiên cứu)</span> <span>=</span> <b class="wm-eq-word">astronomer</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('astronomer')" title="Listen to astronomer">🔊</button> <span class="pos-badge pos-n">(n.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/əˈstrɑːnəmər/</span><span class="wm-sio-pill">uh-STRON-uh-mer</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">A scientist who studies stars and planets.</div>
                <div class="wm-vi-def">(Nhà thiên văn học)</div>
              </div>
              <ul class="wm-ex-list">
                <li>The <b>astronomer</b> discovered a bright new star last night.</li>
                <li>The <b>astronomer</b> pointed a giant telescope toward Jupiter's moons.</li>
                <li>An <b>astronomer</b> uses math and light to measure distant galaxies.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b4">
              <div class="wm-eq-line"><span><span class="hl-red">aster</span> + oid (hình sao)</span> <span>=</span> <b class="wm-eq-word">asteroid</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('asteroid')" title="Listen to asteroid">🔊</button> <span class="pos-badge pos-n">(n.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˈæstərɔɪd/</span><span class="wm-sio-pill">AS-tuh-royd</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">A small rocky object that orbits the sun.</div>
                <div class="wm-vi-def">(Tiểu hành tinh)</div>
              </div>
              <ul class="wm-ex-list">
                <li>A rocky <b>asteroid</b> flew past Mars in outer space.</li>
                <li>Scientists track every large <b>asteroid</b> that travels near Earth.</li>
                <li>An <b>asteroid</b> is much smaller than a planet and shaped like a rough rock.</li>
              </ul>
            </div>
          </div>
        </div>
        <div class="wm-tree" data-root="predict" style="display:none;">
          <div class="wm-hub-wrap">
            <div class="wm-hub">
              <div class="wm-hub-word">🌪️ GỐC: PREDICT <span class="hub-pos">(v.)</span> <button class="wm-speak-btn" style="margin-left:8px;vertical-align:middle;" onclick="SQAudio.speakWord('predict')">🔊</button></div>
              <div class="wm-hub-sub">pre (trước) + dict (nói) = Nói trước / Dự đoán!</div>
            </div>
            <div class="wm-trunk"></div>
            <div class="wm-rail"></div>
          </div>
          <div class="wm-branches">
            <div class="wm-branch wm-b1">
              <div class="wm-eq-line"><span><span class="hl-red">un</span> + predict + <span class="hl-blue">able</span></span> <span>=</span> <b class="wm-eq-word">unpredictable</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('unpredictable')" title="Listen to unpredictable">🔊</button> <span class="pos-badge pos-adj">(adj.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/ˌʌnprɪˈdɪktəbl/</span><span class="wm-sio-pill">un-prih-DIK-tuh-bul</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">Impossible to know or guess before it happens.</div>
                <div class="wm-vi-def">(Khó đoán trước)</div>
              </div>
              <ul class="wm-ex-list">
                <li>An <b>unpredictable</b> storm is hard for families to plan for.</li>
                <li>Mountain weather can be <b>unpredictable</b>, changing from sun to rain in minutes.</li>
                <li>The puppy's <b>unpredictable</b> jumps made everyone in the yard laugh.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b2">
              <div class="wm-eq-line"><span>predict + <span class="hl-blue">able</span></span> <span>=</span> <b class="wm-eq-word">predictable</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('predictable')" title="Listen to predictable">🔊</button> <span class="pos-badge pos-adj">(adj.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/prɪˈdɪktəbl/</span><span class="wm-sio-pill">prih-DIK-tuh-bul</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">Easy to guess what will happen next.</div>
                <div class="wm-vi-def">(Có thể đoán trước được)</div>
              </div>
              <ul class="wm-ex-list">
                <li>The ending of that cartoon was very <b>predictable</b>.</li>
                <li>The bus follows a <b>predictable</b> schedule every weekday morning.</li>
                <li>Having a <b>predictable</b> bedtime routine helps kids sleep better.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b3">
              <div class="wm-eq-line"><span>predict + <span class="hl-blue">ion</span></span> <span>=</span> <b class="wm-eq-word">prediction</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('prediction')" title="Listen to prediction">🔊</button> <span class="pos-badge pos-n">(n.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/prɪˈdɪkʃn/</span><span class="wm-sio-pill">prih-DIK-shun</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">A statement about what will happen in the future.</div>
                <div class="wm-vi-def">(Lời dự đoán, sự dự báo)</div>
              </div>
              <ul class="wm-ex-list">
                <li>The weather <b>prediction</b> says it will rain tomorrow.</li>
                <li>My <b>prediction</b> about the mystery story's ending turned out to be right!</li>
                <li>Before the experiment, each student wrote a <b>prediction</b> in their lab book.</li>
              </ul>
            </div>
            <div class="wm-branch wm-b4">
              <div class="wm-eq-line"><span>predict + <span class="hl-blue">or</span></span> <span>=</span> <b class="wm-eq-word">predictor</b> <button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('predictor')" title="Listen to predictor">🔊</button> <span class="pos-badge pos-n">(n.)</span></div>
              <div class="wm-phonetics"><span class="wm-ipa-pill">/prɪˈdɪktər/</span><span class="wm-sio-pill">prih-DIK-ter</span></div>
              <div class="wm-def-block">
                <div class="wm-en-def">Something that shows what is likely to happen.</div>
                <div class="wm-vi-def">(Dấu hiệu dự báo)</div>
              </div>
              <ul class="wm-ex-list">
                <li>Dark storm clouds are a strong <b>predictor</b> of heavy rain.</li>
                <li>Daily reading is a strong <b>predictor</b> of a rich vocabulary.</li>
                <li>Warm ocean water is often a <b>predictor</b> of stronger tropical storms.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card k-section gram-card gc-pink" id="k-vocab-u1" data-group="WONDERS UNITS 1–3" data-nav="🌪️ Unit 1: Nature &amp; Disasters">
      <div class="card-title"><span>🌪️ Unit 1: Nature &amp; Disasters</span><span class="badge b-rose">Unit 1 • 8 từ</span></div>
      <div class="vocab-para-list">
        <div class="vocab-para-card vp-rich vp-u1">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'alter', 'Thay đổi, biến đổi')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="alter" src="./assets/la-4ge/vocab/alter.jpg" alt="alter" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🔄</span><span class="vp-tag">Change</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">1. alter</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('alter')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˈɔːltər/</span><span class="wm-sio-pill">AWL-ter</span></div>
            <div class="vp-en">To change something.</div>
            <div class="vp-vi">(Thay đổi, biến đổi)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W3</span> Strong winds and heavy rain can <b>alter</b> the landscape of a coastal town overnight.</li><li>Heavy rain can <b>alter</b> our weekend picnic plans.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u1">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'hazard', 'Mối nguy hiểm, hiểm họa')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="hazard" src="./assets/la-4ge/vocab/hazard.jpg" alt="hazard" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">⚠️</span><span class="vp-tag">Danger</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">2. hazard</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('hazard')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈhæzərd/</span><span class="wm-sio-pill">HAZ-erd</span></div>
            <div class="vp-en">Something dangerous that can cause harm.</div>
            <div class="vp-vi">(Mối nguy hiểm, hiểm họa)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W3</span> Downed power lines on the road are a major <b>hazard</b> after a severe storm.</li><li>Wet leaves on the sidewalk can be a slippery <b>hazard</b>.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u1">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'severe', 'Khắc nghiệt, dữ dội')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="severe" src="./assets/la-4ge/vocab/severe.jpg" alt="severe" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">⛈️</span><span class="vp-tag">Harsh</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">3. severe</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('severe')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/sɪˈvɪr/</span><span class="wm-sio-pill">suh-VEER</span></div>
            <div class="vp-en">Very strong, harsh, or bad.</div>
            <div class="vp-vi">(Khắc nghiệt, dữ dội)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W3</span> The meteorologist warned residents that <b>severe</b> thunderstorms were moving into the area.</li><li>A <b>severe</b> winter freeze damaged the orange trees.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u1">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'unpredictable', 'Khó đoán trước')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="unpredictable" src="./assets/la-4ge/vocab/unpredictable.jpg" alt="unpredictable" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🎲</span><span class="vp-tag">Sudden</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">4. unpredictable</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('unpredictable')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˌʌnprɪˈdɪktəbl/</span><span class="wm-sio-pill">un-prih-DIK-tuh-bul</span></div>
            <div class="vp-en">Hard to know about before it happens.</div>
            <div class="vp-vi">(Khó đoán trước)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W3</span> Spring weather can be very <b>unpredictable</b>, changing from sunny skies to heavy hail in minutes.</li><li>Spring mountain weather is often <b>unpredictable</b>.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u1">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'collapse', 'Sụp đổ')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="collapse" src="./assets/la-4ge/vocab/collapse.jpg" alt="collapse" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🏚️</span><span class="vp-tag">Fall Down</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">5. collapse</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('collapse')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/kəˈlæps/</span><span class="wm-sio-pill">kuh-LAPS</span></div>
            <div class="vp-en">To fall down suddenly.</div>
            <div class="vp-vi">(Sụp đổ)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W3</span> The powerful earthquake caused the old brick bridge to <b>collapse</b>.</li><li>The tall block tower began to <b>collapse</b> when we bumped the table.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u1">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'crisis', 'Cuộc khủng hoảng, tình huống khẩn cấp')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="crisis" src="./assets/la-4ge/vocab/crisis.jpg" alt="crisis" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🚨</span><span class="vp-tag">Emergency</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">6. crisis</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('crisis')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈkraɪsɪs/</span><span class="wm-sio-pill">KRY-sis</span></div>
            <div class="vp-en">A dangerous or difficult situation.</div>
            <div class="vp-vi">(Cuộc khủng hoảng, tình huống khẩn cấp)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W3</span> Communities pull together to help one another when a natural disaster creates a sudden <b>crisis</b>.</li><li>Neighbors worked together to solve the water <b>crisis</b>.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u1">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'destruction', 'Sự tàn phá')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="destruction" src="./assets/la-4ge/vocab/destruction.jpg" alt="destruction" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🌪️</span><span class="vp-tag">Damage</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">7. destruction</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('destruction')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/dɪˈstrʌkʃn/</span><span class="wm-sio-pill">dih-STRUK-shun</span></div>
            <div class="vp-en">Great damage or ruin.</div>
            <div class="vp-vi">(Sự tàn phá)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W3</span> The violent hurricane caused great <b>destruction</b> along the coastline.</li><li>Wildfires can cause terrible <b>destruction</b> to forests.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u1">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'substantial', 'Đáng kể, số lượng lớn')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="substantial" src="./assets/la-4ge/vocab/substantial.jpg" alt="substantial" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📊</span><span class="vp-tag">Large</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">8. substantial</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('substantial')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/səbˈstænʃl/</span><span class="wm-sio-pill">sub-STAN-shul</span></div>
            <div class="vp-en">Large in amount, size, or importance.</div>
            <div class="vp-vi">(Đáng kể, số lượng lớn)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W3</span> The continuous downpour caused a <b>substantial</b> amount of flooding in the neighborhood.</li><li>Our class raised a <b>substantial</b> amount of money for new books.</li></ul>
          </div>
        </div>
      </div>
    </div>

    <div class="card k-section gram-card gc-teal" id="k-vocab-u2" data-group="WONDERS UNITS 1–3" data-nav="🦉 Unit 2: Animal Survival">
      <div class="card-title"><span>🦉 Unit 2: Animal Survival</span><span class="badge b-teal">Unit 2 • 15 từ</span></div>
      <div class="vocab-para-list">
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'predator', 'Động vật săn mồi')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="predator" src="./assets/la-4ge/vocab/predator.jpg" alt="predator" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🦅</span><span class="vp-tag">Hunter</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">1. predator</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('predator')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈpredətər/</span><span class="wm-sio-pill">PRED-uh-ter</span></div>
            <div class="vp-en">An animal that hunts and eats other animals.</div>
            <div class="vp-vi">(Động vật săn mồi)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W4</span> As a fierce <b>predator</b>, the owl hunts for mice and small insects at night.</li><li>A lion is a fast <b>predator</b> on the African savanna.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'prey', 'Con mồi')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="prey" src="./assets/la-4ge/vocab/prey.jpg" alt="prey" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🐇</span><span class="vp-tag">Hunted</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">2. prey</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('prey')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/preɪ/</span><span class="wm-sio-pill">PRAY</span></div>
            <div class="vp-en">An animal that is hunted and eaten by another animal.</div>
            <div class="vp-vi">(Con mồi)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W4</span> The rabbit scurried quickly into its burrow to escape from becoming the hawk's <b>prey</b>.</li><li>Small mice hide in tall grass to escape from becoming <b>prey</b>.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'inherit', 'Thừa hưởng, di truyền')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="inherit" src="./assets/la-4ge/vocab/inherit.jpg" alt="inherit" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🧬</span><span class="vp-tag">Pass Down</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">3. inherit</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('inherit')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ɪnˈherɪt/</span><span class="wm-sio-pill">in-HAIR-it</span></div>
            <div class="vp-en">To get traits or things from your parents.</div>
            <div class="vp-vi">(Thừa hưởng, di truyền)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U3W5</span> Offspring <b>inherit</b> many physical traits, such as eye color, from their parents.</li><li>Puppies often <b>inherit</b> their fur color from their parents.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'camouflaged', 'Được ngụy trang')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="camouflaged" src="./assets/la-4ge/vocab/camouflaged.jpg" alt="camouflaged" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">4. camouflaged</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('camouflaged')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˈkæməflɑːʒd/</span><span class="wm-sio-pill">KAM-uh-flahzhd</span></div>
            <div class="vp-en">Hidden because it looks like its surroundings.</div>
            <div class="vp-vi">(Được ngụy trang)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W4</span> The green caterpillar stayed safely <b>camouflaged</b> among the leaves.</li><li>Practice using the word <b>camouflaged</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'pounces', 'Vồ lấy, nhảy chồm lên nhanh')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="pounces" src="./assets/la-4ge/vocab/pounces.jpg" alt="pounces" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">5. pounces</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('pounces')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˈpaʊnsɪz/</span><span class="wm-sio-pill">POWN-siz</span></div>
            <div class="vp-en">Jumps on something suddenly to catch it.</div>
            <div class="vp-vi">(Vồ lấy, nhảy chồm lên nhanh)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W4</span> The tiger waits quietly in the tall grass before it <b>pounces</b> on its meal.</li><li>Practice using the word <b>pounces</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'cranky', 'Cáu kỉnh, dễ bực mình')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="cranky" src="./assets/la-4ge/vocab/cranky.jpg" alt="cranky" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">6. cranky</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('cranky')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˈkræŋki/</span><span class="wm-sio-pill">KRANG-kee</span></div>
            <div class="vp-en">Grumpy and easily annoyed.</div>
            <div class="vp-vi">(Cáu kỉnh, dễ bực mình)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W2</span> After missing his afternoon nap, the little boy became very <b>cranky</b>.</li><li>Practice using the word <b>cranky</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'brittle', 'Giòn, dễ vỡ')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="brittle" src="./assets/la-4ge/vocab/brittle.jpg" alt="brittle" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">7. brittle</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('brittle')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˈbrɪtl/</span><span class="wm-sio-pill">BRIT-ul</span></div>
            <div class="vp-en">Hard, but breaks easily.</div>
            <div class="vp-vi">(Giòn, dễ vỡ)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W5</span> The dry autumn leaves on the ground were so <b>brittle</b> that they crunched under our shoes.</li><li>Practice using the word <b>brittle</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'vibrations', 'Sự rung động')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="vibrations" src="./assets/la-4ge/vocab/vibrations.jpg" alt="vibrations" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">〰️</span><span class="vp-tag">Waves</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">8. vibrations</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('vibrations')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/vaɪˈbreɪʃnz/</span><span class="wm-sio-pill">vy-BRAY-shunz</span></div>
            <div class="vp-en">Quick back-and-forth movements.</div>
            <div class="vp-vi">(Sự rung động)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W4</span> The spider could feel the tiny <b>vibrations</b> on its web when a fly landed on it.</li><li>Spiders feel tiny <b>vibrations</b> when an insect touches their web.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'poisonous', 'Có độc')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="poisonous" src="./assets/la-4ge/vocab/poisonous.jpg" alt="poisonous" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🐸</span><span class="vp-tag">Toxic</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">9. poisonous</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('poisonous')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˈpɔɪzənəs/</span><span class="wm-sio-pill">POY-zuh-nus</span></div>
            <div class="vp-en">Containing poison that can harm or kill.</div>
            <div class="vp-vi">(Có độc)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W4</span> Some brightly colored frogs are <b>poisonous</b> to protect themselves from hungry predators.</li><li>Brightly colored dart frogs have <b>poisonous</b> skin to stay safe.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'familiar', 'Quen thuộc')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="familiar" src="./assets/la-4ge/vocab/familiar.jpg" alt="familiar" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">10. familiar</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('familiar')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/fəˈmɪliər/</span><span class="wm-sio-pill">fuh-MIL-yer</span></div>
            <div class="vp-en">Well known or easily recognized.</div>
            <div class="vp-vi">(Quen thuộc)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W2</span> When Leo walked into the new school, he was relieved to spot a <b>familiar</b> face in the hallway.</li><li>Practice using the word <b>familiar</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'creative', 'Sáng tạo')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="creative" src="./assets/la-4ge/vocab/creative.jpg" alt="creative" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">11. creative</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('creative')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/kriˈeɪtɪv/</span><span class="wm-sio-pill">kree-AY-tiv</span></div>
            <div class="vp-en">Having original and imaginative ideas.</div>
            <div class="vp-vi">(Sáng tạo)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W5</span> Maya used recycled cardboard boxes and colorful paint to build a <b>creative</b> model of a castle.</li><li>Practice using the word <b>creative</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'dribbles', 'Nhỏ giọt, chảy rỉ rả')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="dribbles" src="./assets/la-4ge/vocab/dribbles.jpg" alt="dribbles" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">💧</span><span class="vp-tag">Drops</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">12. dribbles</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('dribbles')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˈdrɪblz/</span><span class="wm-sio-pill">DRIB-ulz</span></div>
            <div class="vp-en">Flows or falls slowly in small drops.</div>
            <div class="vp-vi">(Nhỏ giọt, chảy rỉ rả)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W4</span> Juice <b>dribbles</b> down the baby's chin as he eats a fresh slice of peach.</li><li>Honey <b>dribbles</b> slowly down the side of the warm pancake.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'extraordinary', 'Phi thường, đặc biệt')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="extraordinary" src="./assets/la-4ge/vocab/extraordinary.jpg" alt="extraordinary" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🌟</span><span class="vp-tag">Amazing</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">13. extraordinary</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('extraordinary')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ɪkˈstrɔːrdəneri/</span><span class="wm-sio-pill">ik-STROR-duh-nair-ee</span></div>
            <div class="vp-en">Very unusual, remarkable, or amazing.</div>
            <div class="vp-vi">(Phi thường, đặc biệt)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W4</span> The chameleon has an <b>extraordinary</b> ability to change the color of its skin in seconds.</li><li>Dolphins have an <b>extraordinary</b> ability to communicate underwater.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'annoyed', 'Bực mình, khó chịu')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="annoyed" src="./assets/la-4ge/vocab/annoyed.jpg" alt="annoyed" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">14. annoyed</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('annoyed')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/əˈnɔɪd/</span><span class="wm-sio-pill">uh-NOYD</span></div>
            <div class="vp-en">Slightly angry or bothered.</div>
            <div class="vp-vi">(Bực mình, khó chịu)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W2</span> Dad felt <b>annoyed</b> when the loud car alarm kept ringing outside his window.</li><li>Practice using the word <b>annoyed</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u2">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'selfish', 'Ích kỷ')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="selfish" src="./assets/la-4ge/vocab/selfish.jpg" alt="selfish" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">15. selfish</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('selfish')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˈselfɪʃ/</span><span class="wm-sio-pill">SEL-fish</span></div>
            <div class="vp-en">Caring only about yourself and not others.</div>
            <div class="vp-vi">(Ích kỷ)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W2</span> It is important not to be <b>selfish</b> when playing board games, so everyone gets a fair turn.</li><li>Practice using the word <b>selfish</b> in your own sentence!</li></ul>
          </div>
        </div>
      </div>
    </div>

    <div class="card k-section gram-card gc-blue" id="k-vocab-u3" data-group="WONDERS UNITS 1–3" data-nav="🏘️ Unit 3: Community &amp; Heroes">
      <div class="card-title"><span>🤝 6. UNIT 3 VOCABULARY — Helping Your Community</span><span class="badge b-blue">Unit 3 • 25 từ</span></div>
      <div class="vocab-para-list">
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'enterprise', 'Doanh nghiệp, dự án mới')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="enterprise" src="./assets/la-4ge/vocab/enterprise.jpg" alt="enterprise" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🏪</span><span class="vp-tag">Business</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">1. enterprise</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('enterprise')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈentərpraɪz/</span><span class="wm-sio-pill">EN-ter-pryze</span></div>
            <div class="vp-en">A business or a bold new project.</div>
            <div class="vp-vi">(Doanh nghiệp, dự án mới)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W5</span> Starting a neighborhood recycling service was an exciting new <b>enterprise</b> for the fourth graders.</li><li>The sisters started a small baking <b>enterprise</b> from their kitchen.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'funds', 'Nguồn quỹ, tiền quyên góp')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="funds" src="./assets/la-4ge/vocab/funds.jpg" alt="funds" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">💰</span><span class="vp-tag">Money</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">2. funds</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('funds')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/fʌndz/</span><span class="wm-sio-pill">FUNDZ</span></div>
            <div class="vp-en">Money saved or collected for a purpose.</div>
            <div class="vp-vi">(Nguồn quỹ, tiền quyên góp)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W5</span> The class held a bake sale to raise <b>funds</b> for new library books.</li><li>Our school held a book fair to collect <b>funds</b> for the library.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'commotion', 'Sự náo loạn, ồn ào hỗn loạn')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="commotion" src="./assets/la-4ge/vocab/commotion.jpg" alt="commotion" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📢</span><span class="vp-tag">Noise</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">3. commotion</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('commotion')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/kəˈmoʊʃn/</span><span class="wm-sio-pill">kuh-MOH-shun</span></div>
            <div class="vp-en">A noisy, confused activity or disturbance.</div>
            <div class="vp-vi">(Sự náo loạn, ồn ào hỗn loạn)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W2</span> Everyone in the classroom turned around to see what was causing the sudden <b>commotion</b> in the hallway.</li><li>A playful puppy running through the hall caused a funny <b>commotion</b>.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'specialty', 'Sở trường, chuyên môn, đặc sản')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="specialty" src="./assets/la-4ge/vocab/specialty.jpg" alt="specialty" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🍜</span><span class="vp-tag">Best Dish</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">4. specialty</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('specialty')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈspeʃəlti/</span><span class="wm-sio-pill">SPESH-ul-tee</span></div>
            <div class="vp-en">Something a person is very good at or known for.</div>
            <div class="vp-vi">(Sở trường, chuyên môn, đặc sản)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U2W2</span> Baking delicious apple pies was Grandma's <b>specialty</b> during the holidays.</li><li>Pho is a famous local <b>specialty</b> that visitors love to try.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'residents', 'Cư dân')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="residents" src="./assets/la-4ge/vocab/residents.jpg" alt="residents" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🏘️</span><span class="vp-tag">Locals</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">5. residents</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('residents')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈrezɪdənts/</span><span class="wm-sio-pill">REZ-ih-dunts</span></div>
            <div class="vp-en">People who live in a certain place.</div>
            <div class="vp-vi">(Cư dân)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U3W2</span> The apartment building <b>residents</b> gathered in the lobby to discuss the upcoming block party.</li><li>All the <b>residents</b> on our street joined the Sunday cleanup.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'boycott', 'Tẩy chay')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="boycott" src="./assets/la-4ge/vocab/boycott.jpg" alt="boycott" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🚫</span><span class="vp-tag">Refuse</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">6. boycott</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('boycott')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˈbɔɪkɑːt/</span><span class="wm-sio-pill">BOY-kot</span></div>
            <div class="vp-en">To refuse to buy or use something to make a change.</div>
            <div class="vp-vi">(Tẩy chay)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U3W3</span> The citizens organized a <b>boycott</b> of the bus company until the unfair rules were changed.</li><li>Citizens chose to <b>boycott</b> the shop until prices became fair.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'agriculture', 'Nông nghiệp')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="agriculture" src="./assets/la-4ge/vocab/agriculture.jpg" alt="agriculture" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🌾</span><span class="vp-tag">Farming</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">7. agriculture</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('agriculture')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈæɡrɪkʌltʃər/</span><span class="wm-sio-pill">AG-rih-kul-cher</span></div>
            <div class="vp-en">Growing plants and raising animals for food.</div>
            <div class="vp-vi">(Nông nghiệp)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U3W5</span> Ancient civilizations relied heavily on <b>agriculture</b> to produce enough food for everyone.</li><li>Rice <b>agriculture</b> has fed Vietnamese families for thousands of years.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'hesitated', 'Do dự, ngập ngừng')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="hesitated" src="./assets/la-4ge/vocab/hesitated.jpg" alt="hesitated" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">8. hesitated</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('hesitated')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˈhezɪteɪtɪd/</span><span class="wm-sio-pill">HEZ-ih-tay-tid</span></div>
            <div class="vp-en">Paused because of being unsure.</div>
            <div class="vp-vi">(Do dự, ngập ngừng)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W1</span> She <b>hesitated</b> for a moment before answering the teacher's tricky question.</li><li>Practice using the word <b>hesitated</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'humiliated', 'Xấu hổ, bẽ mặt')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="humiliated" src="./assets/la-4ge/vocab/humiliated.jpg" alt="humiliated" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">9. humiliated</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('humiliated')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/hjuːˈmɪlieɪtɪd/</span><span class="wm-sio-pill">hyoo-MIL-ee-ay-tid</span></div>
            <div class="vp-en">Made to feel very embarrassed or ashamed.</div>
            <div class="vp-vi">(Xấu hổ, bẽ mặt)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W1</span> He felt <b>humiliated</b> when he tripped and dropped his lunch tray in the cafeteria.</li><li>Practice using the word <b>humiliated</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'innovative', 'Sáng tạo, đổi mới')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="innovative" src="./assets/la-4ge/vocab/innovative.jpg" alt="innovative" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">10. innovative</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('innovative')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˈɪnəveɪtɪv/</span><span class="wm-sio-pill">IN-uh-vay-tiv</span></div>
            <div class="vp-en">New, original, and creative.</div>
            <div class="vp-vi">(Sáng tạo, đổi mới)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W5</span> The students came up with an <b>innovative</b> way to recycle plastic bottles into art supplies.</li><li>Practice using the word <b>innovative</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'routine', 'Thói quen hằng ngày')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="routine" src="./assets/la-4ge/vocab/routine.jpg" alt="routine" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">11. routine</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('routine')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ruːˈtiːn/</span><span class="wm-sio-pill">roo-TEEN</span></div>
            <div class="vp-en">Something you do the same way every day.</div>
            <div class="vp-vi">(Thói quen hằng ngày)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W5</span> Brushing her teeth and packing her backpack are part of her morning <b>routine</b>.</li><li>Practice using the word <b>routine</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'gingerly', 'Rất cẩn trọng, rón rén')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="gingerly" src="./assets/la-4ge/vocab/gingerly.jpg" alt="gingerly" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🦶</span><span class="vp-tag">Carefully</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">12. gingerly</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('gingerly')" title="Listen">🔊</button><span class="pos-badge pos-adv">(adv.)</span><span class="wm-ipa-pill">/ˈdʒɪndʒərli/</span><span class="wm-sio-pill">JIN-jer-lee</span></div>
            <div class="vp-en">Very carefully or cautiously.</div>
            <div class="vp-vi">(Rất cẩn trọng, rón rén)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U3W2</span> She walked <b>gingerly</b> across the icy sidewalk so she would not slip and fall.</li><li>He stepped <b>gingerly</b> across the icy puddle so he would not slip.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'prevalent', 'Phổ biến, thường xảy ra')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="prevalent" src="./assets/la-4ge/vocab/prevalent.jpg" alt="prevalent" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🌍</span><span class="vp-tag">Common</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">13. prevalent</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('prevalent')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˈprevələnt/</span><span class="wm-sio-pill">PREV-uh-lunt</span></div>
            <div class="vp-en">Common or widespread in a place or time.</div>
            <div class="vp-vi">(Phổ biến, thường xảy ra)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U3W5</span> Smartphones are now <b>prevalent</b> among teenagers and adults across the country.</li><li>Bicycles are very <b>prevalent</b> in small towns across Vietnam.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'advise', 'Khuyên bảo, tư vấn')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="advise" src="./assets/la-4ge/vocab/advise.jpg" alt="advise" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">14. advise</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('advise')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ədˈvaɪz/</span><span class="wm-sio-pill">ad-VYZ</span></div>
            <div class="vp-en">To give helpful suggestions or guidance.</div>
            <div class="vp-vi">(Khuyên bảo, tư vấn)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W1</span> Our librarian can <b>advise</b> students on which adventure books match their reading level.</li><li>Practice using the word <b>advise</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'inspiration', 'Nguồn cảm hứng')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="inspiration" src="./assets/la-4ge/vocab/inspiration.jpg" alt="inspiration" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">15. inspiration</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('inspiration')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˌɪnspəˈreɪʃn/</span><span class="wm-sio-pill">in-spuh-RAY-shun</span></div>
            <div class="vp-en">A person or thing that motivates you to do great things.</div>
            <div class="vp-vi">(Nguồn cảm hứng)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W1</span> The brave young inventor became an <b>inspiration</b> to children around the world.</li><li>Practice using the word <b>inspiration</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'compassionate', 'Giàu lòng trắc ẩn, nhân hậu')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="compassionate" src="./assets/la-4ge/vocab/compassionate.jpg" alt="compassionate" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">16. compassionate</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('compassionate')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/kəmˈpæʃənət/</span><span class="wm-sio-pill">kum-PASH-uh-nut</span></div>
            <div class="vp-en">Showing kindness and care for others.</div>
            <div class="vp-vi">(Giàu lòng trắc ẩn, nhân hậu)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W5</span> The <b>compassionate</b> student comforted her classmate when he scraped his knee on the playground.</li><li>Practice using the word <b>compassionate</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'process', 'Quy trình, quá trình')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="process" src="./assets/la-4ge/vocab/process.jpg" alt="process" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">17. process</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('process')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈprɑːses/</span><span class="wm-sio-pill">PRAH-ses</span></div>
            <div class="vp-en">A series of steps to achieve a result.</div>
            <div class="vp-vi">(Quy trình, quá trình)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W5</span> Turning recycled paper into fresh notebooks is a fascinating <b>process</b>.</li><li>Practice using the word <b>process</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'organizations', 'Các tổ chức')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="organizations" src="./assets/la-4ge/vocab/organizations.jpg" alt="organizations" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🤝</span><span class="vp-tag">Groups</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">18. organizations</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('organizations')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˌɔːrɡənəˈzeɪʃnz/</span><span class="wm-sio-pill">or-guh-nuh-ZAY-shunz</span></div>
            <div class="vp-en">Groups of people working together for a shared purpose.</div>
            <div class="vp-vi">(Các tổ chức)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U3W2</span> Several volunteer <b>organizations</b> teamed up to clean up the neighborhood park.</li><li>Several volunteer <b>organizations</b> helped plant trees along the river.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'qualified', 'Có trình độ chuyên môn, đủ tiêu chuẩn')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="qualified" src="./assets/la-4ge/vocab/qualified.jpg" alt="qualified" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🎓</span><span class="vp-tag">Trained</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">19. qualified</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('qualified')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˈkwɑːlɪfaɪd/</span><span class="wm-sio-pill">KWAH-lih-fyd</span></div>
            <div class="vp-en">Having the training or skills needed for a job.</div>
            <div class="vp-vi">(Có trình độ chuyên môn, đủ tiêu chuẩn)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U3W3</span> Only mechanics who are fully <b>qualified</b> are allowed to work on the airplane engines.</li><li>Only a <b>qualified</b> lifeguard can watch over the deep swimming pool.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'accountable', 'Chịu trách nhiệm')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="accountable" src="./assets/la-4ge/vocab/accountable.jpg" alt="accountable" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">20. accountable</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('accountable')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/əˈkaʊntəbl/</span><span class="wm-sio-pill">uh-KOWN-tuh-bul</span></div>
            <div class="vp-en">Responsible for your actions or duties.</div>
            <div class="vp-vi">(Chịu trách nhiệm)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W2</span> Pet owners must be <b>accountable</b> for feeding and walking their animals every day.</li><li>Practice using the word <b>accountable</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'desperately', 'Tuyệt vọng, cuống cuồng')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="desperately" src="./assets/la-4ge/vocab/desperately.jpg" alt="desperately" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">21. desperately</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('desperately')" title="Listen">🔊</button><span class="pos-badge pos-adv">(adv.)</span><span class="wm-ipa-pill">/ˈdespərətli/</span><span class="wm-sio-pill">DES-per-ut-lee</span></div>
            <div class="vp-en">In a way that shows extreme urgency or need.</div>
            <div class="vp-vi">(Tuyệt vọng, cuống cuồng)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W2</span> The puppy <b>desperately</b> wanted the toy that was stuck under the couch.</li><li>Practice using the word <b>desperately</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'exceptional', 'Xuất sắc, phi thường')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="exceptional" src="./assets/la-4ge/vocab/exceptional.jpg" alt="exceptional" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">22. exceptional</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('exceptional')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ɪkˈsepʃənl/</span><span class="wm-sio-pill">ik-SEP-shuh-nul</span></div>
            <div class="vp-en">Unusually good; much better than average.</div>
            <div class="vp-vi">(Xuất sắc, phi thường)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W5</span> Leo received praise from his teacher for his <b>exceptional</b> performance on the science project.</li><li>Practice using the word <b>exceptional</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'undertaking', 'Dự án / công việc lớn')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="undertaking" src="./assets/la-4ge/vocab/undertaking.jpg" alt="undertaking" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">23. undertaking</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('undertaking')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˌʌndərˈteɪkɪŋ/</span><span class="wm-sio-pill">un-der-TAY-king</span></div>
            <div class="vp-en">A large, important, or difficult project.</div>
            <div class="vp-vi">(Dự án / công việc lớn)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W5</span> Building a giant treehouse in the backyard was a massive <b>undertaking</b> for the two friends.</li><li>Practice using the word <b>undertaking</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'frustrated', 'Nản lòng, bực bội')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="frustrated" src="./assets/la-4ge/vocab/frustrated.jpg" alt="frustrated" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">24. frustrated</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('frustrated')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˈfrʌstreɪtɪd/</span><span class="wm-sio-pill">FRUS-tray-tid</span></div>
            <div class="vp-en">Feeling upset because you cannot do or achieve something.</div>
            <div class="vp-vi">(Nản lòng, bực bội)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U1W2</span> Max felt <b>frustrated</b> when he could not figure out the last math problem on his homework.</li><li>Practice using the word <b>frustrated</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'mature', 'Trưởng thành, chín chắn')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="mature" src="./assets/la-4ge/vocab/mature.jpg" alt="mature" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🌳</span><span class="vp-tag">Grown</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">25. mature</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('mature')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/məˈtʃʊr/</span><span class="wm-sio-pill">muh-CHOOR</span></div>
            <div class="vp-en">Behaving in a sensible, grown-up way.</div>
            <div class="vp-vi">(Trưởng thành, chín chắn)</div>
            <ul class="vp-ex-list"><li><span class="wonders-tag">📖 Wonders U3W2</span> Even though he is only ten years old, he acted very <b>mature</b> by calmly handling the situation.</li><li>Taking care of a younger sibling shows how <b>mature</b> you are.</li></ul>
          </div>
        </div>
      </div>
    </div>

    <div class="card k-section gram-card gc-purple" id="k-vocab-reading" data-group="READING &amp; EXTENSION" data-nav="🛸 Reading: Believe It or Not">
      <div class="card-title"><span>🛸 Reading Ex 14: Believe It or Not</span><span class="badge b-purple">Reading • 10 từ</span></div>
      <div class="vocab-para-list">
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'glinted', 'Lóe sáng, ánh lên')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="glinted" src="./assets/la-4ge/vocab/glinted.jpg" alt="glinted" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">1. glinted</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('glinted')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˈɡlɪntɪd/</span><span class="wm-sio-pill">GLIN-tid</span></div>
            <div class="vp-en">Gave out small flashes of light.</div>
            <div class="vp-vi">(Lóe sáng, ánh lên)</div>
            <ul class="vp-ex-list"><li>Mr. Conroy's brass-rimmed glasses <b>glinted</b> in the late afternoon sunlight.</li><li>Practice using the word <b>glinted</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'attentive', 'Chăm chú, chú tâm')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="attentive" src="./assets/la-4ge/vocab/attentive.jpg" alt="attentive" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">2. attentive</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('attentive')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/əˈtentɪv/</span><span class="wm-sio-pill">uh-TEN-tiv</span></div>
            <div class="vp-en">Paying close and careful attention.</div>
            <div class="vp-vi">(Chăm chú, chú tâm)</div>
            <ul class="vp-ex-list"><li>Edwin always liked to show how <b>attentive</b> and curious he was in class.</li><li>Practice using the word <b>attentive</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'enthusiastic', 'Nhiệt tình, hào hứng')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="enthusiastic" src="./assets/la-4ge/vocab/enthusiastic.jpg" alt="enthusiastic" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">3. enthusiastic</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('enthusiastic')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ɪnˌθuːziˈæstɪk/</span><span class="wm-sio-pill">in-thoo-zee-AS-tik</span></div>
            <div class="vp-en">Showing strong excitement and interest.</div>
            <div class="vp-vi">(Nhiệt tình, hào hứng)</div>
            <ul class="vp-ex-list"><li>When something caught Marianne's interest, she could be very <b>enthusiastic</b>.</li><li>Practice using the word <b>enthusiastic</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'pleaded', 'Nài nỉ, van xin')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="pleaded" src="./assets/la-4ge/vocab/pleaded.jpg" alt="pleaded" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🙏</span><span class="vp-tag">Begged</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">4. pleaded</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('pleaded')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˈpliːdɪd/</span><span class="wm-sio-pill">PLEE-did</span></div>
            <div class="vp-en">Asked in a very strong, emotional way.</div>
            <div class="vp-vi">(Nài nỉ, van xin)</div>
            <ul class="vp-ex-list"><li>'Come on, Mr. Conroy, tell us!' Marianne <b>pleaded</b>.</li><li>The little boy <b>pleaded</b> with his mom for five more minutes at the park.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'overcrowded', 'Quá đông đúc, chật chội')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="overcrowded" src="./assets/la-4ge/vocab/overcrowded.jpg" alt="overcrowded" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">5. overcrowded</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('overcrowded')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˌoʊvərˈkraʊdɪd/</span><span class="wm-sio-pill">oh-ver-KROW-did</span></div>
            <div class="vp-en">Filled with too many people or things.</div>
            <div class="vp-vi">(Quá đông đúc, chật chội)</div>
            <ul class="vp-ex-list"><li>Mr. Conroy told us about his planet, which was severely <b>overcrowded</b>.</li><li>Practice using the word <b>overcrowded</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'investigate', 'Điều tra, khảo sát, thám hiểm')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="investigate" src="./assets/la-4ge/vocab/investigate.jpg" alt="investigate" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🕵️</span><span class="vp-tag">Explore</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">6. investigate</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('investigate')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ɪnˈvestɪɡeɪt/</span><span class="wm-sio-pill">in-VES-tih-gayt</span></div>
            <div class="vp-en">To examine or study something carefully.</div>
            <div class="vp-vi">(Điều tra, khảo sát, thám hiểm)</div>
            <ul class="vp-ex-list"><li>The scientists sent an astronaut to <b>investigate</b> the blue planet.</li><li>Young scientists <b>investigate</b> how shadows change during the day.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'appalled', 'Sững sờ, sửng sốt')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="appalled" src="./assets/la-4ge/vocab/appalled.jpg" alt="appalled" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">7. appalled</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('appalled')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/əˈpɔːld/</span><span class="wm-sio-pill">uh-PAWLD</span></div>
            <div class="vp-en">Shocked and deeply surprised.</div>
            <div class="vp-vi">(Sững sờ, sửng sốt)</div>
            <ul class="vp-ex-list"><li>Mr. Conroy looked <b>appalled</b> when Marianne called his story a lie.</li><li>Practice using the word <b>appalled</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'stammered', 'Nói lắp bắp')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="stammered" src="./assets/la-4ge/vocab/stammered.jpg" alt="stammered" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🗣️</span><span class="vp-tag">Stumble</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">8. stammered</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('stammered')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˈstæmərd/</span><span class="wm-sio-pill">STAM-erd</span></div>
            <div class="vp-en">Spoke with sudden pauses or repeating sounds.</div>
            <div class="vp-vi">(Nói lắp bắp)</div>
            <ul class="vp-ex-list"><li>'A lie, Marianne?' he <b>stammered</b> in surprise.</li><li>Surprised by the question, he <b>stammered</b> before finding the answer.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'reconsidered', 'Suy nghĩ lại, cân nhắc lại')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="reconsidered" src="./assets/la-4ge/vocab/reconsidered.jpg" alt="reconsidered" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📘</span><span class="vp-tag">Vocab</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">9. reconsidered</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('reconsidered')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˌriːkənˈsɪdərd/</span><span class="wm-sio-pill">ree-kun-SID-erd</span></div>
            <div class="vp-en">Thought again about something and changed your mind.</div>
            <div class="vp-vi">(Suy nghĩ lại, cân nhắc lại)</div>
            <ul class="vp-ex-list"><li>Marianne <b>reconsidered</b> and said, 'I meant a tall tale, a story.'</li><li>Practice using the word <b>reconsidered</b> in your own sentence!</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u3">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'blushing', 'Đỏ mặt (vì ngượng)')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="blushing" src="./assets/la-4ge/vocab/blushing.jpg" alt="blushing" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">😳</span><span class="vp-tag">Shy Red</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">10. blushing</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('blushing')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˈblʌʃɪŋ/</span><span class="wm-sio-pill">BLUSH-ing</span></div>
            <div class="vp-en">Turning red in the face from embarrassment.</div>
            <div class="vp-vi">(Đỏ mặt (vì ngượng))</div>
            <ul class="vp-ex-list"><li>'Thank you, Mr. Conroy,' Nina said, <b>blushing</b>.</li><li>She started <b>blushing</b> when the whole class sang Happy Birthday.</li></ul>
          </div>
        </div>
      </div>
    </div>

    <div class="card k-section gram-card gc-amber" id="k-vocab-u4" data-group="READING &amp; EXTENSION" data-nav="🚀 Unit 4: Word Building &amp; Writing">
      <div class="card-title"><span>🚀 Unit 4 (Mở Rộng): Word Building, Reading &amp; Writing</span><span class="badge b-amber">Unit 4 • 22 từ</span></div>
      <div class="vocab-para-list">
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'careful', 'Cẩn thận, đầy sự cẩn trọng')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="careful" src="./assets/la-4ge/vocab/careful.jpg" alt="careful" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🛡️</span><span class="vp-tag">Mindmap</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">1. careful</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('careful')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˈkerfl/</span><span class="wm-sio-pill">KAIR-ful</span></div>
            <div class="vp-en">Full of care; paying close attention.</div>
            <div class="vp-vi">(Cẩn thận, đầy sự cẩn trọng)</div>
            <ul class="vp-ex-list"><li>Be <b>careful</b> when you cross the busy street!</li><li>A <b>careful</b> reader checks every clue in the story.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'careless', 'Bất cẩn, thiếu cẩn thận')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="careless" src="./assets/la-4ge/vocab/careless.jpg" alt="careless" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">⚡</span><span class="vp-tag">Mindmap</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">2. careless</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('careless')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˈkerləs/</span><span class="wm-sio-pill">KAIR-lus</span></div>
            <div class="vp-en">Not paying enough attention; without care.</div>
            <div class="vp-vi">(Bất cẩn, thiếu cẩn thận)</div>
            <ul class="vp-ex-list"><li>A <b>careless</b> mistake cost him two points on the quiz.</li><li>Try not to make <b>careless</b> spelling errors in your draft.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'beautify', 'Làm đẹp, tô điểm')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="beautify" src="./assets/la-4ge/vocab/beautify.jpg" alt="beautify" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🌸</span><span class="vp-tag">Mindmap</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">3. beautify</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('beautify')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˈbjuːtɪfaɪ/</span><span class="wm-sio-pill">BYOO-tih-fy</span></div>
            <div class="vp-en">To make a place or thing look more beautiful.</div>
            <div class="vp-vi">(Làm đẹp, tô điểm)</div>
            <ul class="vp-ex-list"><li>Students planted bright flowers to <b>beautify</b> the school yard.</li><li>Colorful lanterns help <b>beautify</b> the neighborhood during festivals.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'unlock', 'Mở khóa')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="unlock" src="./assets/la-4ge/vocab/unlock.jpg" alt="unlock" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🔓</span><span class="vp-tag">Mindmap</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">4. unlock</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('unlock')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ʌnˈlɑːk/</span><span class="wm-sio-pill">un-LOK</span></div>
            <div class="vp-en">To open a lock using a key or code.</div>
            <div class="vp-vi">(Mở khóa)</div>
            <ul class="vp-ex-list"><li>Use the silver key to <b>unlock</b> the front door.</li><li>Reading books every day can <b>unlock</b> a world of imagination.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'predict', 'Dự đoán')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="predict" src="./assets/la-4ge/vocab/predict.jpg" alt="predict" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🔮</span><span class="vp-tag">Mindmap</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">5. predict</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('predict')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/prɪˈdɪkt/</span><span class="wm-sio-pill">prih-DIKT</span></div>
            <div class="vp-en">To say what you think will happen in the future.</div>
            <div class="vp-vi">(Dự đoán)</div>
            <ul class="vp-ex-list"><li>Scientists use radar to <b>predict</b> where a storm will move.</li><li>Can you <b>predict</b> the ending from the title of the story?</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'astronomy', 'Thiên văn học')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="astronomy" src="./assets/la-4ge/vocab/astronomy.jpg" alt="astronomy" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🔭</span><span class="vp-tag">Science</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">6. astronomy</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('astronomy')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/əˈstrɑːnəmi/</span><span class="wm-sio-pill">uh-STRON-uh-mee</span></div>
            <div class="vp-en">The scientific study of stars, planets, and space.</div>
            <div class="vp-vi">(Thiên văn học)</div>
            <ul class="vp-ex-list"><li>Minh loves studying <b>astronomy</b> with his new telescope.</li><li>Our museum has an exciting <b>astronomy</b> room about the solar system.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'astronomer', 'Nhà thiên văn học')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="astronomer" src="./assets/la-4ge/vocab/astronomer.jpg" alt="astronomer" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🌌</span><span class="vp-tag">Science</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">7. astronomer</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('astronomer')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/əˈstrɑːnəmər/</span><span class="wm-sio-pill">uh-STRON-uh-mer</span></div>
            <div class="vp-en">A scientist who studies stars, moons, and planets.</div>
            <div class="vp-vi">(Nhà thiên văn học)</div>
            <ul class="vp-ex-list"><li>The <b>astronomer</b> discovered a bright new comet last night.</li><li>An <b>astronomer</b> uses giant telescopes to observe distant galaxies.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'asteroid', 'Tiểu hành tinh')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="asteroid" src="./assets/la-4ge/vocab/asteroid.jpg" alt="asteroid" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">☄️</span><span class="vp-tag">Science</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">8. asteroid</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('asteroid')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈæstərɔɪd/</span><span class="wm-sio-pill">AS-tuh-royd</span></div>
            <div class="vp-en">A small rocky object that travels around the sun.</div>
            <div class="vp-vi">(Tiểu hành tinh)</div>
            <ul class="vp-ex-list"><li>A rocky <b>asteroid</b> flew past Mars in outer space.</li><li>Scientists track every large <b>asteroid</b> near Earth.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'reconsider', 'Cân nhắc lại')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="reconsider" src="./assets/la-4ge/vocab/reconsider.jpg" alt="reconsider" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🤔</span><span class="vp-tag">Prefix re-</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">9. reconsider</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('reconsider')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˌriːkənˈsɪdər/</span><span class="wm-sio-pill">ree-kun-SID-er</span></div>
            <div class="vp-en">To think about a decision again in order to change it.</div>
            <div class="vp-vi">(Cân nhắc lại)</div>
            <ul class="vp-ex-list"><li>Please <b>reconsider</b> joining the school art club with us.</li><li>After hearing the facts, the team decided to <b>reconsider</b> their plan.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'commemorate', 'Tưởng nhớ, kỷ niệm')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="commemorate" src="./assets/la-4ge/vocab/commemorate.jpg" alt="commemorate" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🏛️</span><span class="vp-tag">Writing</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">10. commemorate</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('commemorate')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/kəˈmeməreɪt/</span><span class="wm-sio-pill">kuh-MEM-uh-rayt</span></div>
            <div class="vp-en">To honor and remember an important person or historical event.</div>
            <div class="vp-vi">(Tưởng nhớ, kỷ niệm)</div>
            <ul class="vp-ex-list"><li>Vietnam National Day helps <b>commemorate</b> September 2, 1945.</li><li>Families gather to <b>commemorate</b> the Hung Kings on the 10th of March lunar.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'heritage', 'Di sản văn hóa')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="heritage" src="./assets/la-4ge/vocab/heritage.jpg" alt="heritage" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🏺</span><span class="vp-tag">Writing</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">11. heritage</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('heritage')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈherɪtɪdʒ/</span><span class="wm-sio-pill">HAIR-ih-tij</span></div>
            <div class="vp-en">Valued traditions, history, and culture passed down through generations.</div>
            <div class="vp-vi">(Di sản văn hóa)</div>
            <ul class="vp-ex-list"><li>Traditional folk songs are a proud part of our cultural <b>heritage</b>.</li><li>Visiting Hung Temple teaches children about Vietnam's ancient <b>heritage</b>.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'symbolize', 'Tượng trưng cho')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="symbolize" src="./assets/la-4ge/vocab/symbolize.jpg" alt="symbolize" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🧧</span><span class="vp-tag">Writing</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">12. symbolize</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('symbolize')" title="Listen">🔊</button><span class="pos-badge pos-v">(v.)</span><span class="wm-ipa-pill">/ˈsɪmbəlaɪz/</span><span class="wm-sio-pill">SIM-buh-lyz</span></div>
            <div class="vp-en">To stand for or represent an important idea.</div>
            <div class="vp-vi">(Tượng trưng cho)</div>
            <ul class="vp-ex-list"><li>Square banh chung cakes <b>symbolize</b> the Earth and gratitude.</li><li>Round mooncakes <b>symbolize</b> family unity during the Mid-Autumn Festival.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'gratitude', 'Lòng biết ơn')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="gratitude" src="./assets/la-4ge/vocab/gratitude.jpg" alt="gratitude" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">💐</span><span class="vp-tag">Writing</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">13. gratitude</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('gratitude')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈɡrætɪtuːd/</span><span class="wm-sio-pill">GRAT-ih-tood</span></div>
            <div class="vp-en">A warm feeling of being thankful and appreciative.</div>
            <div class="vp-vi">(Lòng biết ơn)</div>
            <ul class="vp-ex-list"><li>Students bring flowers on November 20th to show their <b>gratitude</b>.</li><li>Writing a thank-you note is a simple way to express <b>gratitude</b>.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'ancestors', 'Tổ tiên')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="ancestors" src="./assets/la-4ge/vocab/ancestors.jpg" alt="ancestors" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🕯️</span><span class="vp-tag">Writing</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">14. ancestors</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('ancestors')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈænsestərz/</span><span class="wm-sio-pill">AN-ses-terz</span></div>
            <div class="vp-en">Family members who lived many generations ago.</div>
            <div class="vp-vi">(Tổ tiên)</div>
            <ul class="vp-ex-list"><li>During Tet, Vietnamese families light incense to honor their <b>ancestors</b>.</li><li>We learned how our <b>ancestors</b> built the first villages along the river.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'tradition', 'Truyền thống')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="tradition" src="./assets/la-4ge/vocab/tradition.jpg" alt="tradition" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🏮</span><span class="vp-tag">Writing</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">15. tradition</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('tradition')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/trəˈdɪʃn/</span><span class="wm-sio-pill">truh-DISH-un</span></div>
            <div class="vp-en">A custom or belief passed down from parents to children.</div>
            <div class="vp-vi">(Truyền thống)</div>
            <ul class="vp-ex-list"><li>Carrying star-shaped lanterns is a joyful Mid-Autumn <b>tradition</b>.</li><li>Our family has a <b>tradition</b> of eating reunion dinner on New Year's Eve.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'evidence', 'Dẫn chứng, bằng chứng')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="evidence" src="./assets/la-4ge/vocab/evidence.jpg" alt="evidence" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">📌</span><span class="vp-tag">Reading</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">16. evidence</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('evidence')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈevɪdəns/</span><span class="wm-sio-pill">EV-ih-duns</span></div>
            <div class="vp-en">Facts or clues in a text that prove an answer is true.</div>
            <div class="vp-vi">(Dẫn chứng, bằng chứng)</div>
            <ul class="vp-ex-list"><li>Always point to one sentence of <b>evidence</b> before circling your answer.</li><li>The detective found clear <b>evidence</b> that solved the mystery.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'narrator', 'Người kể chuyện')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="narrator" src="./assets/la-4ge/vocab/narrator.jpg" alt="narrator" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🎙️</span><span class="vp-tag">Reading</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">17. narrator</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('narrator')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈnæreɪtər/</span><span class="wm-sio-pill">NAIR-ay-ter</span></div>
            <div class="vp-en">The person or voice who tells a story.</div>
            <div class="vp-vi">(Người kể chuyện)</div>
            <ul class="vp-ex-list"><li>Nina is the first-person <b>narrator</b> in the story 'Believe It or Not'.</li><li>You can identify the <b>narrator</b> by checking pronouns outside quotation marks.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'sequence', 'Trình tự sự kiện')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="sequence" src="./assets/la-4ge/vocab/sequence.jpg" alt="sequence" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🔢</span><span class="vp-tag">Reading</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">18. sequence</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('sequence')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˈsiːkwəns/</span><span class="wm-sio-pill">SEE-kwuns</span></div>
            <div class="vp-en">The exact order in which events happen from start to finish.</div>
            <div class="vp-vi">(Trình tự sự kiện)</div>
            <ul class="vp-ex-list"><li>Putting story cards in the right <b>sequence</b> helps you understand the plot.</li><li>Words like first, next, and finally signal the <b>sequence</b> of events.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'theme', 'Chủ đề, bài học')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="theme" src="./assets/la-4ge/vocab/theme.jpg" alt="theme" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">💡</span><span class="vp-tag">Reading</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">19. theme</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('theme')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/θiːm/</span><span class="wm-sio-pill">THEEM</span></div>
            <div class="vp-en">The central message or life lesson a story teaches readers.</div>
            <div class="vp-vi">(Chủ đề, bài học)</div>
            <ul class="vp-ex-list"><li>The <b>theme</b> of the story is that tales can teach important lessons.</li><li>Remember 'THE MEssage' to find the <b>theme</b> after finishing the story.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'clause', 'Mệnh đề')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="clause" src="./assets/la-4ge/vocab/clause.jpg" alt="clause" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🧱</span><span class="vp-tag">Grammar</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">20. clause</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('clause')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/klɔːz/</span><span class="wm-sio-pill">KLAWZ</span></div>
            <div class="vp-en">A group of words that has both a subject and a predicate.</div>
            <div class="vp-vi">(Mệnh đề)</div>
            <ul class="vp-ex-list"><li>An independent <b>clause</b> can stand alone as a complete sentence.</li><li>A dependent <b>clause</b> begins with words like because, when, or before.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'compound', 'Ghép (câu ghép)')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="compound" src="./assets/la-4ge/vocab/compound.jpg" alt="compound" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🔗</span><span class="vp-tag">Grammar</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">21. compound</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('compound')" title="Listen">🔊</button><span class="pos-badge pos-adj">(adj.)</span><span class="wm-ipa-pill">/ˈkɑːmpaʊnd/</span><span class="wm-sio-pill">KOM-pownd</span></div>
            <div class="vp-en">Made by joining two or more equal parts together.</div>
            <div class="vp-vi">(Ghép (câu ghép))</div>
            <ul class="vp-ex-list"><li>A <b>compound</b> sentence joins two complete thoughts with a comma and FANBOYS.</li><li>The cat and the dog form a <b>compound</b> subject in the sentence.</li></ul>
          </div>
        </div>
        <div class="vocab-para-card vp-rich vp-u4">
          <div class="vp-visual vp-has-photo" onclick="window.SQGames && SQGames.openLightbox(this.querySelector('img').src, 'celebration', 'Lễ kỷ niệm')" title="Bấm để phóng to ảnh thật"><img data-vocab-img="celebration" src="./assets/la-4ge/vocab/celebration.jpg" alt="celebration" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="vp-photo-fallback"><span class="vp-ico">🎉</span><span class="vp-tag">Writing</span></div></div>
          <div class="vp-body">
            <div class="vp-head"><span class="vp-word">22. celebration</span><button class="wm-speak-btn wm-speak-inline" onclick="SQAudio.speakWord('celebration')" title="Listen">🔊</button><span class="pos-badge pos-n">(n.)</span><span class="wm-ipa-pill">/ˌselɪˈbreɪʃn/</span><span class="wm-sio-pill">sel-uh-BRAY-shun</span></div>
            <div class="vp-en">A joyful special event or party for an important occasion.</div>
            <div class="vp-vi">(Lễ kỷ niệm)</div>
            <ul class="vp-ex-list"><li>Tet is the biggest family <b>celebration</b> of the year in Vietnam.</li><li>Our school hosted a cheerful <b>celebration</b> for Teachers' Day.</li></ul>
          </div>
        </div>
      </div>
    </div>

    <div class="card k-section gram-card gc-purple" id="k-grammar-sp" data-group="II. GRAMMAR &amp; SENTENCES" data-nav="2.1 Subjects &amp; Predicates">
      <div class="card-title"><span>📐 2.1 Subjects &amp; Predicates</span><span class="badge b-purple">Grammar Ex 9</span></div>
      <p style="margin:-10px 0 12px;font-size:0.86rem;font-style:italic;color:#64748b;">(Phân tích cấu trúc cốt lõi của câu: Chủ ngữ, Vị ngữ &amp; cách xác định từ trung tâm)</p>

      <!-- 1. CORE 2-PART SENTENCE STRUCTURE -->
      <div class="g-train">
        <div class="g-car g-car-sub">
          <span class="g-car-tag">Phần 1 — Subject (Chủ ngữ)</span>
          <div class="g-car-title">Who or What? (Ai hoặc Cái gì?)</div>
          <div class="g-car-subtext">
            • <b>Complete Subject</b> <i>(Chủ ngữ đầy đủ)</i>: Toàn bộ cụm danh từ đứng trước động từ chính.<br/>
            • <b>Simple Subject</b> <i>(Chủ ngữ đơn)</i>: Bỏ các từ bổ nghĩa, giữ lại đúng <b>1 danh từ / đại từ trung tâm</b>.
          </div>
        </div>
        <div class="g-coupler">
          |
          <span>Tách ngay trước Động từ chính</span>
        </div>
        <div class="g-car g-car-pred">
          <span class="g-car-tag">Phần 2 — Predicate (Vị ngữ)</span>
          <div class="g-car-title">Does What / Is What? (Làm gì / Như thế nào?)</div>
          <div class="g-car-subtext">
            • <b>Complete Predicate</b> <i>(Vị ngữ đầy đủ)</i>: Từ động từ chính kéo dài đến hết câu.<br/>
            • <b>Simple Predicate</b> <i>(Vị ngữ đơn)</i>: Chỉ lấy đúng <b>1 động từ chính</b> diễn tả hành động hoặc trạng thái.
          </div>
        </div>
      </div>

      <div class="chant-box">
        <div class="chant-head">🧠 QUY TRÌNH PHÂN TÍCH 3 BƯỚC — SUBJECTS &amp; PREDICATES <span class="badge b-purple">Ex 9</span></div>
        <div class="chant-rule">
          <b>📌 Cách tư duy chuẩn xác khi làm bài:</b>
          <ul class="indent-list">
            <li><b>Bước 1 — Xác định Động từ chính (Simple Predicate):</b> Hỏi <i>"Chủ thể trong câu đang thực hiện hành động gì?"</i> → Từ chỉ hành động đó là <b>Simple Predicate</b>.</li>
            <li><b>Bước 2 — Kẻ vạch tách đôi <code>|</code> ngay trước động từ chính:</b> Toàn bộ phần bên trái là <b>Complete Subject</b>; phần từ động từ đến hết câu là <b>Complete Predicate</b>.</li>
            <li><b>Bước 3 — Lọc từ trung tâm (Simple Subject):</b> Gạch bỏ mạo từ (<i>the, a</i>), số đếm (<i>two</i>), tính từ (<i>young, playful, friendly</i>) và sở hữu cách (<i>Jan's</i>) để còn đúng <b>1 danh từ chính</b>.</li>
          </ul>
        </div>
        <div class="chant-rhyme">
          💡 <b>Tóm tắt nhanh:</b> Tìm <b>Main Verb</b> trước → Tách câu bằng dấu <code>|</code> → Trái lọc <b>1 Head Noun</b> (Simple Subject), Phải lấy <b>1 Main Verb</b> (Simple Predicate).
        </div>
      </div>

      <!-- 2. INTERACTIVE SENTENCE STRUCTURE INSPECTOR -->
      <div class="xray-box">
        <div style="font-weight:900;color:#1e1b4b;font-size:0.93rem;">🔬 Bảng Phân Tích Cấu Trúc Câu Tương Tác (Bấm từng thành phần để quan sát)</div>
        <div class="xray-pills">
          <button type="button" class="xray-pill active" onclick="SQGames.grammarXray('all', this)">👁️ Toàn bộ câu</button>
          <button type="button" class="xray-pill" onclick="SQGames.grammarXray('cs', this)">🔵 Complete Subject</button>
          <button type="button" class="xray-pill" onclick="SQGames.grammarXray('ss', this)">⭐ Simple Subject (1 danh từ)</button>
          <button type="button" class="xray-pill" onclick="SQGames.grammarXray('cp', this)">🟢 Complete Predicate</button>
          <button type="button" class="xray-pill" onclick="SQGames.grammarXray('sp', this)">⚡ Simple Predicate (1 động từ)</button>
        </div>
        <div class="xray-text">
          <div style="margin-bottom:6px;">
            1. <span class="xray-seg" data-role="cs" style="background:#dbeafe;">The young</span> <span class="xray-seg" data-role="cs ss" style="background:#fef08a;"><b>boy</b></span> <span class="g-cut-bar">|</span> <span class="xray-seg" data-role="cp sp" style="background:#bbf7d0;"><b>rode</b></span> <span class="xray-seg" data-role="cp" style="background:#dcfce7;">the bus to school.</span>
          </div>
          <div style="margin-bottom:6px;">
            2. <span class="xray-seg" data-role="cs" style="background:#dbeafe;">The two playful</span> <span class="xray-seg" data-role="cs ss" style="background:#fef08a;"><b>children</b></span> <span class="g-cut-bar">|</span> <span class="xray-seg" data-role="cp sp" style="background:#bbf7d0;"><b>made up</b></span> <span class="xray-seg" data-role="cp" style="background:#dcfce7;">a new game.</span>
          </div>
          <div>
            3. <span class="xray-seg" data-role="cs" style="background:#dbeafe;">The shy</span> <span class="xray-seg" data-role="cs ss" style="background:#fef08a;"><b>rabbit</b></span> <span class="g-cut-bar">|</span> <span class="xray-seg" data-role="cp sp" style="background:#bbf7d0;"><b>hopped</b></span> <span class="xray-seg" data-role="cp" style="background:#dcfce7;">away quickly.</span>
          </div>
        </div>
        <div class="xray-tip">🔬 Bấm vào từng thành phần phía trên để quan sát cấu trúc Complete / Simple Subject và Predicate trong câu.</div>
      </div>

      <!-- 3. HANDWRITTEN ANALYSIS SCRATCHPAD -->
      <div class="spo-paper">
        <div class="spo-paper-head">
          <span>📓 Nháp Phân Tích — Gạch bỏ từ bổ nghĩa để lọc đúng từ trung tâm (Ex 9A &amp; 9B)</span>
          <span class="badge b-purple">Kỹ thuật lọc từ</span>
        </div>
        <div class="spo-row">
          <div class="spo-lbl">Câu 1 (Simple Subject)</div>
          <div class="spo-note"><span class="g-peel-del">The young</span> <span class="g-core-pill">boy</span> <span class="g-cut-bar">|</span> rode the bus to school. ➜ Danh từ chính: <b>boy</b></div>
        </div>
        <div class="spo-row">
          <div class="spo-lbl">Câu 2 (Simple Subject)</div>
          <div class="spo-note"><span class="g-peel-del">The two playful</span> <span class="g-core-pill">children</span> <span class="g-cut-bar">|</span> made up a new game. ➜ Danh từ chính: <b>children</b></div>
        </div>
        <div class="spo-row">
          <div class="spo-lbl">Câu 3 (Sở hữu cách)</div>
          <div class="spo-note"><span class="g-peel-del">Jan's friendly</span> <span class="g-core-pill">dog</span> <span class="g-cut-bar">|</span> ran very fast. ➜ <i>Jan's</i> chỉ bổ nghĩa sở hữu; chủ thể chạy là <b>dog</b></div>
        </div>
        <div class="spo-row">
          <div class="spo-lbl">Câu 4 (Simple Predicate)</div>
          <div class="spo-note">My brother Ken <span class="g-cut-bar">|</span> <span class="g-core-pill">collects</span> <span class="g-peel-del">old stamps.</span> ➜ Động từ chính: <b>collects</b></div>
        </div>
      </div>

      <!-- 4. COMPOUND SUBJECT vs COMPOUND PREDICATE -->
      <div class="g-metaphor-grid two-col">
        <div class="g-meta-card gm-blue">
          <div class="g-meta-head">Compound Subject — Chủ ngữ ghép (CS)</div>
          <div style="font-size:0.83rem;color:#334155;"><b>Cấu trúc:</b> <b>2+ chủ ngữ</b> nối bằng <i>and / or</i> cùng thực hiện <b>1 vị ngữ chung</b>.</div>
          <div class="g-meta-ex">
            <b style="color:#2563eb;">The cat</b> <b style="color:#dc2626;">and</b> <b style="color:#2563eb;">dog</b> <span class="g-cut-bar">|</span> <span style="color:#059669;">get along very well.</span><br/>
            <span style="font-size:0.78rem;font-style:italic;color:#64748b;">(2 chủ ngữ: The cat + dog → cùng 1 động từ get along)</span>
          </div>
          <div class="g-meta-ex">
            <b style="color:#2563eb;">Aunt Eileen</b> <b style="color:#dc2626;">and</b> <b style="color:#2563eb;">Uncle Will</b> <span class="g-cut-bar">|</span> <span style="color:#059669;">live down the block.</span>
          </div>
        </div>
        <div class="g-meta-card gm-purple">
          <div class="g-meta-head">Compound Predicate — Vị ngữ ghép (CP)</div>
          <div style="font-size:0.83rem;color:#334155;"><b>Cấu trúc:</b> <b>1 chủ ngữ</b> nhưng thực hiện <b>2+ hành động</b> nối bằng <i>and / or</i>.</div>
          <div class="g-meta-ex">
            <span style="color:#2563eb;">We</span> <span class="g-cut-bar">|</span> <b style="color:#059669;">could drive</b> <b style="color:#dc2626;">or</b> <b style="color:#059669;">walk</b> to school.<br/>
            <span style="font-size:0.78rem;font-style:italic;color:#64748b;">(1 chủ ngữ We → 2 hành động: drive / walk)</span>
          </div>
          <div class="g-meta-ex">
            <span style="color:#2563eb;">My little sisters</span> <span class="g-cut-bar">|</span> <b style="color:#059669;">whine, fuss,</b> <b style="color:#dc2626;">and</b> <b style="color:#059669;">cry</b> at bedtime.
          </div>
        </div>
      </div>

      <div class="kid-trap-box">
        <b>⚠️ Lưu ý phân biệt với Câu ghép (Ex 10):</b> Câu có Compound Subject (<i>The cat and dog...</i>) hoặc Compound Predicate (<i>We could drive or walk...</i>) <b>vẫn là Simple Sentence</b>, vì hai bên từ <i>and / or</i> không tạo thành 2 mệnh đề độc lập có chủ ngữ và động từ riêng.
      </div>
      <div class="mini-game-wrap">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <b style="color:#312e81;">✂️ Luyện Phản Xạ: Sentence Ninja — Tách Subject | Predicate nhanh!</b>
          <button class="btn btn-purple btn-sm" onclick="SQGames.startSentenceNinja('sentenceNinjaHost')">✂️ Bắt đầu luyện tập</button>
        </div>
        <div id="sentenceNinjaHost"></div>
      </div>
    </div>

    <div class="card k-section gram-card gc-blue" id="k-grammar-sentences" data-group="II. GRAMMAR &amp; SENTENCES" data-nav="2.2 Sentences, Clauses &amp; Relatives">
      <div class="card-title"><span>🔗 2.2 Simple, Compound &amp; Complex Sentences + Clauses &amp; Relatives</span><span class="badge b-blue">Grammar Ex 10–11</span></div>
      <p style="margin:-10px 0 12px;font-size:0.86rem;font-style:italic;color:#64748b;">(Phân loại câu đơn – câu ghép – câu phức, mệnh đề độc lập/phụ thuộc và từ quan hệ)</p>

      <!-- 1. 3 SENTENCE STRUCTURES -->
      <div class="g-metaphor-grid">
        <div class="g-meta-card gm-blue">
          <div class="g-meta-head">1. Simple Sentence (Câu đơn)</div>
          <div style="font-size:0.82rem;color:#334155;"><b>Công thức:</b> <code>1 Independent Clause</code> — diễn đạt 1 ý trọn vẹn duy nhất.</div>
          <div class="g-meta-ex">
            The balloon drifted up into the fluffy clouds above.<br/>
            <span style="font-size:0.77rem;font-style:italic;color:#64748b;">(Câu có thể dài nhờ cụm giới từ nhưng chỉ có 1 mệnh đề chính.)</span>
          </div>
        </div>
        <div class="g-meta-card gm-green">
          <div class="g-meta-head">2. Compound Sentence (Câu ghép)</div>
          <div style="font-size:0.82rem;color:#334155;"><b>Công thức:</b> <code>Independent , FANBOYS + Independent</code> — nối 2 mệnh đề độc lập ngang hàng.</div>
          <div class="g-meta-ex">
            <b style="color:#2563eb;">We left early</b><b style="color:#dc2626;">, yet</b> <b style="color:#059669;">the traffic still made us late.</b><br/>
            <span style="font-size:0.77rem;font-style:italic;color:#64748b;">(Cả hai vế trước và sau dấu phẩy đều tự đứng thành câu hoàn chỉnh.)</span>
          </div>
        </div>
        <div class="g-meta-card gm-purple">
          <div class="g-meta-head">3. Complex Sentence (Câu phức)</div>
          <div style="font-size:0.82rem;color:#334155;"><b>Công thức:</b> <code>Independent + Dependent</code> — 1 mệnh đề chính đi kèm 1 mệnh đề phụ thuộc.</div>
          <div class="g-meta-ex">
            <b style="color:#be123c;">Because she was so smart,</b> <b style="color:#2563eb;">she got a perfect score.</b><br/>
            <span style="font-size:0.77rem;font-style:italic;color:#64748b;">(Mệnh đề bắt đầu bằng "Because" cần bám vào mệnh đề chính để đủ nghĩa.)</span>
          </div>
        </div>
      </div>

      <!-- 2. THE STAND-ALONE TEST (INDEPENDENT vs DEPENDENT) -->
      <div class="g-door-box">
        <div style="font-weight:900;color:#92400e;font-size:0.95rem;">🔎 Kiểm Tra Tính Trọn Vẹn (The Stand-Alone Test) — Phân biệt Independent (I) &amp; Dependent (D) (Ex 11A)</div>
        <div style="font-size:0.84rem;color:#78350f;margin-top:4px;">
          <b>Cách kiểm tra:</b> Đọc mệnh đề đó một mình và tự hỏi: <i>"Người nghe đã hiểu trọn vẹn thông tin chưa, hay vẫn phải hỏi tiếp 'rồi sao nữa'?"</i>
        </div>
        <div class="g-door-grid">
          <div class="g-door-card ok">
            <div style="font-weight:900;color:#15803d;font-size:0.88rem;">✅ Independent Clause (I) — Mệnh đề độc lập</div>
            <div style="font-size:0.83rem;margin-top:5px;line-height:1.55;">
              • Ví dụ: <i>"<b>She got a perfect score.</b>"</i> • <i>"<b>The school bell rang.</b>"</i><br/>
              • Đủ Chủ ngữ + Động từ và <b>diễn đạt một ý hoàn chỉnh</b> → có thể đứng một mình thành câu.
            </div>
          </div>
          <div class="g-door-card wait">
            <div style="font-weight:900;color:#be123c;font-size:0.88rem;">❓ Dependent Clause (D) — Mệnh đề phụ thuộc</div>
            <div style="font-size:0.83rem;margin-top:5px;line-height:1.55;">
              • Ví dụ: <i>"<b>Because</b> she was so smart..."</i> • <i>"<b>When</b> it was time to go..."</i><br/>
              • Bắt đầu bằng liên từ phụ thuộc (<i>Because, When, Before...</i>) → <b>chưa trọn nghĩa</b>, không thể đứng một mình.
            </div>
          </div>
        </div>
      </div>

      <div class="chant-box">
        <div class="chant-head">🧠 QUY TẮC NHẬN DIỆN FANBOYS &amp; AAAWWUBBIS <span class="badge b-blue">Ex 10 &amp; Ex 11A</span></div>
        <div class="chant-rule">
          <b>📌 Hai bộ từ khóa trọng tâm cần nắm chắc:</b>
          <ul class="indent-list">
            <li><b>FANBOYS (Coordinating Conjunctions):</b> <code>For, And, Nor, But, Or, Yet, So</code> — dùng để nối 2 mệnh đề độc lập trong <b>Compound Sentence</b> (luôn có dấu phẩy phía trước).</li>
            <li><b>AAAWWUBBIS (Subordinating Conjunctions):</b> <code>After, Although, As, When, While, Until, Because, Before, If, Since</code> — mở đầu một <b>Dependent Clause (D)</b>.</li>
            <li><b>Quy tắc dấu phẩy ở câu phức:</b> Nếu <b>Dependent đứng trước</b> (<code>D, I</code>) → <b>có dấu phẩy</b>; nếu <b>Independent đứng trước</b> (<code>I D</code>) → <b>không cần dấu phẩy</b>.</li>
          </ul>
        </div>
      </div>

      <h4 style="margin:12px 0 6px;color:#1e1b4b;">🌈 7 Liên Từ Nối FANBOYS — Chọn đúng theo quan hệ logic (Ex 10B)</h4>
      <div class="fanboys-grid">
        <div class="fb-card fb-c1">
          <div class="fb-card-head"><div class="fb-letter">F</div><div><b>FOR</b><br/><span style="font-size:0.78rem;font-style:italic;color:#64748b;">(vì — giải thích nguyên nhân)</span></div></div>
          <div class="il-sentence"><span class="il-chunk"><span class="il-en c-plain">I hurried</span><span class="il-vi">(Tớ vội vàng)</span></span><span class="il-chunk"><span class="il-en c-red">, for</span><span class="il-vi">(vì)</span></span><span class="il-chunk"><span class="il-en c-plain">the store was closing.</span><span class="il-vi">(cửa hàng sắp đóng cửa)</span></span></div>
        </div>
        <div class="fb-card fb-c2">
          <div class="fb-card-head"><div class="fb-letter">A</div><div><b>AND</b><br/><span style="font-size:0.78rem;font-style:italic;color:#64748b;">(và — bổ sung thông tin)</span></div></div>
          <div class="il-sentence"><span class="il-chunk"><span class="il-en c-plain">We have a new car</span><span class="il-vi">(Nhà tớ có xe mới)</span></span><span class="il-chunk"><span class="il-en c-red">, and</span><span class="il-vi">(và)</span></span><span class="il-chunk"><span class="il-en c-plain">it is bright red.</span><span class="il-vi">(nó màu đỏ tươi)</span></span></div>
        </div>
        <div class="fb-card fb-c3">
          <div class="fb-card-head"><div class="fb-letter">N</div><div><b>NOR</b><br/><span style="font-size:0.78rem;font-style:italic;color:#64748b;">(cũng không — 2 vế phủ định)</span></div></div>
          <div class="il-sentence"><span class="il-chunk"><span class="il-en c-plain">He did not call</span><span class="il-vi">(Cậu ấy không gọi)</span></span><span class="il-chunk"><span class="il-en c-red">, nor</span><span class="il-vi">(cũng không)</span></span><span class="il-chunk"><span class="il-en c-plain">did he write.</span><span class="il-vi">(viết thư)</span></span></div>
        </div>
        <div class="fb-card fb-c4">
          <div class="fb-card-head"><div class="fb-letter">B</div><div><b>BUT</b><br/><span style="font-size:0.78rem;font-style:italic;color:#64748b;">(nhưng — đối lập trực tiếp)</span></div></div>
          <div class="il-sentence"><span class="il-chunk"><span class="il-en c-plain">Haley is good at math</span><span class="il-vi">(Haley giỏi Toán)</span></span><span class="il-chunk"><span class="il-en c-red">, but</span><span class="il-vi">(nhưng)</span></span><span class="il-chunk"><span class="il-en c-plain">Raul is better at science.</span><span class="il-vi">(Raul giỏi Khoa học hơn)</span></span></div>
        </div>
        <div class="fb-card fb-c5">
          <div class="fb-card-head"><div class="fb-letter">O</div><div><b>OR</b><br/><span style="font-size:0.78rem;font-style:italic;color:#64748b;">(hoặc — đưa ra lựa chọn)</span></div></div>
          <div class="il-sentence"><span class="il-chunk"><span class="il-en c-plain">We can go to Florida</span><span class="il-vi">(Ta có thể đi Florida)</span></span><span class="il-chunk"><span class="il-en c-red">, or</span><span class="il-vi">(hoặc)</span></span><span class="il-chunk"><span class="il-en c-plain">we can visit California.</span><span class="il-vi">(thăm California)</span></span></div>
        </div>
        <div class="fb-card fb-c6">
          <div class="fb-card-head"><div class="fb-letter">Y</div><div><b>YET</b><br/><span style="font-size:0.78rem;font-style:italic;color:#64748b;">(tuy nhiên — tương phản bất ngờ)</span></div></div>
          <div class="il-sentence"><span class="il-chunk"><span class="il-en c-plain">The ostrich has wings</span><span class="il-vi">(Đà điểu có cánh)</span></span><span class="il-chunk"><span class="il-en c-red">, yet</span><span class="il-vi">(tuy nhiên)</span></span><span class="il-chunk"><span class="il-en c-plain">this bird cannot fly.</span><span class="il-vi">(loài chim này không bay được)</span></span></div>
        </div>
        <div class="fb-card fb-c7">
          <div class="fb-card-head"><div class="fb-letter">S</div><div><b>SO</b><br/><span style="font-size:0.78rem;font-style:italic;color:#64748b;">(vì vậy — chỉ kết quả)</span></div></div>
          <div class="il-sentence"><span class="il-chunk"><span class="il-en c-plain">The storm was severe</span><span class="il-vi">(Cơn bão rất dữ dội)</span></span><span class="il-chunk"><span class="il-en c-red">, so</span><span class="il-vi">(vì vậy)</span></span><span class="il-chunk"><span class="il-en c-plain">school closed early.</span><span class="il-vi">(trường cho nghỉ sớm)</span></span></div>
        </div>
      </div>

      <!-- 3. RELATIVE PRONOUN vs RELATIVE ADVERB -->
      <h4 style="margin:14px 0 6px;color:#1e1b4b;">🔎 Phân Biệt Relative Pronoun &amp; Relative Adverb (Ex 11B)</h4>
      <div class="g-metaphor-grid two-col">
        <div class="g-meta-card gm-purple">
          <div class="g-meta-head">Relative Pronoun — Đại từ quan hệ (Người / Vật)</div>
          <div style="font-size:0.83rem;color:#334155;"><b>5 từ:</b> <code>who, whom, whose, which, that</code><br/>Thay thế cho danh từ chỉ <b>người</b> hoặc <b>vật / sự việc</b>. Mẹo phân biệt <i>who/whom</i>: nếu thay bằng <i>he/she</i> → dùng <b>who</b>; nếu thay bằng <i>hi<u>m</u>/her</i> → dùng <b>who<u>m</u></b>.</div>
          <div class="g-meta-ex">
            This is Harry, <b style="color:#dc2626;">whom</b> I met yesterday. <span style="color:#64748b;">(thay cho tân ngữ chỉ người: Harry)</span><br/>
            I fixed the lock, <b style="color:#dc2626;">which</b> wasn't easy! <span style="color:#64748b;">(thay cho sự việc sửa ổ khóa)</span>
          </div>
        </div>
        <div class="g-meta-card gm-amber">
          <div class="g-meta-head">Relative Adverb — Trạng từ quan hệ (Thời gian / Nơi chốn / Lý do)</div>
          <div style="font-size:0.83rem;color:#334155;"><b>Chỉ gồm 3 từ:</b> <code>when</code> (thời gian), <code>where</code> (nơi chốn), <code>why</code> (lý do). Khi từ quan hệ đứng sau danh từ chỉ thời gian, địa điểm hoặc lý do → chọn ngay <b>Relative Adverb</b>.</div>
          <div class="g-meta-ex">
            I remember the day <b style="color:#dc2626;">when</b> we first met. <span style="color:#64748b;">(bổ nghĩa cho thời gian: the day)</span><br/>
            This is the place <b style="color:#dc2626;">where</b> we had lunch. <span style="color:#64748b;">(bổ nghĩa cho địa điểm: the place)</span>
          </div>
        </div>
      </div>

      <!-- 4. 3 COMMON PITFALL FLIP CARDS -->
      <div style="font-weight:900;color:#1e1b4b;font-size:0.93rem;margin:12px 0 4px;">🃏 3 Lỗi Nhầm Lẫn Phổ Biến (Bấm để xem phân tích chuẩn)</div>
      <div class="upgrade-grid">
        <div class="upg-card">
          <div>
            <div class="upg-badge" style="color:#be123c;">⚠️ Lỗi 1: Cứ thấy "and" là Compound?</div>
            <div class="upg-before"><i>"The cat and dog play together."</i> — Có từ <b>and</b> nên là Compound Sentence.</div>
            <div class="upg-after">✅ <b>Phân tích đúng:</b> Kiểm tra 2 bên từ <i>and</i>: bên trái <i>"The cat"</i> không có động từ → Đây chỉ là <b>Simple Sentence</b> có Compound Subject.</div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.toggleUpgrade(this)">✨ Xem giải thích chuẩn</button>
        </div>
        <div class="upg-card">
          <div>
            <div class="upg-badge" style="color:#be123c;">⚠️ Lỗi 2: Dấu phẩy với "Because / When"</div>
            <div class="upg-before">Mỗi khi có <b>Because / When</b> đều phải thêm dấu phẩy vào giữa câu.</div>
            <div class="upg-after">✅ <b>Phân tích đúng:</b> <b>Because / When</b> đứng <b>đầu câu</b> (<code>D, I</code>) → có dấu phẩy. Đứng <b>giữa câu</b> (<code>I D</code>) → không cần dấu phẩy.</div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.toggleUpgrade(this)">✨ Xem giải thích chuẩn</button>
        </div>
        <div class="upg-card">
          <div>
            <div class="upg-badge" style="color:#be123c;">⚠️ Lỗi 3: Nhầm "when / where" là Pronoun</div>
            <div class="upg-before">Từ <b>when</b> và <b>where</b> đứng nối mệnh đề nên là Relative Pronoun.</div>
            <div class="upg-after">✅ <b>Phân tích đúng:</b> <b>when</b> (thời gian), <b>where</b> (nơi chốn) và <b>why</b> (lý do) luôn là <b>Relative Adverb</b>; chỉ <i>who/whom/whose/which/that</i> mới là Pronoun.</div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.toggleUpgrade(this)">✨ Xem giải thích chuẩn</button>
        </div>
      </div>

      <!-- 5. INTERACTIVE LOGIC CHECK LAB -->
      <div class="spo-lab-box">
        <div style="font-weight:900;color:#312e81;font-size:0.94rem;">🧪 Kiểm Tra Nhanh Tư Duy Ngữ Pháp (3 câu thực hành ngắn)</div>
        <div class="spo-drill-card">
          <div style="font-weight:800;font-size:0.86rem;color:#1e1b4b;">1. Dùng Stand-Alone Test: Mệnh đề <i>"Before I could ask."</i> thuộc loại nào?</div>
          <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:8px;">
            <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.checkGramDrill('gDrillFb1', false, 'Khi đọc riêng Before I could ask, ý vẫn bị bỏ lửng (chưa biết chuyện gì xảy ra trước khi hỏi) nên không thể đứng một mình.')">Independent Clause (I)</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.checkGramDrill('gDrillFb1', true, 'Bắt đầu bằng liên từ phụ thuộc Before (AAAWWUBBIS) và chưa đủ nghĩa hoàn chỉnh → Dependent Clause (D).')">Dependent Clause (D)</button>
          </div>
          <div id="gDrillFb1" class="game-fb"></div>
        </div>
        <div class="spo-drill-card">
          <div style="font-weight:800;font-size:0.86rem;color:#1e1b4b;">2. Chọn liên từ phù hợp quan hệ logic: <i>"The ostrich has wings, ___ this bird cannot fly."</i></div>
          <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:8px;">
            <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.checkGramDrill('gDrillFb2', false, 'nor chỉ dùng khi cả 2 mệnh đề đều ở dạng phủ định (không... cũng không...). Ở đây vế đầu khẳng định đà điểu có cánh.')">nor</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.checkGramDrill('gDrillFb2', true, 'yet diễn tả sự tương phản bất ngờ (có cánh nhưng lại không thể bay).')">yet</button>
          </div>
          <div id="gDrillFb2" class="game-fb"></div>
        </div>
        <div class="spo-drill-card">
          <div style="font-weight:800;font-size:0.86rem;color:#1e1b4b;">3. Xác định từ loại: Trong câu <i>"This is the place <b>where</b> we had lunch."</i>, từ <b>where</b> là gì?</div>
          <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:8px;">
            <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.checkGramDrill('gDrillFb3', false, 'Relative Pronoun chỉ thay cho người hoặc vật (who, whom, whose, which, that). Còn where bổ nghĩa cho địa điểm the place.')">Relative Pronoun</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.checkGramDrill('gDrillFb3', true, 'where chỉ địa điểm (the place) → thuộc nhóm Relative Adverb (when, where, why).')">Relative Adverb</button>
          </div>
          <div id="gDrillFb3" class="game-fb"></div>
        </div>
      </div>
    </div>

    <div class="card k-section gram-card gc-amber" id="k-grammar-runon" data-group="II. GRAMMAR &amp; SENTENCES" data-nav="2.3 Fixing Run-Ons &amp; Combining">
      <div class="card-title"><span>🛠️ 2.3 Fixing Run-On Sentences &amp; Combining with "and"</span><span class="badge b-amber">Grammar Ex 12–13</span></div>
      <p style="margin:-10px 0 12px;font-size:0.86rem;font-style:italic;color:#64748b;">(Cách nhận diện lỗi ngắt câu Run-On / Comma Splice và quy tắc hòa hợp động từ khi gộp câu với "and")</p>

      <!-- 1. 2 STRUCTURAL ERRORS -->
      <div class="g-metaphor-grid two-col">
        <div class="g-meta-card gm-rose">
          <div class="g-meta-head">❌ Lỗi 1: Run-On Sentence (2 câu dính liền)</div>
          <div style="font-size:0.83rem;color:#334155;">Hai mệnh đề độc lập được viết nối tiếp nhau mà <b>không có dấu câu hoặc từ nối</b> ở giữa.</div>
          <div class="g-meta-ex">
            We have a new car <b style="color:#dc2626;">❌</b> it is bright red.<br/>
            The dog ran to meet its owner <b style="color:#dc2626;">❌</b> it was happy to see him.
          </div>
        </div>
        <div class="g-meta-card gm-amber">
          <div class="g-meta-head">❌ Lỗi 2: Comma Splice (Nối 2 câu chỉ bằng 1 dấu phẩy)</div>
          <div style="font-size:0.83rem;color:#334155;">Một dấu phẩy đứng riêng lẻ <b>không đủ sức nối 2 mệnh đề độc lập</b>; muốn giữ dấu phẩy bắt buộc phải có thêm <b>FANBOYS</b>.</div>
          <div class="g-meta-ex">
            I must hurry up<b style="color:#dc2626;">, ❌</b> the store will close shortly.<br/>
            <span style="font-size:0.78rem;font-style:italic;color:#64748b;">(Cần tách bằng dấu chấm, chấm phẩy, hoặc thêm liên từ because / for.)</span>
          </div>
        </div>
      </div>

      <div class="chant-box">
        <div class="chant-head">🧠 3 CÁCH SỬA CHUẨN CHO RUN-ON &amp; COMMA SPLICE <span class="badge b-amber">Ex 12</span></div>
        <div class="chant-rule">
          <b>📌 Chọn 1 trong 3 phương án dưới đây đều đạt điểm tối đa:</b>
          <ul class="indent-list">
            <li><b>Cách 1 — Tách thành 2 câu riêng (Period + Capital):</b> Đặt dấu chấm <code>.</code> và <b>viết hoa</b> chữ cái đầu câu thứ hai (<i>We have a new car<b>. It</b> is bright red.</i>).</li>
            <li><b>Cách 2 — Nối bằng liên từ phù hợp:</b> Dùng <code>, + FANBOYS</code> hoặc liên từ phụ thuộc như <code>because</code> (<i>I must hurry up <b>because</b> the store will close shortly.</i>).</li>
            <li><b>Cách 3 — Dùng dấu chấm phẩy (<code>;</code>):</b> Nối 2 mệnh đề độc lập có quan hệ ý nghĩa chặt chẽ (<i>We have a new car<b>;</b> it is bright red.</i>).</li>
          </ul>
        </div>
      </div>

      <!-- 2. SUBJECT-VERB AGREEMENT WHEN COMBINING WITH "AND" (EX 13) -->
      <h4 style="margin:14px 0 6px;color:#1e1b4b;">⚖️ Quy Tắc Hòa Hợp Chủ Ngữ – Động Từ Khi Gộp Với "and" (Ex 13)</h4>
      <div class="g-scale-box">
        <div class="g-scale-side one">
          <div style="font-weight:900;color:#c2410c;font-size:0.9rem;">Chủ ngữ số ít (1 đối tượng) ➜ Động từ thêm <code>-s / -es</code></div>
          <div style="font-size:0.83rem;color:#475569;margin-top:4px;line-height:1.55;">
            Ở thì hiện tại đơn, khi mỗi câu chỉ có 1 chủ ngữ số ít:<br/>
            • Kelsey <b style="color:#dc2626;">goes</b> to summer camp.<br/>
            • The rabbit <b style="color:#dc2626;">hides</b> under a bush.
          </div>
        </div>
        <div class="g-scale-side two">
          <div style="font-weight:900;color:#047857;font-size:0.9rem;">Gộp 2 chủ ngữ bằng "and" (Số nhiều) ➜ Động từ bỏ <code>-s / -es</code></div>
          <div style="font-size:0.83rem;color:#475569;margin-top:4px;line-height:1.55;">
            Khi gộp thành Compound Subject (2+ đối tượng = số nhiều), động từ trở về dạng nguyên mẫu:<br/>
            • Kelsey <b>and</b> Alvin <b style="color:#059669;">go</b> to summer camp.<br/>
            • The rabbit <b>and</b> the squirrel <b style="color:#059669;">hide</b> under a bush.
          </div>
        </div>
      </div>

      <!-- 3. INTERACTIVE BEFORE -> AFTER CORRECTION CARDS -->
      <div style="font-weight:900;color:#1e1b4b;font-size:0.93rem;margin:12px 0 4px;">🔄 3 Mẫu Sửa &amp; Gộp Câu Chuẩn (Bấm để đối chiếu trước và sau khi sửa)</div>
      <div class="upgrade-grid">
        <div class="upg-card">
          <div>
            <div class="upg-badge" style="color:#be123c;">Mẫu 1: Sửa Run-On Sentence</div>
            <div class="upg-before">We have a new car it is bright red.</div>
            <div class="upg-after">✅ <b>Câu đúng:</b> We have a new car<b>. It</b> is bright red.<br/><i>(Hoặc: We have a new car<b>, and</b> it is bright red.)</i></div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.toggleUpgrade(this)">✨ Xem đáp án chuẩn</button>
        </div>
        <div class="upg-card">
          <div>
            <div class="upg-badge" style="color:#b45309;">Mẫu 2: Sửa Comma Splice</div>
            <div class="upg-before">I must hurry up, the store will close shortly.</div>
            <div class="upg-after">✅ <b>Câu đúng:</b> I must hurry up <b>because</b> the store will close shortly.<br/><i>(Hoặc: I must hurry up<b>. The</b> store will close shortly.)</i></div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.toggleUpgrade(this)">✨ Xem đáp án chuẩn</button>
        </div>
        <div class="upg-card">
          <div>
            <div class="upg-badge" style="color:#047857;">Mẫu 3: Gộp câu chung "I am"</div>
            <div class="upg-before">I am a student. I am a volunteer.</div>
            <div class="upg-after">✅ <b>Câu đúng:</b> I am a student <b>and</b> a volunteer.<br/><i>(Giữ nguyên phần lặp "I am", nối 2 danh từ bằng "and".)</i></div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.toggleUpgrade(this)">✨ Xem đáp án chuẩn</button>
        </div>
      </div>

      <!-- 4. INTERACTIVE EDITING CHECK LAB -->
      <div class="spo-lab-box">
        <div style="font-weight:900;color:#92400e;font-size:0.94rem;">🧪 Kiểm Tra Nhanh Kỹ Năng Sửa &amp; Gộp Câu (2 câu thực hành)</div>
        <div class="spo-drill-card">
          <div style="font-weight:800;font-size:0.86rem;color:#1e1b4b;">1. Sửa lỗi Run-on: <i>"The dog ran to meet its owner it was happy to see him."</i> — Phương án nào đúng ngữ pháp?</div>
          <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:8px;">
            <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.checkGramDrill('gDocFb1', false, 'Thêm duy nhất 1 dấu phẩy sẽ tạo ra lỗi Comma Splice. Cần tách bằng dấu chấm + viết hoa, hoặc nối bằng , and / because.')">The dog ran to meet its owner, it was happy to see him.</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.checkGramDrill('gDocFb1', true, 'Tách thành 2 câu độc lập bằng dấu chấm và viết hoa chữ It (hoặc dùng because) là cách sửa hoàn chỉnh.')">The dog ran to meet its owner. It was happy to see him.</button>
          </div>
          <div id="gDocFb1" class="game-fb"></div>
        </div>
        <div class="spo-drill-card">
          <div style="font-weight:800;font-size:0.86rem;color:#1e1b4b;">2. Gộp 2 câu <i>"The rabbit hides under a bush."</i> + <i>"The squirrel hides under a bush."</i> bằng <b>and</b>:</div>
          <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:8px;">
            <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.checkGramDrill('gDocFb2', false, 'Chủ ngữ ghép The rabbit and the squirrel là số nhiều nên động từ phải chia số nhiều: hides → hide.')">The rabbit and the squirrel hides under a bush.</button>
            <button type="button" class="btn btn-outline btn-sm" onclick="SQGames.checkGramDrill('gDocFb2', true, 'Chủ ngữ ghép (2 đối tượng) đi với động từ nguyên mẫu số nhiều: hide.')">The rabbit and the squirrel hide under a bush.</button>
          </div>
          <div id="gDocFb2" class="game-fb"></div>
        </div>
      </div>
    </div>

    <div class="card k-section card-hero" id="k-grammar-summary" data-group="II. GRAMMAR &amp; SENTENCES" data-nav="2.4 Grammar Decision Map">
      <div class="card-title"><span>🏆 2.4 Sơ Đồ Tư Duy Logic &amp; Bảng Tổng Kết Ngữ Pháp</span><span class="badge b-green">Ôn nhanh trước giờ thi</span></div>
      <p style="margin:-10px 0 10px;font-size:0.86rem;font-style:italic;color:#64748b;">(Quy trình suy luận từng bước cho toàn bộ 5 dạng bài Ngữ pháp Ex 9–13)</p>

      <!-- ANALYTICAL DECISION MAP -->
      <div class="g-tree-grid">
        <div class="g-tree-card">
          <div class="g-tree-q">1. Khi làm Subject &amp; Predicate (Ex 9)</div>
          <ol class="g-tree-steps">
            <li>Tìm <b>động từ chính (Main Verb)</b> trước → kẻ vạch <code>|</code> ngay phía trước động từ.</li>
            <li>Hỏi <b>Simple Subject</b>? Bỏ các từ bổ nghĩa bên trái, lấy đúng <b>1 danh từ trung tâm</b>.</li>
            <li>Hỏi <b>Simple Predicate</b>? Lấy đúng <b>1 động từ chính</b> bên phải.</li>
            <li>2+ chủ ngữ + 1 hành động = <b>Compound Subject</b>; 1 chủ ngữ + 2+ hành động = <b>Compound Predicate</b>.</li>
          </ol>
        </div>
        <div class="g-tree-card">
          <div class="g-tree-q">2. Khi phân loại Simple vs. Compound (Ex 10)</div>
          <ol class="g-tree-steps">
            <li>Tìm dấu hiệu <code>, + FANBOYS</code> trong câu.</li>
            <li>Kiểm tra <b>cả hai vế trước và sau liên từ</b>: mỗi vế đều có Chủ ngữ + Động từ riêng?</li>
            <li>Đủ cả 2 vế độc lập → <b>Compound Sentence</b>; thiếu 1 vế → <b>Simple Sentence</b>.</li>
            <li>Chọn liên từ theo quan hệ nghĩa: <i>or</i> (lựa chọn), <i>but</i> (đối lập), <i>yet</i> (bất ngờ), <i>for</i> (lý do), <i>so</i> (kết quả).</li>
          </ol>
        </div>
        <div class="g-tree-card">
          <div class="g-tree-q">3. Khi xác định Clause &amp; Relative (Ex 11)</div>
          <ol class="g-tree-steps">
            <li>Dùng <b>Stand-Alone Test</b>: Đọc một mình đã trọn nghĩa → <b>Independent Clause (I)</b>.</li>
            <li>Bắt đầu bằng <b>AAAWWUBBIS</b> (<i>Because, When, Before...</i>) và chưa trọn ý → <b>Dependent Clause (D)</b>.</li>
            <li>Từ quan hệ chỉ thời gian / nơi chốn / lý do (<code>when, where, why</code>) → <b>Relative Adverb</b>.</li>
            <li>Từ quan hệ thay cho người / vật (<code>who, whom, whose, which, that</code>) → <b>Relative Pronoun</b>.</li>
          </ol>
        </div>
        <div class="g-tree-card">
          <div class="g-tree-q">4. Khi sửa Run-On &amp; gộp "and" (Ex 12–13)</div>
          <ol class="g-tree-steps">
            <li>Phát hiện 2 mệnh đề độc lập dính liền (Run-on) hoặc chỉ ngăn bằng 1 dấu phẩy (Comma Splice).</li>
            <li>Sửa bằng 1 trong 3 cách: <b>dấu chấm + viết hoa</b>, <b>, + FANBOYS / because</b>, hoặc <b>dấu chấm phẩy (;)</b>.</li>
            <li>Khi gộp 2 câu bằng <b>and</b>: lược bỏ phần lặp lại ở vế sau.</li>
            <li>Chủ ngữ ghép với <b>and</b> là số nhiều → nhớ bỏ đuôi <b>-s / -es</b> của động từ (<i>goes → go</i>, <i>hides → hide</i>).</li>
          </ol>
        </div>
      </div>

      <table class="nice">
        <thead><tr><th>Bài tập</th><th>Chủ điểm</th><th>Quy tắc nhận diện nhanh</th><th>Lỗi hay mất điểm nhất</th></tr></thead>
        <tbody>
          <tr><td><b>Ex 9A–B</b></td><td>Simple Subject &amp; Predicate</td><td>Tách trước động từ chính; lấy đúng <b>1 danh từ / 1 động từ trung tâm</b>.</td><td>Chép cả cụm dài thay vì 1 từ chính.</td></tr>
          <tr><td><b>Ex 9C</b></td><td>Compound Subject vs. Predicate</td><td>2+ chủ ngữ + 1 vị ngữ = <b>CS</b>; 1 chủ ngữ + 2+ động từ = <b>CP</b>.</td><td>Nhầm Compound Subject thành Compound Sentence.</td></tr>
          <tr><td><b>Ex 10</b></td><td>Simple vs. Compound</td><td>2 mệnh đề độc lập nối bằng <b>, + FANBOYS</b> → <b>Compound</b>.</td><td>Thấy <i>and / or</i> nhưng quên kiểm tra 2 vế độc lập.</td></tr>
          <tr><td><b>Ex 11A</b></td><td>Independent vs. Dependent</td><td>Stand-Alone Test + nhận diện từ khóa <b>AAAWWUBBIS</b>.</td><td>Tưởng mệnh đề có <i>Because / When</i> đứng một mình được.</td></tr>
          <tr><td><b>Ex 11B</b></td><td>Relative Pronoun vs. Adverb</td><td>Người/Vật = <b>Pronoun</b>; Thời gian/Nơi chốn/Lý do (<i>when, where, why</i>) = <b>Adverb</b>.</td><td>Nhầm <i>when / where</i> là Relative Pronoun.</td></tr>
          <tr><td><b>Ex 12</b></td><td>Run-On &amp; Comma Splice</td><td>Tách bằng <b>. + Viết hoa</b> hoặc nối bằng <b>, FANBOYS / because / ;</b>.</td><td>Đặt dấu chấm nhưng quên viết hoa chữ cái đầu câu thứ 2.</td></tr>
          <tr><td><b>Ex 13</b></td><td>Combine with "and"</td><td>Giữ phần giống nhau, nối phần khác nhau bằng <b>and</b>.</td><td>Quên chia động từ số nhiều (<i>goes → go</i>, <i>hides → hide</i>).</td></tr>
        </tbody>
      </table>
    </div>

    <div class="card k-section gram-card gc-teal" id="k-reading-skills" data-group="III. READING COMPREHENSION" data-nav="3.1 Reading Strategies (A2+ → B1)">
      <div class="card-title"><span>📖 3.1 Reading Comprehension Strategies</span><span class="badge b-teal">Reading Ex 14</span></div>
      <p style="margin:-6px 0 12px;font-size:0.86rem;font-style:italic;color:#64748b;">(Lộ Trình Đọc Hiểu Chuẩn Khoa Học Cho Học Sinh 9 Tuổi A2+ → B1: Dựng "Bộ Phim" Trước → Giải 5 Kỹ Năng Từ Dễ Đến Khó)</p>

      <div class="wi-engine" style="margin-bottom:10px;">
        <div class="wi-step st-idea">
          <div class="wi-step-lbl">1️⃣ PREVIEW (15 giây)</div>
          Đọc <b>Tiêu đề</b> (<i>"Believe It or Not"</i>) để kích hoạt trí tưởng tượng. <b>Chưa cần đọc 5 câu hỏi trước</b> để não không bị rối!
        </div>
        <div class="wi-arrow">➜</div>
        <div class="wi-step st-word">
          <div class="wi-step-lbl">2️⃣ READ ONCE — "MENTAL MOVIE"</div>
          Đọc <b>1 lượt liền mạch hết truyện</b> để dựng bộ phim <b>B – M – E</b> (<i>Đầu – Giữa – Cuối</i>). Gặp từ lạ thì đoán nhanh rồi đọc tiếp, không dừng tra từ điển!
        </div>
        <div class="wi-arrow">➜</div>
        <div class="wi-step st-sent">
          <div class="wi-step-lbl">3️⃣ QUESTION → PROVE IT!</div>
          Đọc từng câu hỏi → quay lại đúng đoạn trong truyện <b>chỉ tay vào 1 câu dẫn chứng</b> → gạch bỏ 2 đáp án sai rồi mới khoanh!
        </div>
      </div>

      <div class="wi-vs" style="margin-bottom:12px;">
        <div class="wi-vs-good"><b>📖 Với Truyện kể (Fiction — như Ex 14):</b> <b>ĐỌC HẾT TRUYỆN 1 LƯỢT TRƯỚC</b> rồi mới làm câu hỏi! Nghiên cứu cho thấy đọc truyện trước giúp dựng bản đồ cốt truyện, tránh quá tải trí nhớ và tránh bẫy suy luận (<i>Feelings, Theme</i>).</div>
        <div class="wi-vs-bad"><b>📊 Khi nào mới "Đọc câu hỏi trước"?</b> Chỉ dùng cho <b>bài thông tin dài / bảng biểu (Non-fiction)</b> cần săn số liệu, năm tháng. Đừng áp dụng máy móc cho truyện có cú twist!</div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <button class="btn btn-outline btn-sm" onclick="SQEngine.focusKnowledge('k-vocab-reading')">🛸 Ôn 10 từ vựng bài đọc "Believe It or Not"</button>
        <button class="btn btn-primary btn-sm" onclick="SQEngine.goTab('tab-worksheet');SQEngine.focusSection('sec-reading');">📝 Vào làm ngay Bài đọc Ex 14</button>
      </div>

      <div class="chant-box">
        <div class="chant-head">⚡ KHẨU QUYẾT ĐỌC HIỂU B1 — "PHIM TRƯỚC, HỎI SAU, CHỈ DẪN CHỨNG!" <span class="badge b-teal">Thứ tự chuẩn</span></div>
        <div class="chant-rule">
          <b>📌 3 quy tắc vàng cho học sinh 9 tuổi (A2+ → B1):</b>
          <ul class="indent-list">
            <li><b>Bước 1 — Dựng phim B–M–E trong đầu:</b> Đọc trọn vẹn 1 lượt để biết <i>Beginning</i> (Ai, ở đâu?), <i>Middle</i> (Chuyện bất ngờ gì xảy ra?), và <i>Ending</i> (Kết thúc &amp; bài học gì?).</li>
            <li><b>Bước 2 — Làm câu Dễ trước, Suy luận sau:</b> Giải theo đúng thứ tự tư duy: <b>Từ vựng → Người kể → Trình tự sự kiện → Cảm xúc nhân vật → Bài học (Theme)</b>.</li>
            <li><b>Bước 3 — Chỉ tay vào bằng chứng (Prove It!):</b> Trước khi khoanh A/B/C/D, luôn tìm đúng <b>1 câu dẫn chứng</b> trong bài — tuyệt đối không đoán mò theo cảm tính!</li>
          </ul>
        </div>
        <div class="chant-rhyme">
          🎶 "1. Đọc <b>TRUYỆN</b> một lượt dựng <b>BỘ PHIM</b> — 2. Gặp từ lạ cứ đoán, đừng dừng im!"<br/>
          🎶 "3. Làm từ <b>TỪ → NGƯỜI KỂ → TRÌNH TỰ</b> — Rồi mới suy <b>CẢM XÚC</b>, chốt <b>THEME</b> chuẩn ngay!"
        </div>
      </div>

      <div style="font-weight:900;color:#1e1b4b;margin:10px 0 8px;font-size:0.9rem;">🧭 5 Kỹ Năng Đọc Hiểu Theo Đúng Thứ Tự Tư Duy (Từ Dễ → Khó • Từ Cấp Độ Từ → Toàn Bài):</div>

      <div class="il-card il-blue">
        <div style="font-weight:900;color:#1d4ed8;margin-bottom:4px;">🔍 Kỹ năng 1 (Cấp độ Từ): Root Words &amp; Context Clues <span style="font-weight:400;font-style:italic;color:#64748b;font-size:0.84rem;">(Gỡ nút thắt từ lạ ngay khi đang đọc)</span></div>
        <ul class="indent-list">
          <li><b>Mẹo tách gốc từ:</b> Gặp từ dài chưa biết nghĩa, tách ngay phần gốc Hy Lạp/Latin quen thuộc (VD: <span class="hl-red">astro</span> = ngôi sao / vũ trụ → <b>astronaut</b> = phi hành gia du hành không gian).</li>
          <li><b>Mẹo ngữ cảnh:</b> Đọc thêm 1 câu đứng trước và 1 câu đứng sau từ đó — tác giả luôn để lại gợi ý giải nghĩa ngay bên cạnh!</li>
        </ul>
      </div>

      <div class="il-card il-amber">
        <div style="font-weight:900;color:#b45309;margin-bottom:4px;">👀 Kỹ năng 2 (Cấp độ Người kể): Narrator &amp; Point of View <span style="font-weight:400;font-style:italic;color:#64748b;font-size:0.84rem;">(Xác định ngay từ Đoạn 1 — Mẹo 3 giây!)</span></div>
        <ul class="indent-list">
          <li><b>Quy tắc vàng:</b> <b>BỎ QUA</b> các chữ nằm trong dấu ngoặc kép <code>"..."</code> (đó là lời thoại), chỉ nhìn phần lời kể bên ngoài!</li>
          <li>Thấy <span class="hl-red">I / me / my / we</span> → <b>First-Person</b> <i>(ngôi thứ nhất — nhân vật trong truyện tự kể, VD: Nina nói "I asked", "I said, blushing")</i>.</li>
          <li>Thấy <b>he / she / they</b> → <b>Third-Person</b> <i>(ngôi thứ ba — người kể chuyện ở ngoài quan sát)</i>.</li>
        </ul>
      </div>

      <div class="il-card il-rose">
        <div style="font-weight:900;color:#be123c;margin-bottom:4px;">⏱️ Kỹ năng 3 (Cấp độ Cốt truyện — Literal): Sequence of Events <span style="font-weight:400;font-style:italic;color:#64748b;font-size:0.84rem;">(Nắm mạch B–M–E &amp; Mẹo khoanh vùng "AFTER X ... BEFORE Y")</span></div>
        <ul class="indent-list">
          <li><b>Mẹo khoanh vùng 2 đầu:</b> Gặp câu <i>"What happens <b>AFTER X</b> but <b>BEFORE Y</b>?"</i> → đánh dấu vị trí câu <b>X</b> và câu <b>Y</b>, đáp án đúng chắc chắn nằm <b>giữa X và Y</b>!</li>
          <li><b>Bản đồ cốt truyện B–M–E của bài "Believe It or Not":</b>
            <div class="ph-demo-row" style="margin-top:6px;">
              <span class="ph-demo-word">B: 1. Lớp học Grammar</span>
              <span class="ph-demo-word">M: 2. Thầy bảo không phải giáo viên</span>
              <span class="ph-demo-word">M: 3. Thầy đến từ hành tinh khác (X)</span>
              <span class="ph-demo-word" style="border-color:#ef4444;background:#fee2e2;color:#b91c1c;">M: 4. Nina hỏi cách đánh vần tên hành tinh ★</span>
              <span class="ph-demo-word">M: 5. Marianne bảo là lời nói dối (Y)</span>
              <span class="ph-demo-word">E: 6. Thầy giảng Story vs. Lie</span>
            </div>
          </li>
        </ul>
      </div>

      <div class="il-card il-purple">
        <div style="font-weight:900;color:#6d28d9;margin-bottom:4px;">😊 Kỹ năng 4 (Cấp độ Suy luận — Inferential): Character Feelings <span style="font-weight:400;font-style:italic;color:#64748b;font-size:0.84rem;">("Show, Don't Tell" — Đọc vị cảm xúc qua hành động &amp; biểu cảm)</span></div>
        <ul class="indent-list">
          <li><b>Mẹo thám tử:</b> Đề bài ít khi nói thẳng <i>"She was embarrassed"</i>, mà sẽ tả <b>dấu hiệu cơ thể / giọng nói</b>:</li>
          <li><i>"I said, <span class="hl-red">blushing</span>"</i> <i>(đỏ mặt)</i> → <b>embarrassed</b> <i>(ngượng ngùng / xấu hổ)</i>.</li>
          <li><i>"he <span class="hl-red">stammered</span>"</i> <i>(nói lắp bắp)</i> → <b>shocked / nervous</b> <i>(sốc / hồi hộp)</i>; <i>"<span class="hl-red">pleaded</span>"</i> <i>(nài nỉ)</i> → <b>eager / curious</b> <i>(háo hức)</i>.</li>
        </ul>
      </div>

      <div class="il-card il-green">
        <div style="font-weight:900;color:#15803d;margin-bottom:4px;">💡 Kỹ năng 5 (Cấp độ Tổng hợp cao nhất — Làm cuối cùng!): Theme = THE MEssage! <span style="font-weight:400;font-style:italic;color:#64748b;font-size:0.84rem;">(Chỉ chốt bài học SAU KHI hiểu trọn kết truyện)</span></div>
        <ul class="indent-list">
          <li><b>Khẩu quyết nhớ tên:</b> <b><u>THE ME</u>ssage</b> = Thông điệp / bài học dành cho chính mình!</li>
          <li><b>Mẹo chọn nhanh:</b> Loại ngay đáp án chỉ kể lại 1 chi tiết nhỏ có tên nhân vật; chọn câu nói lên <b>bài học chung cho mọi người</b> (Ví dụ: <i>"Stories can be used to teach important lessons"</i>).</li>
        </ul>
      </div>

      <div class="spo-paper" style="margin-top:16px;">
        <div class="spo-paper-head">
          <span>📓 BẢN NHÁP VIẾT TAY "BỘ PHIM TRUYỆN" (Beginning – Middle – Ending trong 1 phút!)</span>
          <span class="badge b-teal">Đọc 1 lượt rồi ghi từ khóa cốt truyện!</span>
        </div>
        <div class="spo-row"><span class="spo-lbl">🔵 Title &amp; Guess<br/><span style="font-weight:500;color:#64748b;font-size:0.72rem;">(Đoán trước khi đọc)</span></span><span class="spo-note">Believe It or Not <span class="spo-k">→</span> funny surprise story in class?</span></div>
        <div class="spo-row"><span class="spo-lbl">🟣 Beginning<br/><span style="font-weight:500;color:#64748b;font-size:0.72rem;">(Mở đầu: Ai &amp; Ở đâu?)</span></span><span class="spo-note">Grammar class <span class="spo-k">/</span> Mr. Conroy says: not a teacher <span class="spo-k">+</span> from another planet!</span></div>
        <div class="spo-row"><span class="spo-lbl">🟢 Middle<br/><span style="font-weight:500;color:#64748b;font-size:0.72rem;">(Diễn biến chính)</span></span><span class="spo-note">Nina asks how to spell planet <span class="spo-k">/</span> astronaut story <span class="spo-k">/</span> Marianne says "a big lie"</span></div>
        <div class="spo-row"><span class="spo-lbl">🟠 Ending<br/><span style="font-weight:500;color:#64748b;font-size:0.72rem;">(Kết thúc bất ngờ)</span></span><span class="spo-note">Mr. Conroy explains: Story (entertains + teaches) vs. Lie (tricks people)</span></div>
        <div class="spo-row"><span class="spo-lbl">🔴 Theme (Bài học)<br/><span style="font-weight:500;color:#64748b;font-size:0.72rem;">(Chốt sau khi đọc hết)</span></span><span class="spo-note">Stories can be used to teach important lessons!</span></div>
      </div>

      <div style="font-weight:900;color:#1e1b4b;margin:14px 0 6px;font-size:0.94rem;">🔬 KÍNH SOI X-QUANG TRUYỆN "BELIEVE IT OR NOT" (Bấm từng kỹ năng để soi đúng bằng chứng!):</div>
      <div class="xray-box">
        <div class="xray-pills">
          <button class="xray-pill active" onclick="SQGames.readingXray('all', this)">🌈 Xem Toàn Bộ</button>
          <button class="xray-pill" onclick="SQGames.readingXray('root', this)">🔍 1. Root Word</button>
          <button class="xray-pill" onclick="SQGames.readingXray('pov', this)">👀 2. Narrator (Ngôi kể)</button>
          <button class="xray-pill" onclick="SQGames.readingXray('seq', this)">⏱️ 3. Sequence (Trình tự)</button>
          <button class="xray-pill" onclick="SQGames.readingXray('feel', this)">😊 4. Feelings</button>
          <button class="xray-pill" onclick="SQGames.readingXray('theme', this)">💡 5. Theme</button>
        </div>
        <div class="xray-text">
          <span class="xray-seg ms-3" data-role="seq">"I am actually from another planet," Mr. Conroy said.</span>
          "Come on, tell us!" Marianne <span class="xray-seg ms-4" data-role="feel">pleaded</span>.
          <span class="xray-seg ms-3" data-role="seq">"How do you spell that?"</span> <span class="xray-seg ms-2" data-role="pov">I asked</span>.
          "They sent an <span class="xray-seg ms-1" data-role="root">astronaut</span> to investigate Earth," he added.
          <span class="xray-seg ms-3" data-role="seq">"I think this is a great big lie!" said Marianne.</span>
          "A lie?" he <span class="xray-seg ms-4" data-role="feel">stammered</span>.
          <span class="xray-seg ms-5" data-role="theme">"Stories and lies are different. Stories entertain people and teach important lessons."</span>
          "Thank you, Mr. Conroy," <span class="xray-seg ms-2" data-role="pov">I said</span>, <span class="xray-seg ms-4" data-role="feel">blushing</span>.
        </div>
        <div class="xray-tip">🔬 Bấm vào từng nút kỹ năng phía trên để soi X-Quang đúng bằng chứng trong đoạn trích "Believe It or Not"!</div>
      </div>

      <div style="font-weight:900;color:#1e1b4b;margin:14px 0 6px;font-size:0.94rem;">✨ BẤM LẬT THẺ NÉ BẪY ĐỌC HIỂU: TỪ THÓI QUEN SAI ➜ CHIẾN THUẬT CHUẨN B1!</div>
      <div class="upgrade-grid">
        <div class="upg-card">
          <div>
            <div class="upg-badge" style="color:#1d4ed8;">🔍 1. Bẫy Gặp Từ Lạ</div>
            <div class="upg-before">❌ Sai: Dừng đọc giữa chừng để tra từ điển ngay khi thấy từ "astronaut".</div>
            <div class="upg-after">✅ Chuẩn B1: Đọc tiếp câu bên cạnh + tách gốc từ "astro" (ngôi sao/vũ trụ) → đoán ngay là phi hành gia!</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="SQGames.toggleUpgrade(this)">✨ Xem chiến thuật chuẩn B1!</button>
        </div>
        <div class="upg-card">
          <div>
            <div class="upg-badge" style="color:#b45309;">👀 2. Bẫy Dấu Ngoặc Kép (Narrator)</div>
            <div class="upg-before">❌ Sai: Nhìn thấy chữ "I" nằm BÊN TRONG dấu ngoặc kép "..." rồi vội kết luận First-Person.</div>
            <div class="upg-after">✅ Chuẩn B1: BỎ QUA mọi chữ trong ngoặc kép — chỉ nhìn lời kể bên ngoài ("I asked", "I said, blushing")!</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="SQGames.toggleUpgrade(this)">✨ Xem chiến thuật chuẩn B1!</button>
        </div>
        <div class="upg-card">
          <div>
            <div class="upg-badge" style="color:#15803d;">💡 3. Bẫy Chọn Bài Học (Theme)</div>
            <div class="upg-before">❌ Sai: Chọn đáp án chỉ kể lại 1 sự kiện nhỏ có tên nhân vật (Mr. Conroy, Nina).</div>
            <div class="upg-after">✅ Chuẩn B1: Chọn thông điệp chung cho mọi người: "Stories can be used to teach important lessons"!</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="SQGames.toggleUpgrade(this)">✨ Xem chiến thuật chuẩn B1!</button>
        </div>
      </div>

      <div class="spo-lab-box">
        <div style="font-weight:900;color:#312e81;font-size:0.95rem;">🕵️‍♂️ XƯỞNG THỰC HÀNH THÁM TỬ ĐỌC HIỂU — 3 CÂU ĐỐ PHẢN XẠ NHANH!</div>
        <p style="margin:3px 0 8px;font-size:0.82rem;color:#475569;">Thử vận dụng ngay 3 kỹ năng vừa học trước khi bước vào làm bài đọc Exercise 14!</p>

        <div class="spo-drill-card">
          <div style="font-size:0.86rem;font-weight:800;color:#1e1b4b;margin-bottom:6px;">🔍 Câu 1 (Root Word): Trong từ <b>astronaut</b>, gốc Hy Lạp <code>astro</code> mang nghĩa gì?</div>
          <div style="display:flex;flex-wrap:wrap;gap:7px;">
            <button class="btn btn-outline btn-sm" onclick="SQGames.checkReadDrill(1, true, 'Gốc astro = star / space (ngôi sao / vũ trụ) → astronaut = phi hành gia!')">A. star / space (ngôi sao / vũ trụ)</button>
            <button class="btn btn-outline btn-sm" onclick="SQGames.checkReadDrill(1, false, 'Gợi ý: Nghĩ đến astronomy (thiên văn học) và asteroid (tiểu hành tinh) nhé!')">B. ocean / water (đại dương)</button>
            <button class="btn btn-outline btn-sm" onclick="SQGames.checkReadDrill(1, false, 'Gợi ý: Astro liên quan đến bầu trời đêm và các hành tinh!')">C. school / teacher (trường học)</button>
          </div>
          <div id="readDrillFb1" class="game-fb" style="margin-top:6px;min-height:0;"></div>
        </div>

        <div class="spo-drill-card">
          <div style="font-size:0.86rem;font-weight:800;color:#1e1b4b;margin-bottom:6px;">😊 Câu 2 (Show, Don't Tell): Nhân vật nói <i>"Thank you, Mr. Conroy," I said, <b>blushing</b>.</i> → Cảm xúc của Nina là gì?</div>
          <div style="display:flex;flex-wrap:wrap;gap:7px;">
            <button class="btn btn-outline btn-sm" onclick="SQGames.checkReadDrill(2, false, 'Blushing nghĩa là đỏ bừng mặt — không phải đang giận dữ nhé!')">A. angry (tức giận)</button>
            <button class="btn btn-outline btn-sm" onclick="SQGames.checkReadDrill(2, true, 'Blushing (đỏ mặt) là dấu hiệu cơ thể cho thấy Nina đang embarrassed (ngượng ngùng / xấu hổ)!')">B. embarrassed (ngượng ngùng)</button>
            <button class="btn btn-outline btn-sm" onclick="SQGames.checkReadDrill(2, false, 'Hãy nhớ blushing là má ửng đỏ khi hơi ngại ngùng nhé!')">C. bored (chán nản)</button>
          </div>
          <div id="readDrillFb2" class="game-fb" style="margin-top:6px;min-height:0;"></div>
        </div>

        <div class="spo-drill-card">
          <div style="font-size:0.86rem;font-weight:800;color:#1e1b4b;margin-bottom:6px;">👀 Câu 3 (Mẹo 3 Giây Narrator): Đọc câu sau: <i>"I am from Mars," he said. <b>She</b> smiled and took notes.</i> → Câu này kể theo ngôi thứ mấy?</div>
          <div style="display:flex;flex-wrap:wrap;gap:7px;">
            <button class="btn btn-outline btn-sm" onclick="SQGames.checkReadDrill(3, false, 'Cẩn thận bẫy! Chữ I nằm BÊN TRONG dấu ngoặc kép (lời thoại) → phải bỏ qua và nhìn chữ he / She bên ngoài!')">A. First-Person (ngôi thứ nhất)</button>
            <button class="btn btn-outline btn-sm" onclick="SQGames.checkReadDrill(3, true, 'Chính xác 100%! Bỏ qua ngoặc kép, phần lời kể bên ngoài dùng he / She → Third-Person (ngôi thứ ba)!')">B. Third-Person (ngôi thứ ba)</button>
          </div>
          <div id="readDrillFb3" class="game-fb" style="margin-top:6px;min-height:0;"></div>
        </div>

        <div class="spo-paper" style="margin-top:16px;margin-bottom:8px;">
          <div class="spo-paper-head">
            <span>📝 TỜ NHÁP TÓM TẮT TRUYỆN CỦA RIÊNG CON (Tập ghi nhanh bộ phim Beginning – Middle – Ending!)</span>
          </div>
          <div class="spo-mini-grid">
            <div class="spo-mini-row"><span class="spo-lbl">🟣 Beginning:</span><input type="text" class="spo-hand-inp" placeholder="Mở đầu: Ai đang ở đâu và chuyện gì mở màn?" /></div>
            <div class="spo-mini-row"><span class="spo-lbl">🟢 Middle:</span><input type="text" class="spo-hand-inp" placeholder="Giữa truyện: Chuyện bất ngờ gì xảy ra? Ai hỏi gì?" /></div>
            <div class="spo-mini-row"><span class="spo-lbl">🟠 Ending:</span><input type="text" class="spo-hand-inp" placeholder="Cuối truyện: Mọi chuyện kết thúc thế nào?" /></div>
            <div class="spo-mini-row"><span class="spo-lbl">🔴 Theme:</span><input type="text" class="spo-hand-inp" placeholder="Bài học rút ra cho mọi người là gì?" /></div>
          </div>
          <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;">
            <button class="btn btn-primary btn-sm" onclick="SQEngine.goTab('tab-worksheet');SQEngine.focusSection('sec-reading');">📝 Vào Làm Ngay Bài Đọc Exercise 14 ➡</button>
          </div>
        </div>
      </div>
    </div>

    <div class="card k-section gram-card gc-pink" id="k-writing" data-group="IV. INFORMATIVE WRITING" data-nav="4.1 Informative Paragraph (W.4.2)">
      <div class="card-title"><span>✍️ 4.1 Informative Paragraph Mastery (Bản Nháp Dàn Ý &amp; Tư Duy Viết Chuẩn Lớp 4)</span><span class="badge b-rose">Writing Exercise 15</span></div>
      <p style="margin:-6px 0 12px;font-size:0.86rem;font-style:italic;color:#64748b;">(Phương pháp chuẩn quốc tế The Writing Revolution + Tư duy Logic Debate cho học sinh 9 tuổi A2 → B1: Lập bản nháp từ khóa trong 3 phút rồi biến thành đoạn văn hoàn chỉnh!)</p>

      <div style="font-weight:900;color:#1e1b4b;margin:4px 0 6px;font-size:0.9rem;">⚡ BỘ 6 KÝ HIỆU &amp; TỪ NỐI TRÊN BẢN NHÁP (Viết rõ ràng, KHÔNG viết tắt khó hiểu — Bấm vào từng thẻ để ghi nhớ!):</div>
      <div class="spo-sym-grid">
        <div class="spo-sym-card" onclick="window.SQGames && SQGames.sfxOk()"><span class="spo-sym-big">/</span><div class="spo-sym-en">New idea</div><div class="spo-sym-vi">(ngăn cách ý mới)</div></div>
        <div class="spo-sym-card" onclick="window.SQGames && SQGames.sfxOk()"><span class="spo-sym-big">+</span><div class="spo-sym-en">and</div><div class="spo-sym-vi">(và / thêm ý)</div></div>
        <div class="spo-sym-card" onclick="window.SQGames && SQGames.sfxOk()"><span class="spo-sym-big">=</span><div class="spo-sym-en">symbolizes</div><div class="spo-sym-vi">(nghĩa là / tượng trưng)</div></div>
        <div class="spo-sym-card" onclick="window.SQGames && SQGames.sfxOk()"><span class="spo-sym-big">→</span><div class="spo-sym-en">leads to / to</div><div class="spo-sym-vi">(dẫn tới / để làm gì)</div></div>
        <div class="spo-sym-card" onclick="window.SQGames && SQGames.sfxOk()"><span class="spo-sym-big">because</span><div class="spo-sym-en">reason</div><div class="spo-sym-vi">(bởi vì — nêu lý do)</div></div>
        <div class="spo-sym-card" onclick="window.SQGames && SQGames.sfxOk()"><span class="spo-sym-big">with</span><div class="spo-sym-en">together</div><div class="spo-sym-vi">(cùng với ai / cái gì)</div></div>
      </div>

      <div class="spo-paper">
        <div class="spo-paper-head">
          <span>📓 HÌNH THÙ 1 TỜ GIẤY NHÁP DÀN Ý CHUẨN (Chỉ mất 3 phút viết tay trên giấy!)</span>
          <span class="badge b-rose">Quy tắc vàng: 3 dòng giữa CHỈ ghi từ khóa, không viết câu dài!</span>
        </div>
        <div class="spo-row"><span class="spo-lbl">🔵 Topic Sentence<br/><span style="font-weight:500;color:#64748b;font-size:0.72rem;">(Viết 1 câu đầy đủ)</span></span><span class="spo-note">The Mid-Autumn Festival (Tet Trung Thu) is held on the 15th day of the 8th lunar month, when the moon is at its brightest.</span></div>
        <div class="spo-row"><span class="spo-lbl">🟣 1. History &amp; Facts<br/><span style="font-weight:500;color:#64748b;font-size:0.72rem;">(Lịch sử có thật)</span></span><span class="spo-note">centuries ago <span class="spo-k">/</span> autumn harvest <span class="spo-k">→</span> thank nature <span class="spo-k">+</span> spend time <span class="spo-k">with</span> children</span></div>
        <div class="spo-row"><span class="spo-lbl">🟢 2. Traditions<br/><span style="font-weight:500;color:#64748b;font-size:0.72rem;">(Phong tục chính)</span></span><span class="spo-note">star lanterns <span class="spo-k">+</span> lion dances <span class="spo-k">/</span> round mooncakes <span class="spo-k">=</span> family unity</span></div>
        <div class="spo-row"><span class="spo-lbl">🟠 3. My Family<br/><span style="font-weight:500;color:#64748b;font-size:0.72rem;">(Cách nhà con đón)</span></span><span class="spo-note">walk <span class="spo-k">with</span> friends <span class="spo-k">+</span> glowing lantern <span class="spo-k">/</span> share mooncakes <span class="spo-k">with</span> family</span></div>
        <div class="spo-row"><span class="spo-lbl">🔴 Concluding Idea<br/><span style="font-weight:500;color:#64748b;font-size:0.72rem;">(Từ khóa chốt ý nghĩa)</span></span><span class="spo-note">keep folk traditions alive <span class="spo-k">+</span> childhood joy <span class="spo-k">+</span> family closeness</span></div>
      </div>

      <div style="font-weight:900;color:#1e1b4b;margin:10px 0 6px;font-size:0.9rem;">🪄 3 PHÉP BIẾN HÌNH: TỪ TỜ GIẤY NHÁP ➜ CÂU TIẾNG ANH HOÀN CHỈNH:</div>
      <div class="wi-engine" style="margin-bottom:12px;">
        <div class="wi-step st-idea">
          <div class="wi-step-lbl">1️⃣ KERNEL EXPANSION (Mở Rộng Câu Lõi)</div>
          Lấy khung <b>Ai + Làm gì</b> (<i>Farmers thanked nature</i>) rồi đắp thêm <b>Khi nào / Vì sao</b>:<br/>
          ➜ <i>"<b>Centuries ago</b>, farmers thanked nature <b>for good crops</b>."</i>
        </div>
        <div class="wi-arrow">➜</div>
        <div class="wi-step st-word">
          <div class="wi-step-lbl">2️⃣ TAM GIÁC DEBATE: BECAUSE • BUT • SO</div>
          Đừng lặp mãi từ <i>and... and...</i>! Dùng 3 cầu logic:<br/>
          • <code>because</code> (Lý do) • <code>but</code> (Tương phản) • <code>so</code> (Kết quả)!
        </div>
        <div class="wi-arrow">➜</div>
        <div class="wi-step st-sent">
          <div class="wi-step-lbl">3️⃣ ORAL REHEARSAL (Nói Thành Tiếng Trước)</div>
          Nhìn dòng nháp viết tay, <b>đọc thành tiếng 1 câu trọn vẹn</b> trước khi viết xuống bài — nếu nói trôi chảy thì viết sẽ không bị dính câu Run-On!
        </div>
      </div>

      <div class="chant-box">
        <div class="chant-head">🎵 QUY TRÌNH 4 BƯỚC NHẸ ĐẦU CHO HỌC SINH 9 TUỔI (Single-Paragraph Outline)</div>
        <div class="chant-rule">
          <b>📌 Quy tắc rõ ràng:</b>
          <ul class="indent-list">
            <li><b>Bước 1 — Hiểu đề (1 phút):</b> Gạch chân đủ yêu cầu bắt buộc (<i>History • What happens • How I celebrate</i>) rồi chọn chủ đề con biết rõ.</li>
            <li><b>Bước 2 — Lập bản nháp (3 phút):</b> Viết đủ <b>1 câu Topic Sentence</b>, còn 3 dòng giữa <b>chỉ ghi từ khóa sự thật + ký hiệu</b> (không viết câu dài!).</li>
            <li><b>Bước 3 — Biến nháp thành câu (8 phút):</b> Nói thành tiếng từng dòng rồi ghép câu bằng <b>Kernel Expansion</b> + <code>because / but / so</code> + từ nối <code>For example, Another tradition, In addition</code>.</li>
            <li><b>Bước 4 — Đọc to và nâng cấp (3 phút):</b> Soát viết hoa tên ngày lễ, sửa lỗi dính câu Run-On, kiểm tra câu kết bài có gắn ngược về câu chủ đề chưa.</li>
          </ul>
        </div>
        <div class="chant-rhyme">
          🎶 "Bản nháp viết tay chỉ ghi từ khóa — Dùng <code>/ + = → because with</code> nhanh như chớp!"<br/>
          🎶 "Nói to câu lõi rồi đắp <b>Because – But – So</b> — Đọc lại 1 lượt chốt điểm 10 ngay!"
        </div>
      </div>

      <div style="font-weight:900;color:#1e1b4b;margin:14px 0 8px;font-size:0.94rem;">🔬 HAI BẢNG BIẾN HÌNH TRỰC QUAN: TỪ BẢN NHÁP VIẾT TAY ➜ CÂU HOÀN CHỈNH</div>

      <div class="il-card il-blue">
        <div style="font-weight:900;color:#1d4ed8;margin-bottom:4px;">🏮 VÍ DỤ 1 (Văn Hóa — Đề Thi Exercise 15): Mid-Autumn Festival <span style="font-weight:400;font-style:italic;color:#64748b;font-size:0.84rem;">(Tết Trung Thu)</span></div>
        <table class="spo-xform-table">
          <thead><tr><th>📓 Bản Nháp Viết Tay (Từ khóa &amp; Ký hiệu)</th><th>✨ Câu Hoàn Chỉnh B1 (Sau khi mở rộng)</th></tr></thead>
          <tbody>
            <tr>
              <td><div class="spo-lbl">🔵 Topic Sentence (Viết đủ):</div><div class="spo-note">Mid-Autumn Festival / Tet Trung Thu / 15th of 8th lunar month / brightest moon</div></td>
              <td>The Mid-Autumn Festival, known in Vietnam as Tet Trung Thu, is held on the 15th day of the eighth lunar month, <b>when</b> the moon is at its brightest.<br/><span class="spo-move-tag">✨ Relative Adverb "when" (Exercise 11B)</span></td>
            </tr>
            <tr>
              <td><div class="spo-lbl">🟣 1. History &amp; Facts:</div><div class="spo-note">centuries ago <span class="spo-k">/</span> harvest <span class="spo-k">→</span> thank nature <span class="spo-k">+</span> spend time <span class="spo-k">with</span> children</div></td>
              <td>It originated centuries ago as an autumn harvest celebration, <b>when</b> farmers thanked nature for good crops and spent time with their children.<br/><span class="spo-move-tag">✨ Kernel Expansion (+ Khi nào + Vì sao)</span></td>
            </tr>
            <tr>
              <td><div class="spo-lbl">🟢 2. Traditions:</div><div class="spo-note">star lanterns <span class="spo-k">+</span> lion dances <span class="spo-k">/</span> round mooncakes <span class="spo-k">=</span> family unity</div></td>
              <td><b>During this celebration,</b> children carry star-shaped lanterns and watch lion dances. <b>Another tradition is</b> sharing round mooncakes, <b>whose</b> shape represents family unity.<br/><span class="spo-move-tag">✨ Ký hiệu "=" ➜ "represents" + Từ nối mượt</span></td>
            </tr>
            <tr>
              <td><div class="spo-lbl">🟠 3. My Family:</div><div class="spo-note">walk <span class="spo-k">with</span> friends <span class="spo-k">+</span> glowing lantern <span class="spo-k">/</span> share mooncakes <span class="spo-k">with</span> family</div></td>
              <td>On this night, I walk with my friends carrying a glowing lantern, <b>and</b> later my family shares mooncakes under the full moon.<br/><span class="spo-move-tag">✨ Compound Sentence ", and" (Exercise 10)</span></td>
            </tr>
            <tr>
              <td><div class="spo-lbl">🔴 Concluding Sentence:</div><div class="spo-note">folk traditions alive <span class="spo-k">+</span> childhood joy <span class="spo-k">+</span> family closeness</div></td>
              <td><b>Altogether,</b> the Mid-Autumn Festival keeps Vietnamese folk traditions alive while celebrating childhood joy and family closeness.<br/><span class="spo-move-tag">✨ Gắn ngược về câu chủ đề (Không dùng "In conclusion")</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="il-card il-green">
        <div style="font-weight:900;color:#15803d;margin-bottom:4px;">🦎 VÍ DỤ 2 (Khoa Học — Sách Wonders Unit 2): How Chameleons Use Camouflage <span style="font-weight:400;font-style:italic;color:#64748b;font-size:0.84rem;">(Cách Tắc Kè Hoa Ngụy Trang)</span></div>
        <table class="spo-xform-table">
          <thead><tr><th>📓 Bản Nháp Viết Tay (Từ khóa &amp; Ký hiệu)</th><th>✨ Câu Hoàn Chỉnh B1 (Sau khi mở rộng)</th></tr></thead>
          <tbody>
            <tr>
              <td><div class="spo-lbl">🔵 Topic Sentence (Viết đủ):</div><div class="spo-note">Chameleons <span class="spo-k">=</span> extraordinary reptiles <span class="spo-k">/</span> camouflage <span class="spo-k">→</span> survive</div></td>
              <td>Chameleons are <b>extraordinary</b> reptiles that use <b>camouflage</b> to <b>survive</b> in the wild.<br/><span class="spo-move-tag">✨ 3 từ Wonders Unit 2 + Relative Pronoun "that"</span></td>
            </tr>
            <tr>
              <td><div class="spo-lbl">🟣 1. Science Fact:</div><div class="spo-note">special color cells under skin <span class="spo-k">→</span> shift green to brown <span class="spo-k">/</span> few seconds</div></td>
              <td>Special color cells beneath their skin allow them to shift shades from bright green to bark brown in just a few seconds.<br/><span class="spo-move-tag">✨ 100% Sự thật khoa học (Không chen cảm nghĩ)</span></td>
            </tr>
            <tr>
              <td><div class="spo-lbl">🟢 2. Detailed Examples:</div><div class="spo-note">predator nearby <span class="spo-k">→</span> camouflaged in leaves <span class="spo-k">→</span> safe <span class="spo-k">/</span> darker shade <span class="spo-k">→</span> warm up</div></td>
              <td><b>For example, when</b> a hungry <b>predator</b> flies nearby, a chameleon stays <b>camouflaged</b> among the leaves, <b>so</b> it stays safe from becoming <b>prey</b>. <b>In addition,</b> turning darker helps it absorb morning warmth.<br/><span class="spo-move-tag">✨ Logic Debate "when... , so..." + "In addition"</span></td>
            </tr>
            <tr>
              <td><div class="spo-lbl">🔴 Concluding Sentence:</div><div class="spo-note"><span class="spo-k">because</span> clever adaptation <span class="spo-k">→</span> camouflage protects daily</div></td>
              <td><b>Because of</b> this remarkable adaptation, camouflage plays a vital role in protecting chameleons every day.<br/><span class="spo-move-tag">✨ Mở rộng "because" ➜ "Because of..." chốt ý nghĩa</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style="font-weight:900;color:#1e1b4b;margin:14px 0 6px;font-size:0.94rem;">🔬 KÍNH SOI X-QUANG ĐOẠN VĂN (Bấm từng nút màu để soi vai trò của từng câu!):</div>
      <div class="xray-box">
        <div class="xray-pills">
          <button class="xray-pill active" onclick="SQGames.xrayFilter('all', this)">🌈 Xem Toàn Bộ</button>
          <button class="xray-pill" onclick="SQGames.xrayFilter('t', this)">🔵 Topic Sentence</button>
          <button class="xray-pill" onclick="SQGames.xrayFilter('i', this)">🟣 History Fact</button>
          <button class="xray-pill" onclick="SQGames.xrayFilter('d', this)">🟢 Traditions &amp; Links</button>
          <button class="xray-pill" onclick="SQGames.xrayFilter('m', this)">🟠 My Family</button>
          <button class="xray-pill" onclick="SQGames.xrayFilter('e', this)">🔴 Concluding</button>
        </div>
        <div class="xray-text">
          <span class="xray-seg ms-1" data-role="t">Tet, or Vietnamese Lunar New Year, is the most important traditional holiday in Vietnam, celebrated each year in late January or February.</span>
          <span class="xray-seg ms-2" data-role="i">This holiday began thousands of years ago as a way for wet-rice farmers to welcome the spring planting season and honor their ancestors.</span>
          <span class="xray-seg ms-3" data-role="d">Before Tet arrives, families clean their homes to sweep away bad luck and decorate with bright peach or apricot blossoms. For example, people prepare square banh chung, a sticky rice cake that symbolizes the Earth and shows gratitude to ancestors.</span>
          <span class="xray-seg ms-4" data-role="m">In my family, we gather for a warm reunion dinner on New Year's Eve, and the next morning we visit my grandparents to wish them good health and receive lucky money in red envelopes.</span>
          <span class="xray-seg ms-5" data-role="e">Through these rich customs, Tet brings families closer together and marks a hopeful fresh start for the new year.</span>
        </div>
        <div class="xray-tip">🔬 Bấm vào từng nút màu phía trên để soi X-Quang vai trò của từng câu trong đoạn văn!</div>
      </div>

      <div style="font-weight:900;color:#1e1b4b;margin:14px 0 6px;font-size:0.94rem;">✨ BẤM LẬT THẺ NÂNG CẤP CÂU: TỪ CÂU A2 ĐƠN GIẢN ➜ CÂU B1 GHI ĐIỂM!</div>
      <div class="upgrade-grid">
        <div class="upg-card">
          <div>
            <div class="upg-badge" style="color:#1d4ed8;">🔵 1. Nâng Cấp Câu Mở Bài</div>
            <div class="upg-before">❌ A2: "Tet is a good holiday in Vietnam."</div>
            <div class="upg-after">✅ B1: "Tet, or Vietnamese Lunar New Year, is the most important traditional holiday in Vietnam, celebrated each year in late January or February."</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="SQGames.toggleUpgrade(this)">✨ Nâng cấp câu A2 ➜ B1!</button>
        </div>
        <div class="upg-card">
          <div>
            <div class="upg-badge" style="color:#15803d;">🟢 2. Nâng Cấp Câu Logic (Debate)</div>
            <div class="upg-before">❌ A2: "A predator comes and the chameleon hides and it is safe."</div>
            <div class="upg-after">✅ B1: "When a hungry predator flies nearby, a chameleon stays camouflaged among the leaves, so it remains safe from becoming prey."</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="SQGames.toggleUpgrade(this)">✨ Nâng cấp câu A2 ➜ B1!</button>
        </div>
        <div class="upg-card">
          <div>
            <div class="upg-badge" style="color:#be123c;">🔴 3. Nâng Cấp Câu Kết Bài</div>
            <div class="upg-before">❌ A2: "In conclusion, I like Tet very much."</div>
            <div class="upg-after">✅ B1: "Through these rich customs, Tet brings families closer together and marks a hopeful fresh start for the new year."</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="SQGames.toggleUpgrade(this)">✨ Nâng cấp câu A2 ➜ B1!</button>
        </div>
      </div>

      <div class="spo-lab-box">
        <div style="font-weight:900;color:#312e81;font-size:0.95rem;">🎮 XƯỞNG THỰC HÀNH VUI — TỰ BIẾN BẢN NHÁP THÀNH CÂU HOÀN CHỈNH!</div>
        <p style="margin:3px 0 8px;font-size:0.82rem;color:#475569;">Thử biến 3 dòng nháp viết tay dưới đây thành câu tiếng Anh hoàn chỉnh (nhớ viết hoa chữ đầu câu, đặt dấu chấm cuối câu và dùng từ nối gợi ý)!</p>

        <div class="spo-drill-card">
          <div style="font-size:0.86rem;font-weight:800;color:#1e1b4b;margin-bottom:6px;">⚡ Câu 1 (Dùng từ nối <code>to</code>): <span class="spo-note">Before Tet <span class="spo-k">/</span> families clean homes <span class="spo-k">→</span> sweep away bad luck</span></div>
          <div class="game-inp-row">
            <input type="text" id="spoDrillInp1" class="inp-text" style="max-width:100%;flex:1;" placeholder="Ví dụ: Before Tet, families clean their homes to..." autocomplete="off" />
            <button class="btn btn-primary btn-sm" onclick="SQGames.checkSpoDrill(1, 'to', 'Before Tet, families clean their homes to sweep away bad luck.')">✨ Kiểm tra</button>
          </div>
          <div id="spoDrillFb1" class="game-fb" style="margin-top:6px;min-height:0;"></div>
        </div>

        <div class="spo-drill-card">
          <div style="font-size:0.86rem;font-weight:800;color:#1e1b4b;margin-bottom:6px;">⚡ Câu 2 (Dùng từ nối <code>so</code> — chỉ kết quả): <span class="spo-note">Chameleon blends into leaves <span class="spo-k">→</span> predators cannot spot it</span></div>
          <div class="game-inp-row">
            <input type="text" id="spoDrillInp2" class="inp-text" style="max-width:100%;flex:1;" placeholder="Ví dụ: A chameleon blends into the leaves, so..." autocomplete="off" />
            <button class="btn btn-primary btn-sm" onclick="SQGames.checkSpoDrill(2, 'so', 'A chameleon blends into the leaves, so hungry predators cannot spot it.')">✨ Kiểm tra</button>
          </div>
          <div id="spoDrillFb2" class="game-fb" style="margin-top:6px;min-height:0;"></div>
        </div>

        <div class="spo-drill-card">
          <div style="font-size:0.86rem;font-weight:800;color:#1e1b4b;margin-bottom:6px;">⚡ Câu 3 (Dùng từ nối <code>because</code> — chỉ lý do): <span class="spo-note">Teachers' Day is important <span class="spo-k">because</span> teachers inspire students</span></div>
          <div class="game-inp-row">
            <input type="text" id="spoDrillInp3" class="inp-text" style="max-width:100%;flex:1;" placeholder="Ví dụ: Vietnamese Teachers' Day is important because..." autocomplete="off" />
            <button class="btn btn-primary btn-sm" onclick="SQGames.checkSpoDrill(3, 'because', 'Vietnamese Teachers\' Day is important because teachers inspire students every day.')">✨ Kiểm tra</button>
          </div>
          <div id="spoDrillFb3" class="game-fb" style="margin-top:6px;min-height:0;"></div>
        </div>

        <div class="spo-paper" style="margin-top:16px;margin-bottom:8px;">
          <div class="spo-paper-head">
            <span>📝 TỜ NHÁP VIẾT TAY CỦA RIÊNG CON (Tập lập dàn ý 3 phút rồi chuyển sang Exercise 15!)</span>
          </div>
          <div class="spo-stamp-bar">
            <span style="font-size:0.78rem;font-weight:800;color:#475569;">Bấm đóng dấu ký hiệu vào dòng nháp:</span>
            <button class="spo-stamp-btn" onclick="SQGames.stampSpoSym('/')">/</button>
            <button class="spo-stamp-btn" onclick="SQGames.stampSpoSym('+')">+</button>
            <button class="spo-stamp-btn" onclick="SQGames.stampSpoSym('=')">=</button>
            <button class="spo-stamp-btn" onclick="SQGames.stampSpoSym('→')">→</button>
            <button class="spo-stamp-btn" onclick="SQGames.stampSpoSym('because')">because</button>
            <button class="spo-stamp-btn" onclick="SQGames.stampSpoSym('with')">with</button>
          </div>
          <div class="spo-mini-grid">
            <div class="spo-mini-row"><span class="spo-lbl">🔵 Topic Sentence:</span><input type="text" id="spoMyTS" class="spo-hand-inp" onfocus="SQGames.setActiveSpoInp('spoMyTS')" placeholder="Viết 1 câu chủ đề đầy đủ (Ví dụ: Tet is the biggest traditional holiday in Vietnam.)" /></div>
            <div class="spo-mini-row"><span class="spo-lbl">🟣 1. History &amp; Facts:</span><input type="text" id="spoMy1" class="spo-hand-inp" onfocus="SQGames.setActiveSpoInp('spoMy1')" placeholder="Chỉ ghi từ khóa: thousands of years / welcome spring + honor ancestors" /></div>
            <div class="spo-mini-row"><span class="spo-lbl">🟢 2. Traditions:</span><input type="text" id="spoMy2" class="spo-hand-inp" onfocus="SQGames.setActiveSpoInp('spoMy2')" placeholder="Chỉ ghi từ khóa: clean homes / peach blossoms / banh chung = Earth" /></div>
            <div class="spo-mini-row"><span class="spo-lbl">🟠 3. My Family:</span><input type="text" id="spoMy3" class="spo-hand-inp" onfocus="SQGames.setActiveSpoInp('spoMy3')" placeholder="Chỉ ghi từ khóa: reunion dinner with family / lucky money in red envelopes" /></div>
            <div class="spo-mini-row"><span class="spo-lbl">🔴 Concluding Idea:</span><input type="text" id="spoMyCS" class="spo-hand-inp" onfocus="SQGames.setActiveSpoInp('spoMyCS')" placeholder="Từ khóa chốt ý nghĩa: brings families closer + fresh start for the new year" /></div>
          </div>
          <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;">
            <button class="btn btn-purple btn-sm" onclick="SQGames.sendSpoToWriting()">🚀 Đem Bản Nháp Này Sang Viết Exercise 15 ➡</button>
            <button class="btn btn-outline btn-sm" onclick="SQEngine.goTab('tab-worksheet');SQEngine.focusSection('sec-writing');">✍️ Mở Khu Viết Exercise 15 (8 Ngày Lễ + Giọng AI)</button>
          </div>
        </div>
      </div>
    </div>
  `,

  studyPlan: [
    {
      step: 'Ngày 1',
      goal: 'Phonics & Gốc từ',
      time: '20 phút',
      task: '<b>5p:</b> Đọc khẩu quyết 3 thẻ Phonics (<i>Long/Short Vowels, Mindmaps, Soft c/g</i>).<br/><b>15p (No-Peeking):</b> Tự làm full <b>Ex 1–4</b>, bấm Chấm từng bài và dùng nút <b>🔄 Làm lại</b> sửa ngay câu sai.',
      actionTab: 'tab-worksheet',
      actionSec: 'phonics',
      btnLabel: 'Làm Phonics →'
    },
    {
      step: 'Ngày 2',
      goal: 'Vocab U1 + U2 (23 từ)',
      time: '20 phút',
      task: '<b>10p:</b> Mở <b>Kho Từ Vựng</b> xem hình ảnh, câu sách <i>Wonders</i> &amp; nghe loa <b>Unit 1 (8 từ) + Unit 2 (15 từ)</b>.<br/><b>10p (Active Recall):</b> Lật <b>Flashcards</b> lọc Unit 1–2 (tự đoán nghĩa trước khi lật) + chơi <b>Mini-Game Ghép Từ</b>.',
      actionTab: 'tab-vocab',
      actionK: 'k-vocab-u1',
      btnLabel: 'Học Vocab U1–2 →'
    },
    {
      step: 'Ngày 3',
      goal: 'Spaced Review + U3',
      time: '25 phút',
      task: '<b>5p (Ôn ngắt quãng):</b> Lật nhanh 5–8 từ khó của Unit 1–2 từ hôm qua.<br/><b>10p:</b> Học <b>Unit 3 (25 từ)</b> trong Kho Từ Vựng (chia 2 nhịp ngắn).<br/><b>10p:</b> Làm full <b>Ex 5 &amp; Ex 6</b> (Vocabulary) để gắn từ vào ngữ cảnh.',
      actionTab: 'tab-vocab',
      actionK: 'k-vocab-u3',
      btnLabel: 'Học Vocab U3 →'
    },
    {
      step: 'Ngày 4',
      goal: 'Vocab + Grammar 9–11',
      time: '25 phút',
      task: '<b>7p (Ôn đan xen):</b> Làm full <b>Ex 7 &amp; Ex 8</b> (Vocabulary Review).<br/><b>18p:</b> Đọc thẻ <b>#4 Subjects &amp; Predicates</b> + <b>#5 Simple/Compound/Complex</b> (5p) → tự làm full <b>Ex 9, Ex 10, Ex 11</b> và chấm điểm.',
      actionTab: 'tab-worksheet',
      actionSec: 'grammar',
      btnLabel: 'Làm Grammar →'
    },
    {
      step: 'Ngày 5',
      goal: 'Run-On + Reading Ex 14',
      time: '25 phút',
      task: '<b>10p:</b> Đọc nhanh thẻ <b>#6 Fixing Run-On</b> → làm full <b>Ex 12 &amp; Ex 13</b>.<br/><b>15p:</b> Xem 10 từ vựng bài đọc → đọc hết truyện <i>"Believe It or Not"</i> 1 lượt (dựng phim B–M–E) → làm full <b>Ex 14</b> &amp; chỉ tay dẫn chứng.',
      actionTab: 'tab-worksheet',
      actionSec: 'reading',
      btnLabel: 'Làm Reading →'
    },
    {
      step: 'Ngày 6',
      goal: 'Writing W.4.2 (Ex 15)',
      time: '25 phút',
      task: '<b>8p:</b> Chọn <b>1 ngày lễ con thực sự đón</b>, xem hình minh họa + nghe bài mẫu giọng AI (1.05x) + ghi nhớ 3 cấu trúc hay.<br/><b>17p:</b> Tự viết đoạn văn <b>Informative (90–120 từ)</b> theo 5 bước và tự chấm bằng <b>Rubric W.4.2</b>.',
      actionTab: 'tab-worksheet',
      actionSec: 'writing',
      btnLabel: 'Luyện Viết →'
    },
    {
      step: 'Ngày 7',
      goal: 'Sửa lỗi &amp; Chạy đà thi',
      time: '20 phút',
      task: '<b>10p (Error-Driven Review):</b> Mở <b>Tab Báo Cáo &amp; Sổ Lỗi</b>, bấm <i>Quay lại làm lại</i> toàn bộ các câu từng sai (tập trung 80% vào điểm yếu).<br/><b>10p (Warm-up):</b> Làm <b>10 câu Bonus</b> + xem nhanh <b>#7 Grammar Cheat Sheet</b> → ngủ sớm củng cố trí nhớ!',
      actionTab: 'tab-report',
      btnLabel: 'Mở Sổ Lỗi →'
    }
  ],

  audioTasks: {
    listening: [],
    keywords: [
      'eight', 'claim', 'obey', 'break', 'chief', 'honey', 'speech', 'breathe',
      'sigh', 'slice', 'shy', 'height', 'goal', 'day', 'woe', 'stove',
      'circus', 'police', 'spice', 'cement', 'ounce', 'orange', 'bridge', 'germs', 'village', 'giraffe'
    ],
    samples: [
      {
        id: 'writing_w1',
        text: "Tet, or Vietnamese Lunar New Year, is the most important traditional holiday in Vietnam, celebrated each year in late January or February. This holiday began thousands of years ago as a way for wet-rice farmers to welcome the spring planting season and honor their ancestors. Before Tet arrives, families clean their homes to sweep away bad luck and decorate with bright peach or apricot blossoms. For example, people prepare square banh chung, a sticky rice cake that symbolizes the Earth and shows gratitude to ancestors. In my family, we gather for a warm reunion dinner on New Year's Eve, and the next morning we visit my grandparents to wish them good health and receive lucky money in red envelopes. Through these rich customs, Tet brings families closer together and marks a hopeful fresh start for the new year."
      }
    ]
  }
};
