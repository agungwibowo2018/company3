export type Lang = "ID" | "EN";

export const IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZFcMkjOHvrdHGBFWX1_ArOArJJrlwZzBvI2GirtzK0HwJCnOq8EUkEM3Je5vRvFypPAZwXQzbZNU86IkjA-MU6i8wjQvdL112L_QmVeluFM3IzWBjKaKtTZTDkO2pKHMM2AbWg5d-OdB6MQUhmxR2Eop50h1dBobThFhKO0Z6H3D7ZetnZJlsMsm2hc3NeX4v2Gjk8uLokidib5l_IZw1OB2cNpV9y0fNqVfR9Ri1",
  terminal:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCLuDF2s1tszNFexeIW87A2Fwqg9wYTYAtC4G7NXvb5y9lJxmg_7s0WtrfzqQoeJuKulZ4vmops-BhpAx7wXwliICwsjto0s0YU0t5a4x5Mpk5GcZyF-WPAAO0haXEXQ6WGm9hv8h6ExRyNjlgxzq9wMRwIMVY96pmXnUJUe1JcrbOvMVIdQ4VKydOlD094JgvCGv4fH6Gr7nu8PCYH3A2bx31ed7oOzyXbaX9EjXkC",
  map: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxkpiELcQSUMUDLdmr-Xli4MzGtJpyNDoo0892U4uaenZuL1h2NAHt14uSnG-tgPJkxGt9GO_C6cKvEccbxY04bmf405tAjq-PuO4BRPLValxuenHdPKXrBLHg1YhqkJUDZReOWT3DiJivVgk2-NZ79tRIxaTAgCitxBHx-Mc3Maex9ZNyNEGtGjFIBvBm-ncenMdSqFJLzCvRvkFrxQm8HPmG-Oiddn7dinq3b3wf",
};

/* Inlined so the single-file build carries its own imagery even when the
   remote plates are unavailable and only dist/index.html is served. */
import heroPlate from "../public/images/hero-port.jpg?inline";
import terminalPlate from "../public/images/terminal.jpg?inline";
import mapPlate from "../public/images/map-sorong.jpg?inline";

export const FALLBACK = {
  hero: heroPlate as string,
  terminal: terminalPlate as string,
  map: mapPlate as string,
};

export const NAV = [
  { id: "beranda", key: "home" },
  { id: "tentang-kami", key: "about" },
  { id: "visi-misi", key: "vision" },
  { id: "kontak-kami", key: "contact" },
] as const;

