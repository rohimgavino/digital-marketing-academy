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

function openModule(week) {
  const m = modules.find(x => x.w === week);
  dialogContent.innerHTML = `
    <span class="dialog-week">Week ${String(m.w).padStart(2,"0")} · ${m.f}</span>
    <h2>${m.t}</h2><p>${m.d}</p>
    <h4>Yang dipelajari</h4><ul>${m.topics.map(t=>`<li>${t}</li>`).join("")}</ul>
    <h4>Proyek minggu ini</h4><p>${m.project}</p>
    <button class="button ${completed.has(m.w)?"ghost":"primary"} complete-button" data-complete="${m.w}">
      ${completed.has(m.w)?"Tandai belum selesai":"Tandai selesai ✓"}
    </button>`;
  dialogContent.querySelector("[data-complete]").onclick = () => {
    completed.has(week) ? completed.delete(week) : completed.add(week);
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
    updateProgress(); renderModules(); dialog.close();
  };
  dialog.showModal();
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
