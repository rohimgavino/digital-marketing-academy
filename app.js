const modules = [
  {w:1,f:"Fondasi",t:"Marketing & Business Fundamentals",d:"Memahami bisnis, nilai, pasar, dan peran marketing sebagai mesin pertumbuhan.",topics:["Value proposition dan positioning","STP serta 4P/7P","Tujuan bisnis dan north-star metric"],project:"Audit singkat satu bisnis nyata.",hours:7},
  {w:2,f:"Fondasi",t:"Customer, Funnel & Economics",d:"Mengenali pelanggan, perjalanan pembelian, dan angka yang menentukan profit.",topics:["Buyer persona berbasis bukti","Customer journey dan funnel","CAC, LTV, margin, payback period"],project:"Persona dan peta customer journey.",hours:8},
  {w:3,f:"Strategi",t:"Market Research",d:"Mengubah asumsi menjadi insight melalui riset pasar yang praktis.",topics:["Desk research dan social listening","Wawancara serta survei","Market sizing dan tren"],project:"Laporan riset pasar ringkas.",hours:8},
  {w:4,f:"Strategi",t:"Competitive Strategy",d:"Membaca kompetitor, whitespace, serta menyusun rencana pemasaran 90 hari.",topics:["Competitor teardown","SWOT dan positioning map","SMART objective, KPI, channel mix"],project:"90-day marketing plan.",hours:9},
  {w:5,f:"Brand",t:"Brand Strategy",d:"Membangun identitas merek yang konsisten, relevan, dan mudah diingat.",topics:["Purpose, promise, personality","Brand voice dan messaging pillars","Visual consistency"],project:"Mini brand guideline.",hours:7},
  {w:6,f:"Brand",t:"Copywriting Foundations",d:"Menulis pesan yang menarik perhatian dan menggerakkan tindakan.",topics:["Hook, headline, body, CTA","PAS, AIDA, FAB","Voice of customer"],project:"Swipe file dan 10 headline.",hours:8},
  {w:7,f:"Brand",t:"Conversion Copy",d:"Menerapkan copywriting pada landing page, iklan, email, dan WhatsApp.",topics:["Message-market fit","Objection handling","Proof, urgency, risk reversal"],project:"Copy landing page lengkap.",hours:9},
  {w:8,f:"Content",t:"Content Strategy",d:"Merancang sistem konten yang terhubung dengan tujuan bisnis.",topics:["Content pillar dan intent","TOFU, MOFU, BOFU","Editorial calendar"],project:"Kalender konten 30 hari.",hours:8},
  {w:9,f:"Content",t:"Creative Production",d:"Memproduksi visual, carousel, dan video pendek dengan workflow efisien.",topics:["Creative brief","Short-form video structure","Repurposing dan batching"],project:"5 visual dan 3 video pendek.",hours:10},
  {w:10,f:"Content",t:"Storytelling & Distribution",d:"Membuat cerita yang menempel dan distribusi yang memperpanjang umur konten.",topics:["Narrative tension","Founder/customer story","Organic distribution loop"],project:"Serial konten 5 bagian.",hours:8},
  {w:11,f:"Social",t:"Social Media Systems",d:"Memilih platform, mengelola komunitas, dan mengukur dampak sebenarnya.",topics:["Platform-audience fit","Community management","Engagement dan retention metrics"],project:"Operasikan akun selama 7 hari.",hours:8},
  {w:12,f:"Social",t:"Creator & Influencer Marketing",d:"Membangun kolaborasi kreator yang terukur dan autentik.",topics:["Creator sourcing","Brief dan compensation model","UGC rights serta measurement"],project:"Campaign brief kreator.",hours:7},
  {w:13,f:"Web & SEO",t:"Landing Page & CRO",d:"Membangun pengalaman web yang fokus pada satu aksi penting.",topics:["Information hierarchy","Mobile-first UX","CRO dan A/B testing"],project:"Satu landing page aktif.",hours:10},
  {w:14,f:"Web & SEO",t:"SEO Research & On-Page",d:"Menemukan permintaan organik dan menjawab search intent dengan tepat.",topics:["Keyword dan intent research","Content brief","On-page dan internal linking"],project:"Keyword map dan satu artikel.",hours:9},
  {w:15,f:"Web & SEO",t:"Technical & Local SEO",d:"Menjaga website mudah dirayapi, cepat, dan kuat untuk pencarian lokal.",topics:["Indexing dan crawlability","Core Web Vitals","Google Business Profile"],project:"SEO audit prioritas.",hours:8},
  {w:16,f:"Web & SEO",t:"SEO Authority & Measurement",d:"Membangun otoritas dan mengevaluasi pertumbuhan organik.",topics:["Digital PR dan link earning","Search Console","SEO reporting"],project:"Dashboard SEO.",hours:7},
  {w:17,f:"Paid Ads",t:"Meta Ads Foundations",d:"Memahami struktur kampanye, objective, audience, dan sinyal tracking.",topics:["Campaign architecture","Pixel dan events","Audience serta retargeting"],project:"Media plan Meta Ads.",hours:9},
  {w:18,f:"Paid Ads",t:"Meta Creative Testing",d:"Menguji angle dan creative secara disiplin, bukan sekadar mengganti warna.",topics:["Hypothesis framework","Creative matrix","CPM, CTR, CPC, CPA"],project:"6 variasi iklan.",hours:10},
  {w:19,f:"Paid Ads",t:"Google Search Ads",d:"Menangkap permintaan yang sudah memiliki niat melalui pencarian.",topics:["Keyword dan match type","Negative keyword","Ad Rank dan bidding"],project:"Struktur search campaign.",hours:9},
  {w:20,f:"Paid Ads",t:"Google Performance & YouTube",d:"Memahami otomatisasi Google tanpa kehilangan kontrol bisnis.",topics:["Performance Max","YouTube creative","Budget, ROAS, incrementality"],project:"Paid media optimization report.",hours:9},
  {w:21,f:"Retention",t:"CRM, Email & WhatsApp",d:"Mengubah transaksi pertama menjadi hubungan pelanggan yang panjang.",topics:["Segmentation","Lifecycle automation","Retention, loyalty, referral"],project:"Sequence nurturing 5 pesan.",hours:8},
  {w:22,f:"Analytics",t:"Tracking & Measurement",d:"Membangun fondasi data yang dapat dipercaya untuk keputusan marketing.",topics:["GA4 dan event planning","Google Tag Manager","UTM governance"],project:"Measurement plan.",hours:9},
  {w:23,f:"Analytics",t:"Dashboard & Experimentation",d:"Mengubah data menjadi keputusan, eksperimen, dan pembelajaran.",topics:["Looker Studio","Attribution limits","Experiment design"],project:"Executive marketing dashboard.",hours:9},
  {w:24,f:"Capstone",t:"Integrated Growth Campaign",d:"Menggabungkan strategi, konten, paid media, CRM, dan analitik.",topics:["Campaign orchestration","Weekly optimization","Post-campaign review"],project:"Kampanye lengkap dan case study.",hours:12}
];