const ID = {
  lang: "ID",
  nav: {
    home: "Beranda",
    about: "Tentang Kami",
    vision: "Visi & Misi",
    contact: "Kontak Kami",
    cta: "Hubungi Kami",
    menu: "Buka menu navigasi",
    close: "Tutup menu navigasi",
  },
  hero: {
    badge: "Operational Excellence in Sorong, Papua Barat Daya",
    title: "Energi Andal dari Timur Indonesia untuk Kemajuan Berkelanjutan",
    lead: "Menghubungkan sumber daya energi strategis nusantara dengan standar penambangan beretika tinggi, komitmen K3 tanpa kompromi, dan pelestarian lingkungan hidup Papua.",
    ctaPrimary: "Tentang Perusahaan",
    ctaSecondary: "Hubungi Tim Kami",
    alt: "Fasilitas pelabuhan muat batubara modern di Sorong, Papua Barat Daya",
    strip: [
      { k: "Produksi Bulanan", v: 1.85, dec: 2, u: "Jt ton" },
      { k: "Kapasitas Dermaga", v: 42000, dec: 0, u: "NT" },
      { k: "Hari Tanpa Kecelakaan", v: 1284, dec: 0, u: "Hari" },
      { k: "Kedalaman Pit", v: 120, dec: 0, u: "m" },
    ],
  },
  highlights: [
    {
      icon: "pin",
      title: "Sorong, Papua Barat Daya",
      body: "Pusat operasional strategis dan gerbang logistik energi utama di Indonesia Timur.",
    },
    {
      icon: "shield",
      title: "Zero Accident Commitment",
      body: "Penerapan standar keselamatan kerja (K3) tertinggi demi perlindungan total insan perusahaan.",
    },
    {
      icon: "badge",
      title: "Standar Kualitas Batubara",
      body: "Kontrol kualitas ketat untuk memenuhi kebutuhan energi domestik dan internasional.",
    },
    {
      icon: "users",
      title: "Pemberdayaan Komunitas",
      body: "Sinergi erat bersama masyarakat lokal Papua melalui program CSR yang berkelanjutan.",
    },
  ],
  summary: {
    tag: "Operational Excellence",
    title: "Gerbang Logistik Strategis di Jantung Indonesia Timur",
    body: "Sorong Coal Enterprise mengelola seluruh rantai pasok batubara dari hulu ke hilir dengan efisiensi tinggi. Letak geografis Sorong di Provinsi Papua Barat Daya memberikan keunggulan logistik maritim yang menghubungkan pasokan energi langsung ke berbagai pusat pertumbuhan industri baru.",
    points: [
      "Infrastruktur pelabuhan muat modern berkapasitas tinggi",
      "Manajemen rantai pasok terintegrasi berbasis teknologi digital",
      "Kepatuhan penuh terhadap regulasi Kementerian ESDM",
    ],
    alt: "Terminal pemrosesan dan distribusi batubara di Sorong dengan ban berjalan dan dermaga muat",
    caption: "Terminal Muat · Sorong",
  },
  pillars: {
    tag: "ESG & Sustainability",
    title: "Pilar Keberlanjutan & Keselamatan Kerja",
    lead: "Komitmen kami beroperasi selaras dengan kelestarian alam Papua dan perlindungan paripurna bagi seluruh karyawan.",
    items: [
      {
        icon: "hardhat",
        title: "Keselamatan & Kesehatan Kerja (K3)",
        body: "Menerapkan manajemen risiko ketat dan audit berkala guna memastikan lingkungan kerja bebas kecelakaan di setiap lini operasional tambang.",
      },
      {
        icon: "leaf",
        title: "Reklamasi & Konservasi Alam",
        body: "Program pemulihan lahan pasca-tambang yang progresif untuk menjaga keanekaragaman hayati dan ekosistem unik tanah Papua Barat Daya.",
      },
      {
        icon: "hands",
        title: "CSR & Masyarakat Adat",
        body: "Pemberdayaan ekonomi lokal, dukungan pendidikan, serta penghormatan penuh terhadap hak-hak masyarakat adat setempat.",
      },
    ],
  },
  about: {
    title: "Tentang Kami",
    kicker: "Profil Perusahaan",
    lead: "Sejarah perusahaan, kepatuhan Good Mining Practice, dan nilai-nilai inti yang memandu setiap langkah kami.",
    sub: "Perjalanan & Komitmen Good Mining Practice",
    p1: "Berdiri dengan visi membangun ketahanan energi nasional dari ujung timur Indonesia, Sorong Coal Enterprise secara konsisten menerapkan praktik pertambangan yang baik (Good Mining Practice). Kami mengintegrasikan teknologi modern dengan kearifan lokal guna menghasilkan nilai tambah ekonomi yang berkelanjutan.",
    p2: "Setiap tahapan penambangan dipantau secara transparan untuk menjamin efisiensi energi, perlindungan ekosistem, serta kepatuhan hukum yang berlaku di Republik Indonesia.",
    values: [
      {
        title: "Integritas",
        body: "Menjunjung tinggi transparansi, etika bisnis, dan akuntabilitas di semua tingkatan.",
      },
      {
        title: "Keselamatan Utama",
        body: "Menempatkan keselamatan jiwa manusia di atas segala prioritas operasional.",
      },
      {
        title: "Keberlanjutan Lingkungan",
        body: "Komitmen melestarikan ekosistem dan meminimalkan jejak karbon.",
      },
      {
        title: "Sinergi Lokal",
        body: "Tumbuh bersama masyarakat Papua Barat Daya melalui kemitraan yang inklusif.",
      },
    ],
  },
  vision: {
    label: "Visi Perusahaan",
    quote:
      "“Menjadi perusahaan energi terkemuka di kawasan timur Indonesia yang berdaya saing global, beretika lingkungan, dan memberikan kesejahteraan bagi masyarakat.”",
    missionTitle: "Misi Strategis Kami",
    missions: [
      "Menyelenggarakan operasional pertambangan batubara dengan standar efisiensi, produktivitas, dan keselamatan kerja (K3) tertinggi.",
      "Mengimplementasikan praktik pengelolaan lingkungan yang berkelanjutan serta aktif dalam program konservasi alam Papua.",
      "Membangun hubungan harmonis dan memberdayakan komunitas lokal melalui kemitraan strategis dan program CSR yang tepat sasaran.",
    ],
  },
  contact: {
    title: "Kontak Kami",
    kicker: "Hubungi Kami",
    lead: "Hubungi kantor operasional kami di Sorong atau sampaikan pertanyaan komersial melalui formulir di bawah ini.",
    officeTitle: "Kantor Situs Operasional Sorong",
    address:
      "Kawasan Industri Pelabuhan Samudera, Jl. Ahmad Yani No. 88, Sorong, Papua Barat Daya 98412",
    mapLabel: "Sorong Operational Site Map",
    formTitle: "Kirim Pesan",
    fields: {
      name: "Nama Lengkap",
      email: "Email Perusahaan / Pribadi",
      subject: "Subjek",
      message: "Pesan",
    },
    submit: "Kirim Pesan",
    success: "Pesan berhasil dikirim. Tim kami akan segera menghubungi Anda.",
    sending: "Mengirim…",
  },
  footer: {
    links: [
      "Kebijakan Privasi",
      "Syarat & Ketentuan",
      "Portal Karyawan",
      "Hubungan Investor",
    ],
    rights: "© 2024 Sorong Coal Mining Corporation. All rights reserved.",
    site: "Sorong Operational Site, Papua Barat Daya, Indonesia",
  },
};

