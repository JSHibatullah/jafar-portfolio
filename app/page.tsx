import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";

const publicBasePath =
  process.env.GITHUB_ACTIONS === "true" ? "/jafar-portfolio" : "";

const featuredAwards = [
  {
    year: "2026",
    title: "Pendanaan PKM-KC",
    detail: "Program Kreativitas Mahasiswa bidang Karsa Cipta.",
  },
  {
    year: "2026",
    title: "Top 480 Hackathon Bank Indonesia",
    detail: "Terpilih dari lebih dari 2.000 peserta.",
  },
  {
    year: "2025",
    title: "Juara 1 Sidefest PIMNAS 38",
    detail: "Karya Tulis Ilmiah — Universitas Hasanuddin.",
  },
  {
    year: "2025",
    title: "Juara 1 Esai Nasional",
    detail: "Cendekia Teknika, Fakultas Teknik UGM.",
  },
  {
    year: "2025",
    title: "Juara 3 Pemuda Pelopor Jawa Tengah",
    detail: "Bidang inovasi teknologi — Disporapar Jawa Tengah.",
  },
  {
    year: "2023–24",
    title: "Dua podium nasional MYRES",
    detail: "Juara 2 ISH 2023 dan Juara 3 Ilmu Keagamaan Islam 2024.",
  },
];

const selectedWorks = [
  {
    type: "Riset · 2025",
    title: "The Smart Catalyst",
    description:
      "AI-enhanced geothermal integration untuk konversi karbon menjadi metanol secara berkelanjutan.",
  },
  {
    type: "Riset · 2025",
    title: "HyGen 3.0",
    description:
      "Sistem energi hibrida surya, gelombang laut, dan piezoelektrik untuk mendukung net-zero emission.",
  },
  {
    type: "Aplikasi · HAKI",
    title: "Serasi",
    description:
      "Aplikasi Android sebagai upaya preventif depresi dan self-destructive ideas pada pelajar.",
  },
  {
    type: "Aplikasi · Play Store",
    title: "Al-Ihdzar",
    description:
      "Media Android untuk membangun kewaspadaan terhadap predator child grooming di media sosial.",
  },
  {
    type: "Aplikasi · Play Store",
    title: "Al-Ikhtisyam",
    description:
      "Media edukasi digital untuk pencegahan child grooming berbasis riset dan nilai sosial.",
  },
  {
    type: "Aplikasi · Play Store",
    title: "Wasesa",
    description:
      "Media edukasi pencegahan eksploitasi seksual untuk remaja dan lingkungan pendidikan.",
  },
];

const skills = [
  "Research & scientific writing",
  "Python",
  "Android development",
  "Machine learning",
  "Leadership",
  "Public speaking",
  "Copywriting",
  "Content planning",
];

const certifications = [
  "Fundamental Generative AI — Dicoding",
  "Fundamental Deep Learning — Dicoding",
  "Penerapan Machine Learning untuk Flutter — Dicoding",
  "Dasar AI — Dicoding",
  "Dasar Data Science — Dicoding",
  "Dasar UX — Dicoding",
];