const storageKey = "orbit-marketing-progress";
let completed = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));
let activeFilter = "Semua";
const grid = document.querySelector("#moduleGrid");
const dialog = document.querySelector("#moduleDialog");
const dialogContent = document.querySelector("#dialogContent");

const weekLessons = {
  1: {
    objective: "Mampu menjelaskan nilai utama sebuah bisnis, memilih segmen pelanggan paling masuk akal, lalu merumuskan positioning dan bauran marketing awal.",
    chapters: [
      {
        title: "Value Proposition",
        material: "Value proposition adalah alasan spesifik kenapa pelanggan memilih sebuah produk. Fokusnya bukan daftar fitur, tetapi perubahan yang dirasakan pelanggan: masalah apa yang selesai, hasil apa yang lebih mudah dicapai, dan risiko apa yang berkurang.",
        example: "Kedai kopi dekat kampus tidak hanya menjual kopi. Nilainya bisa berupa tempat kerja singkat yang nyaman, harga terjangkau, Wi-Fi stabil, dan minuman yang konsisten untuk mahasiswa yang punya jeda kelas.",
        practice: "Tulis satu kalimat: Untuk [segmen], bisnis ini membantu [pekerjaan/masalah] dengan [solusi] sehingga [hasil]."
      },
      {
        title: "Segmentasi, Targeting, dan Positioning",
        material: "Segmentasi memecah pasar menjadi kelompok yang punya kebutuhan dan perilaku mirip. Targeting memilih kelompok paling prioritas. Positioning menentukan tempat yang ingin ditempati brand di benak pelanggan dibanding alternatif lain.",
        example: "Laundry kiloan bisa menarget mahasiswa kos, pekerja kantoran, atau keluarga muda. Masing-masing butuh pesan, harga, dan kanal berbeda.",
        practice: "Buat tiga segmen calon pelanggan, beri skor 1-5 untuk ukuran pasar, urgensi masalah, kemampuan bayar, dan kemudahan dijangkau."
      },
      {
        title: "4P/7P dan North-Star Metric",
        material: "4P membantu menerjemahkan strategi menjadi keputusan nyata: product, price, place, promotion. Untuk jasa, tambahkan people, process, dan physical evidence. North-star metric adalah angka utama yang paling mewakili nilai yang berhasil diberikan bisnis.",
        example: "Untuk kursus online, north-star metric bisa berupa jumlah murid yang menyelesaikan modul pertama, bukan sekadar follower Instagram.",
        practice: "Isi 4P/7P untuk bisnis pilihanmu dan pilih satu north-star metric yang bisa dipantau mingguan."
      }
    ],
    schedule: [
      "Hari 1: pahami value proposition dan tulis draft untuk satu bisnis.",
      "Hari 2: pelajari segmentasi dan targeting, lalu buat tiga opsi segmen.",
      "Hari 3: pelajari positioning dan 4P/7P.",
      "Hari 4: pilih satu bisnis nyata untuk dianalisis.",
      "Hari 5: buat audit marketing bisnis tersebut.",
      "Hari 6: perbaiki hasil dan tulis kesimpulan.",
      "Hari 7: evaluasi, simpan portofolio, lalu tandai selesai."
    ],
    caseStudy: "Pilih bisnis lokal yang mudah diamati, misalnya coffee shop, barbershop, laundry, katering, jasa desain, atau toko online kecil. Amati profil pelanggan, harga, promosi, review, konten sosial media, dan pengalaman pembelian. Tujuannya bukan menilai sempurna atau tidak, tetapi menemukan peluang perbaikan yang masuk akal.",
    resources: [
      "HubSpot Academy: Marketing fundamentals dan value proposition.",
      "Google Skillshop: dasar perilaku pelanggan dan tujuan bisnis.",
      "Think with Google: artikel tentang consumer insights dan positioning.",
      "Buku rujukan: Positioning oleh Al Ries & Jack Trout, dan Marketing Management oleh Kotler & Keller."
    ],
    exercises: [
      "Tulis value proposition bisnis dalam maksimal 25 kata.",
      "Bandingkan bisnis tersebut dengan dua kompetitor terdekat.",
      "Temukan satu bukti dari pelanggan: review, komentar, testimoni, atau percakapan.",
      "Buat rekomendasi tiga perbaikan marketing yang bisa dilakukan minggu depan."
    ],
    quiz: [
      {q: "Apa bedanya fitur dan value proposition?", a: "Fitur menjelaskan apa yang dimiliki produk; value proposition menjelaskan manfaat dan hasil yang berarti bagi pelanggan."},
      {q: "Kenapa targeting tidak boleh terlalu umum?", a: "Pesan, kanal, harga, dan penawaran akan sulit tajam jika semua orang dianggap target utama."},
      {q: "Apa fungsi north-star metric?", a: "Menjadi angka utama untuk memastikan aktivitas marketing benar-benar mendorong nilai bisnis."}
    ],
    template: [
      "Nama bisnis:",
      "Produk/jasa utama:",
      "Target pelanggan prioritas:",
      "Masalah pelanggan:",
      "Value proposition:",
      "Positioning statement:",
      "4P/7P ringkas:",
      "North-star metric:",
      "Tiga temuan audit:",
      "Tiga rekomendasi perbaikan:",
      "Link/file portofolio:"
    ],
    portfolio: "Simpan hasil sebagai dokumen 2-4 halaman, Notion page, Google Docs, atau PDF. Struktur minimal: ringkasan bisnis, target pelanggan, value proposition, positioning, 4P/7P, temuan audit, rekomendasi, dan lampiran bukti."
  }
};