type Copy = typeof ID;

const EN: Copy = {
  lang: "EN",
  nav: {
    home: "Home",
    about: "About Us",
    vision: "Vision & Mission",
    contact: "Contact",
    cta: "Contact Us",
    menu: "Open navigation menu",
    close: "Close navigation menu",
  },
  hero: {
    badge: "Operational Excellence in Sorong, Southwest Papua",
    title: "Dependable Energy from Eastern Indonesia for Sustainable Progress",
    lead: "Connecting the archipelago's strategic energy resources with ethical mining standards, an uncompromising safety (OHS) commitment, and the preservation of Papua's environment.",
    ctaPrimary: "About the Company",
    ctaSecondary: "Talk to Our Team",
    alt: "Modern coal loading port facility in Sorong, Southwest Papua",
    strip: [
      { k: "Monthly Output", v: 1.85, dec: 2, u: "M t" },
      { k: "Port Capacity", v: 42000, dec: 0, u: "DWT" },
      { k: "Days Without Incident", v: 1284, dec: 0, u: "Days" },
      { k: "Pit Depth", v: 120, dec: 0, u: "m" },
    ],
  },
  highlights: [
    {
      icon: "pin",
      title: "Sorong, Southwest Papua",
      body: "Strategic operating hub and the main energy logistics gateway of Eastern Indonesia.",
    },
    {
      icon: "shield",
      title: "Zero Accident Commitment",
      body: "The highest occupational safety (OHS) standards applied for the total protection of our people.",
    },
    {
      icon: "badge",
      title: "Coal Quality Standards",
      body: "Rigorous quality control to serve domestic and international energy demand.",
    },
    {
      icon: "users",
      title: "Community Empowerment",
      body: "Close synergy with local Papuan communities through sustainable CSR programmes.",
    },
  ],
  summary: {
    tag: "Operational Excellence",
    title: "A Strategic Logistics Gateway in the Heart of Eastern Indonesia",
    body: "Sorong Coal Enterprise manages the entire coal supply chain from upstream to downstream with high efficiency. Sorong's geography in Southwest Papua Province provides a maritime logistics advantage that connects energy supply directly to new centres of industrial growth.",
    points: [
      "High-capacity modern coal loading port infrastructure",
      "Integrated supply chain management built on digital technology",
      "Full compliance with regulations of the Ministry of Energy and Mineral Resources",
    ],
    alt: "Coal processing and distribution terminal in Sorong with conveyors and loading berths",
    caption: "Loading Terminal · Sorong",
  },
  pillars: {
    tag: "ESG & Sustainability",
    title: "Sustainability & Occupational Safety Pillars",
    lead: "Our commitment is to operate in harmony with the preservation of Papua's nature and the full protection of every employee.",
    items: [
      {
        icon: "hardhat",
        title: "Occupational Health & Safety (OHS)",
        body: "Strict risk management and regular audits ensure an accident-free working environment across every line of mining operations.",
      },
      {
        icon: "leaf",
        title: "Reclamation & Nature Conservation",
        body: "A progressive post-mining land rehabilitation programme protecting the biodiversity and unique ecosystems of Southwest Papua.",
      },
      {
        icon: "hands",
        title: "CSR & Indigenous Communities",
        body: "Local economic empowerment, support for education, and full respect for the rights of indigenous communities.",
      },
    ],
  },
  about: {
    title: "About Us",
    kicker: "Company Profile",
    lead: "Our company history, Good Mining Practice compliance, and the core values guiding every step we take.",
    sub: "Journey & Good Mining Practice Commitment",
    p1: "Founded on a vision of building national energy resilience from the eastern tip of Indonesia, Sorong Coal Enterprise consistently applies good mining practice. We integrate modern technology with local wisdom to deliver sustainable economic value.",
    p2: "Every stage of mining is monitored transparently to guarantee energy efficiency, ecosystem protection, and compliance with the laws of the Republic of Indonesia.",
    values: [
      {
        title: "Integrity",
        body: "Upholding transparency, business ethics, and accountability at every level.",
      },
      {
        title: "Safety First",
        body: "Placing the safety of human life above every operational priority.",
      },
      {
        title: "Environmental Sustainability",
        body: "Committed to preserving ecosystems and minimising our carbon footprint.",
      },
      {
        title: "Local Synergy",
        body: "Growing with the people of Southwest Papua through inclusive partnerships.",
      },
    ],
  },
  vision: {
    label: "Corporate Vision",
    quote:
      "“To become the leading energy company in eastern Indonesia — globally competitive, environmentally ethical, and delivering prosperity for the communities we serve.”",
    missionTitle: "Our Strategic Missions",
    missions: [
      "To run coal mining operations at the highest standards of efficiency, productivity, and occupational safety (OHS).",
      "To implement sustainable environmental management practices and take an active part in Papua's nature conservation programmes.",
      "To build harmonious relationships and empower local communities through strategic partnerships and well-targeted CSR programmes.",
    ],
  },
  contact: {
    title: "Contact Us",
    kicker: "Get in Touch",
    lead: "Reach our operating office in Sorong, or send commercial enquiries through the form below.",
    officeTitle: "Sorong Operational Site Office",
    address:
      "Kawasan Industri Pelabuhan Samudera, Jl. Ahmad Yani No. 88, Sorong, Southwest Papua 98412",
    mapLabel: "Sorong Operational Site Map",
    formTitle: "Send a Message",
    fields: {
      name: "Full Name",
      email: "Company / Personal Email",
      subject: "Subject",
      message: "Message",
    },
    submit: "Send Message",
    success: "Message sent successfully. Our team will contact you shortly.",
    sending: "Sending…",
  },
  footer: {
    links: [
      "Privacy Policy",
      "Terms & Conditions",
      "Employee Portal",
      "Investor Relations",
    ],
    rights: "© 2024 Sorong Coal Mining Corporation. All rights reserved.",
    site: "Sorong Operational Site, Southwest Papua, Indonesia",
  },
};

export const COPY: Record<Lang, Copy> = { ID, EN };
export type { Copy };