export default function Home() {
  return (
    <main>
      <ScrollReveal />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Kembali ke bagian atas">
          <span className="brand-mark">JSH</span>
          <span className="brand-text">Portfolio</span>
        </a>
        <nav aria-label="Navigasi utama">
          <a href="#about">Tentang</a>
          <a href="#experience">Pengalaman</a>
          <a href="#work">Karya</a>
          <a href="#contact">Kontak</a>
        </nav>
        <a className="header-cta" href="./CV-Jafar-Shodiq-Hibatullah.docx">
          Unduh CV <span aria-hidden="true">↘</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">
            <span className="status-dot" />
            Mahasiswa Teknologi Informasi · UGM
          </p>
          <h1>
            Ja&apos;far Shodiq
            <br />
            <span>Hibatullah.</span>
          </h1>
          <p className="hero-lead">
            Peneliti muda dan technology builder yang mengubah gagasan menjadi
            karya ilmiah, produk digital, dan inovasi berdampak sosial.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Lihat karya pilihan <span aria-hidden="true">↓</span>
            </a>
            <a
              className="button button-ghost"
              href="mailto:jafarshodiqhibatullah2@gmail.com"
            >
              Mari berkolaborasi <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="portrait-wrap" data-reveal>
          <div className="portrait-frame">
            <Image
              src={`${publicBasePath}/jafar-profile.png`}
              alt="Potret Ja'far Shodiq Hibatullah"
              width={291}
              height={404}
              priority
            />
          </div>
          <div className="portrait-note">
            <span>Fokus</span>
            <strong>Research · AI · Android</strong>
          </div>
          <div className="orbit-label" aria-hidden="true">
            YOGYAKARTA · INDONESIA · 2026 ·
          </div>
        </div>

        <p className="hero-index" aria-hidden="true">
          01
        </p>
      </section>

      <section className="proof-strip" aria-label="Sorotan pencapaian">
        <div data-reveal>
          <strong>20+</strong>
          <span>Penghargaan & capaian</span>
        </div>
        <div data-reveal>
          <strong>4</strong>
          <span>Karya ber-HKI</span>
        </div>
        <div data-reveal>
          <strong>3</strong>
          <span>Aplikasi di Play Store</span>
        </div>
        <div data-reveal>
          <strong>2026</strong>
          <span>SMART Scholarship Awardee</span>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="section-kicker" data-reveal>
          <span>02</span>
          <p>Tentang saya</p>
        </div>
        <div className="about-grid" data-reveal>
          <h2>
            Rasa ingin tahu adalah
            <br />
            titik awal setiap karya.
          </h2>
          <div className="about-copy">
            <p>
              Saya adalah mahasiswa Teknologi Informasi Universitas Gadjah Mada
              yang berfokus pada riset, inovasi teknologi, serta pengembangan
              aplikasi berbasis AI dan Android.
            </p>
            <p>
              Di luar ruang kelas, saya memimpin divisi penelitian, mendampingi
              pelajar dalam kompetisi nasional, menulis karya ilmiah, dan
              membangun produk digital yang berpijak pada masalah nyata.
            </p>
            <div className="signature">J. Shodiq H.</div>
          </div>
        </div>
      </section>

      <section className="section experience" id="experience">
        <div className="section-heading" data-reveal>
          <div className="section-kicker">
            <span>03</span>
            <p>Perjalanan</p>
          </div>
          <h2>Belajar, memimpin, dan berbagi.</h2>
        </div>

        <div className="timeline">
          <article className="timeline-item" data-reveal>
            <div className="timeline-date">2025 — Sekarang</div>
            <div>
              <p className="timeline-org">Universitas Gadjah Mada</p>
              <h3>Mahasiswa Teknologi Informasi</h3>
              <ul>
                <li>Wakil Ketua Divisi Penelitian UKM Gama Cendekia 2026.</li>
                <li>Staf IT di EMYX dan panitia acara akademik kampus.</li>
                <li>
                  Mentor MYRES hingga peserta lolos top 6 nasional dari 9.000
                  partisipan.
                </li>
                <li>
                  Pemuda Pelopor Jawa Tengah bidang inovasi teknologi
                  2025–2026.
                </li>
              </ul>
            </div>
          </article>
          <article className="timeline-item" data-reveal>
            <div className="timeline-date">2022 — 2025</div>
            <div>
              <p className="timeline-org">MA Riyadlotut Thalabah</p>
              <h3>Pelajar, peneliti, dan ketua komunitas</h3>
              <ul>
                <li>Ketua Ekstrakurikuler Karya Ilmiah Remaja 2023–2025.</li>
                <li>
                  Ketua Jurnalistik dan penggerak publikasi kegiatan sekolah.
                </li>
                <li>
                  Presenter simposium nasional FISIP Universitas Indonesia.
                </li>
                <li>
                  Pembicara seminar nasional dan pemateri pelatihan riset
                  tingkat kabupaten.
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="section awards">
        <div className="section-heading awards-heading" data-reveal>
          <div className="section-kicker">
            <span>04</span>
            <p>Penghargaan pilihan</p>
          </div>
          <h2>Milestone yang membentuk perjalanan.</h2>
        </div>
        <div className="awards-list">
          {featuredAwards.map((award, index) => (
            <article className="award-row" key={award.title} data-reveal>
              <span className="award-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="award-year">{award.year}</span>
              <h3>{award.title}</h3>
              <p>{award.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section work" id="work">
        <div className="section-heading" data-reveal>
          <div className="section-kicker">
            <span>05</span>
            <p>Karya pilihan</p>
          </div>
          <h2>Riset yang bergerak menjadi solusi.</h2>
        </div>
        <div className="work-grid">
          {selectedWorks.map((work, index) => (
            <article className="work-card" key={work.title} data-reveal>
              <div className="work-topline">
                <span>{work.type}</span>
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{work.title}</h3>
              <p>{work.description}</p>
              <div className="work-arrow" aria-hidden="true">
                ↗
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section capabilities">
        <div className="capabilities-main" data-reveal>
          <div className="section-kicker">
            <span>06</span>
            <p>Kapabilitas</p>
          </div>
          <h2>Teknis, strategis, dan komunikatif.</h2>
          <div className="skill-cloud">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
        <div className="certifications" data-reveal>
          <p className="mini-label">Sertifikasi Dicoding</p>
          <ol>
            {certifications.map((certificate) => (
              <li key={certificate}>{certificate}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-copy" data-reveal>
          <p className="eyebrow light">
            <span className="status-dot" />
            Terbuka untuk kolaborasi
          </p>
          <h2>
            Punya gagasan
            <br />
            yang layak diwujudkan?
          </h2>
          <p>
            Mari berbicara tentang riset, teknologi, pendidikan, dan proyek
            berdampak sosial.
          </p>
        </div>
        <div className="contact-links" data-reveal>
          <a href="mailto:jafarshodiqhibatullah2@gmail.com">
            <span>Email</span>
            <strong>jafarshodiqhibatullah2@gmail.com</strong>
            <i aria-hidden="true">↗</i>
          </a>
          <a href="tel:+6285700658126">
            <span>Telepon / WhatsApp</span>
            <strong>+62 857 0065 8126</strong>
            <i aria-hidden="true">↗</i>
          </a>
          <a
            href="https://github.com/JSHibatullah"
            target="_blank"
            rel="noreferrer"
          >
            <span>GitHub</span>
            <strong>@JSHibatullah</strong>
            <i aria-hidden="true">↗</i>
          </a>
        </div>
      </section>

      <footer data-reveal>
        <p>© 2026 Ja&apos;far Shodiq Hibatullah</p>
        <p>Pati · Yogyakarta · Indonesia</p>
        <a href="#top">Kembali ke atas ↑</a>
      </footer>
    </main>
  );
}