function getLesson(m) {
  if (weekLessons[m.w]) return weekLessons[m.w];
  return {
    objective: `Menguasai dasar ${m.t.toLowerCase()} dan mengubahnya menjadi artefak portofolio: ${m.project.toLowerCase()}`,
    chapters: m.topics.map((topic, index) => ({
      title: topic,
      material: `Pelajari konsep inti ${topic.toLowerCase()}, istilah penting, contoh penerapan, dan metrik yang biasanya dipakai untuk mengevaluasi hasilnya.`,
      example: `Terapkan ${topic.toLowerCase()} pada satu bisnis nyata agar pembelajaran tidak berhenti sebagai teori.`,
      practice: `Buat catatan satu halaman berisi definisi, insight, dan keputusan praktis dari topik ${index + 1}.`
    })),
    schedule: [
      "Hari 1: baca tujuan minggu ini dan topik pertama.",
      "Hari 2: pelajari topik kedua serta catat contoh nyata.",
      "Hari 3: pelajari topik ketiga dan rangkum keputusan penting.",
      "Hari 4: pilih satu bisnis nyata sebagai objek praktik.",
      "Hari 5: kerjakan proyek minggu ini dengan data yang tersedia.",
      "Hari 6: rapikan output, validasi asumsi, dan tulis kesimpulan.",
      "Hari 7: simpan sebagai portofolio, evaluasi, lalu tandai selesai."
    ],
    caseStudy: "Gunakan bisnis yang mudah diamati dan punya jejak digital: website, marketplace, Instagram, TikTok, Google Business Profile, email, atau iklan. Ambil keputusan berdasarkan bukti yang bisa kamu tunjukkan.",
    resources: [
      "Google Skillshop atau Think with Google untuk referensi praktis.",
      "HubSpot Academy untuk fondasi inbound, konten, CRM, dan reporting.",
      "Meta Blueprint untuk topik sosial media, kreator, dan iklan Meta.",
      "Dokumentasi resmi platform yang relevan dengan topik minggu ini."
    ],
    exercises: [
      `Buat ringkasan ${m.t} dalam 10 bullet.`,
      "Kumpulkan minimal tiga bukti dari bisnis nyata.",
      `Hubungkan setiap topik dengan proyek: ${m.project}.`,
      "Tulis satu rekomendasi prioritas dengan alasan bisnisnya."
    ],
    quiz: [
      {q: `Apa keputusan paling penting dalam ${m.t}?`, a: "Keputusan yang mengubah prioritas eksekusi, bukan hanya menambah aktivitas."},
      {q: "Bukti apa yang dipakai sebelum membuat rekomendasi?", a: "Data pelanggan, observasi kanal digital, performa konten/iklan, review, atau wawancara singkat."},
      {q: "Kapan modul ini layak ditandai selesai?", a: "Setelah proyek minggu ini selesai dan hasilnya disimpan sebagai portofolio."}
    ],
    template: [
      "Nama bisnis:",
      "Tujuan minggu ini:",
      "Tiga insight utama:",
      "Data/bukti yang dipakai:",
      `Output proyek (${m.project}):`,
      "Rekomendasi prioritas:",
      "Metrik untuk dievaluasi:",
      "Link/file portofolio:"
    ],
    portfolio: `Simpan hasil proyek "${m.project}" sebagai dokumen, spreadsheet, slide, dashboard, atau halaman portofolio yang mudah dibuka kembali.`
  };
}

