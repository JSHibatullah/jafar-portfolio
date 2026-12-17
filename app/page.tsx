import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { achievements, achievementYears } from "./achievements";
import { SiteHeader } from "./SiteHeader";
import { intellectualProperty } from "./intellectual-property";

const publicBasePath =
  process.env.GITHUB_ACTIONS === "true" ? "/jafar-portfolio" : "";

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
      <a className="skip-link" href="#about">
        Langsung ke isi
      </a>
      <SiteHeader />

      <section className="hero" id="top">
        <div className="hero-copy" data-reveal>
          <p className="eyebrow">
            <span className="status-dot" />
            Mahasiswa Teknologi Informasi · UGM
          </p>
          <h1>
            Ja&apos;far Shodiq
            <br />
            <span>Hibatullah</span>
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
          <strong>{`${achievements.length}++`}</strong>
          <span>Penghargaan & capaian</span>
        </div>
        <div data-reveal>
          <strong>{intellectualProperty.length}</strong>
          <span>Karya dengan HKI</span>
          <small>5 hak cipta · 1 paten</small>
        </div>
        <div data-reveal>
          <strong>3</strong>
          <span>Aplikasi di Play Store</span>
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
                <li>Panitia kegiatan akademik kampus.</li>
                <li>
                  Mendampingi peserta MYRES hingga meraih Juara 1 nasional pada
                  2026.
                </li>
                <li>
                  Pemuda Pelopor Jawa Tengah bidang inovasi teknologi 2025–2026.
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

      <section
        className="section awards"
        id="awards"
        aria-labelledby="awards-title"
      >
        <div className="section-heading awards-heading" data-reveal>
          <div className="section-kicker">
            <span>04</span>
            <p>Penghargaan & capaian</p>
          </div>
          <h2 id="awards-title">
            Langkah kecil.
            <br />
            Pencapaian berarti.
          </h2>
        </div>
        <div className="awards-intro" data-reveal>
          <p>
            Perjalanan dari riset pelajar hingga inovasi di bangku kuliah. Semua
            penghargaan, seleksi, dan pendanaan disusun berdasarkan tahun.
          </p>
          <span className="awards-total">
            {`${achievements.length}++`} capaian · 2022–2026
          </span>
        </div>
        <nav className="award-year-nav" aria-label="Pilih tahun prestasi">
          {achievementYears.map((year) => (
            <a key={year} href={`#awards-${year}`}>
              {year}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
        <div className="award-archive">
          {achievementYears.map((year) => {
            const entries = achievements.filter((award) => award.year === year);
            return (
              <section
                className="award-year-group"
                id={`awards-${year}`}
                key={year}
                aria-labelledby={`awards-heading-${year}`}
              >
                <div className="award-year-heading">
                  <h3 id={`awards-heading-${year}`}>
                    {year}
                    <span aria-hidden="true">.</span>
                  </h3>
                  <p>{entries.length} penghargaan & capaian</p>
                </div>
                <div className="award-cards">
                  {entries.map((award) => (
                    <article
                      className="award-card"
                      key={`${award.title}-${award.organizer}`}
                      data-reveal
                    >
                      <div className="award-card-topline">
                        <span
                          className={`award-result award-result-${award.kind}`}
                        >
                          {award.result}
                        </span>
                        {award.period && (
                          <span className="award-period">{award.period}</span>
                        )}
                      </div>
                      <h4>{award.title}</h4>
                      <p className="award-organizer">{award.organizer}</p>
                      {award.detail && (
                        <p className="award-detail">{award.detail}</p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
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

      <section
        className="section intellectual-property"
        id="intellectual-property"
        aria-labelledby="ip-title"
      >
        <div className="section-heading" data-reveal>
          <div className="section-kicker">
            <span>06</span>
            <p>Kekayaan intelektual</p>
          </div>
          <h2 id="ip-title">
            Karya yang tumbuh
            <br />
            menjadi aset intelektual.
          </h2>
        </div>
        <div className="ip-grid">
          {intellectualProperty.map((work) => (
            <article className="ip-card" key={work.title} data-reveal>
              <div className="ip-card-topline">
                <span
                  className={`ip-badge${work.type === "Paten" ? " ip-badge-patent" : ""}`}
                >
                  {work.type}
                </span>
                <span>{work.format}</span>
              </div>
              <h3>{work.title}</h3>
              <p>{work.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section capabilities">
        <div className="capabilities-main" data-reveal>
          <div className="section-kicker">
            <span>07</span>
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