function renderFilters() {
  const phases = ["Semua", ...new Set(modules.map(m => m.f))];
  document.querySelector("#filters").innerHTML = phases.map(f =>
    `<button class="filter ${f===activeFilter?"active":""}" data-filter="${f}">${f}</button>`).join("");
  document.querySelectorAll(".filter").forEach(b => b.onclick = () => {
    activeFilter = b.dataset.filter; renderFilters(); renderModules();
  });
}

function renderModules() {
  const visible = modules.filter(m => activeFilter === "Semua" || m.f === activeFilter);
  grid.innerHTML = visible.map(m => `
    <article class="module-card ${completed.has(m.w)?"done":""}" data-week="${m.w}">
      <div class="module-top"><span class="week">WEEK ${String(m.w).padStart(2,"0")} · ${m.f}</span><span class="check">✓</span></div>
      <h3>${m.t}</h3><p>${m.d}</p>
      <div class="module-footer"><span>${m.hours} jam</span><span>Detail ↗</span></div>
    </article>`).join("");
  document.querySelectorAll(".module-card").forEach(card => card.onclick = () => openModule(+card.dataset.week));
}

function renderList(items, className = "") {
  return `<ul class="${className}">${items.map(item => `<li>${item}</li>`).join("")}</ul>`;
}

function renderChapters(chapters) {
  return chapters.map((chapter, index) => `
    <article class="lesson-chapter">
      <span>Bab ${index + 1}</span>
      <h5>${chapter.title}</h5>
      <p>${chapter.material}</p>
      <div class="chapter-note"><b>Contoh:</b> ${chapter.example}</div>
      <div class="chapter-note"><b>Latihan:</b> ${chapter.practice}</div>
    </article>
  `).join("");
}

function renderQuiz(quiz) {
  return quiz.map((item, index) => `
    <details class="quiz-item">
      <summary>${index + 1}. ${item.q}</summary>
      <p>${item.a}</p>
    </details>
  `).join("");
}

function openModule(week) {
  const m = modules.find(x => x.w === week);
  const lesson = getLesson(m);
  const previous = week > 1 ? week - 1 : modules.length;
  const next = week < modules.length ? week + 1 : 1;
  dialogContent.innerHTML = `
    <span class="dialog-week">Week ${String(m.w).padStart(2,"0")} · ${m.f}</span>
    <h2>${m.t}</h2>
    <p>${m.d}</p>
    <section class="lesson-block lesson-flow">
      <h4>Alur belajar 1 minggu</h4>
      <ol>
        <li>Baca tujuan dan tiga topik utama.</li>
        <li>Cari/pelajari materi sekitar 30-60 menit per topik.</li>
        <li>Terapkan pada satu bisnis nyata.</li>
        <li>Kerjakan proyek minggu tersebut.</li>
        <li>Simpan hasilnya sebagai portofolio.</li>
        <li>Klik Tandai selesai setelah proyek benar-benar selesai.</li>
      </ol>
    </section>
    <section class="lesson-block">
      <h4>Tujuan minggu ini</h4>
      <p>${lesson.objective}</p>
      <h4>Topik utama</h4>
      ${renderList(m.topics, "topic-list")}
    </section>
    <section class="lesson-block">
      <h4>Materi pelajaran</h4>
      <div class="chapter-grid">${renderChapters(lesson.chapters)}</div>
    </section>
    <section class="lesson-block">
      <h4>Rencana harian</h4>
      ${renderList(lesson.schedule, "timeline-list")}
    </section>
    <section class="lesson-block">
      <h4>Contoh kasus</h4>
      <p>${lesson.caseStudy}</p>
      <h4>Referensi belajar</h4>
      ${renderList(lesson.resources, "resource-list")}
    </section>
    <section class="lesson-block">
      <h4>Latihan</h4>
      ${renderList(lesson.exercises, "exercise-list")}
      <h4>Kuis singkat</h4>
      <div class="quiz-list">${renderQuiz(lesson.quiz)}</div>
    </section>
    <section class="lesson-block">
      <h4>Template tugas yang dapat diisi</h4>
      ${renderList(lesson.template, "template-list")}
      <h4>Portofolio</h4>
      <p>${lesson.portfolio}</p>
    </section>
    <h4>Proyek minggu ini</h4><p>${m.project}</p>
    <div class="dialog-actions">
      <button class="button ghost" data-open-week="${previous}">Minggu sebelumnya</button>
      <button class="button ${completed.has(m.w)?"ghost":"primary"} complete-button" data-complete="${m.w}">
        ${completed.has(m.w)?"Tandai belum selesai":"Tandai selesai ✓"}
      </button>
      <button class="button primary" data-open-week="${next}">Lanjut ke Week ${String(next).padStart(2,"0")}</button>
    </div>`;
  dialogContent.querySelectorAll("[data-open-week]").forEach(button => {
    button.onclick = () => openModule(+button.dataset.openWeek);
  });
  dialogContent.querySelector("[data-complete]").onclick = () => {
    completed.has(week) ? completed.delete(week) : completed.add(week);
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
    updateProgress(); renderModules(); dialog.close();
  };
  if (!dialog.open) {
    dialog.showModal();
  } else {
    dialog.scrollTo({top: 0, behavior: "smooth"});
  }
}

function updateProgress() {
  const count = completed.size, percent = Math.round(count / modules.length * 100);
  document.querySelector("#progressPercent").textContent = `${percent}%`;
  document.querySelector("#progressBar").style.width = `${percent}%`;
  document.querySelector("#doneCount").textContent = count;
  document.querySelector("#remainingCount").textContent = modules.length - count;
  document.querySelector("#heroProgress").textContent = `${percent}%`;
  document.querySelector("#heroDone").textContent = `${count}/24`;
  document.querySelector("#progressMessage").textContent =
    percent === 100 ? "Roadmap selesai. Saatnya memperbesar dampak." :
    percent >= 70 ? "Momentum kuat. Selesaikan capstone dengan data nyata." :
    percent >= 35 ? "Fondasi terbentuk. Terus bangun dan ukur." :
    "Perjalanan dimulai dari satu modul.";
}

function calculate() {
  const spend = +document.querySelector("#adSpend").value || 0;
  const revenue = +document.querySelector("#revenue").value || 0;
  const leads = +document.querySelector("#leads").value || 0;
  const sales = +document.querySelector("#sales").value || 0;
  document.querySelector("#roas").textContent = spend ? `${(revenue/spend).toFixed(2)}x` : "—";
  document.querySelector("#cpl").textContent = leads ? new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(spend/leads) : "—";
  document.querySelector("#conversion").textContent = leads ? `${(sales/leads*100).toFixed(1)}%` : "—";
}

document.querySelectorAll(".calc-inputs input").forEach(i => i.oninput = calculate);
document.querySelectorAll(".dialog-close").forEach(b => b.onclick = () => b.closest("dialog").close());
document.querySelector("#themeButton").onclick = () => document.body.classList.toggle("light");
const ebookDialog = document.querySelector("#ebookDialog");
document.querySelector("#openEbook").onclick = () => ebookDialog.showModal();
document.querySelector("#openEbookHero").onclick = () => ebookDialog.showModal();
renderFilters(); renderModules(); updateProgress(); calculate();
