import { useMemo, useState, type ReactNode } from "react"

type IconName = "archive" | "arrow-left" | "bell" | "calendar" | "check" | "chevron" | "clock" | "close" | "document" | "eye" | "history" | "home" | "logout" | "menu" | "printer" | "search" | "shield" | "upload" | "user" | "warning" | "zoom-in" | "zoom-out"

type Modal =
  | { type: "verification"; id: string }
  | { type: "rejection"; id: string }
  | { type: "rejection-letter"; id: string; isPreviewDraft?: boolean }
  | { type: "schedule-detail"; id: string }
  | { type: "schedule-letter"; id: string }
  | { type: "follow-up"; id: string }
  | { type: "history"; id: string }
  | null

type UploadedDocument = {
  id: string
  title: string
  shortTitle: string
  fileName: string
  fileSize: string
  uploadedAt: string
  checkIndex: number
  docNumber: string
  issuedBy: string
  summary: string
  fields: Array<[string, string]>
  highlightWarning?: string
}

type ServiceItem = {
  id: string
  kind: string
  applicant: string
  received: string
  verified: string
  due: string
  day: number
  initials: string
  checks: Array<[string, string]>
  firstVerifierNote: string
  applicantDetail: {
    nik: string
    capacity: string
    phone: string
    email: string
    address: string
  }
  wasiatData: {
    aktaNumber: string
    aktaDate: string
    testatorName: string
    testatorStatus: string
    notaryName: string
    notaryRegion: string
    depositoryRef: string
  }
  heirs: Array<{ name: string; relation: string; nik: string }>
  documents: UploadedDocument[]
}

const verificationGuides = [
  "Cocokkan identitas pemohon, nomor permohonan, dan kewenangan pengajuan dengan Surat Permohonan & KTP.",
  "Periksa kesesuaian nama pewasiat, jenis wasiat, nomor akta, dan tanggal akta pada salinan akta wasiat.",
  "Validasi Akta Penyimpanan (Akta van depot / Superscriptie), tanda tangan notaris, dan stempel penyimpanan.",
  "Pastikan data seluruh ahli waris (nama, hubungan hukum, dan NIK) sesuai dengan surat keterangan waris.",
]

const services: ServiceItem[] = [
  {
    id: "WST-2025-04182",
    kind: "Pendaftaran Wasiat Terbuka",
    applicant: "Rama Adiwijaya",
    received: "12 Mei 2025",
    verified: "14 Mei 2025",
    due: "28 Mei 2025",
    day: 4,
    initials: "RA",
    checks: [
      ["Verifikasi Umum Permohonan", "Sesuai"],
      ["Verifikasi Data Wasiat", "Sesuai"],
      [
        "Verifikasi Akta Penyimpanan (Akta van depot/Supersciptie) dari Pemohon",
        "Sesuai",
      ],
      ["Verifikasi Data dan Informasi para Ahli Waris", "Sesuai"],
    ],
    firstVerifierNote:
      "Seluruh berkas permohonan pendaftaran wasiat terbuka telah lengkap dan sesuai dengan isian sistem AHU.",
    applicantDetail: {
      nik: "3174081405850002",
      capacity: "Ahli Waris / Pemohon Utama",
      phone: "0812 3490 8821",
      email: "rama.adiwijaya@mail.id",
      address: "Jl. Kemang Timur No. 48, Jakarta Selatan",
    },
    wasiatData: {
      aktaNumber: "Akta No. 17",
      aktaDate: "18 Februari 2024",
      testatorName: "Alm. Hendro Adiwijaya",
      testatorStatus: "Meninggal Dunia (10 April 2025)",
      notaryName: "Notaris Dr. Kartika Sari, S.H., M.Kn.",
      notaryRegion: "Jl. Wijaya II No. 64, Kebayoran Baru, Jakarta Selatan",
      depositoryRef: "REG-DEP/JKS/2024/0198",
    },
    heirs: [
      { name: "Rama Adiwijaya", relation: "Anak Kandung", nik: "3174081405850002" },
      { name: "Sinta Adiwijaya", relation: "Anak Kandung", nik: "3174085209880005" },
      { name: "Dra. Ratna Kusuma", relation: "Istri", nik: "3174086103600001" },
    ],
    documents: [
      {
        id: "doc-1",
        title: "Surat Permohonan & Identitas Pemohon",
        shortTitle: "01. Surat Permohonan & KTP",
        fileName: "WST-2025-04182_permohonan_ktp.pdf",
        fileSize: "1.42 MB",
        uploadedAt: "12 Mei 2025 · 09:14 WIB",
        checkIndex: 0,
        docNumber: "PMH/WST/2025/04182",
        issuedBy: "Rama Adiwijaya (Pemohon)",
        summary: "Surat permohonan pembukaan/pendaftaran wasiat terbuka bermeterai Rp10.000 beserta salinan KTP pemohon.",
        fields: [
          ["Nama Pemohon", "Rama Adiwijaya"],
          ["NIK Tercantum", "3174081405850002"],
          ["Jenis Permohonan", "Pendaftaran Wasiat Terbuka"],
          ["Alamat Domisili", "Jl. Kemang Timur No. 48, Jakarta Selatan"],
          ["Tanda Tangan & Meterai", "Valid (Meterai Rp10.000)"],
        ],
      },
      {
        id: "doc-2",
        title: "Salinan Akta Wasiat Terbuka",
        shortTitle: "02. Data & Akta Wasiat",
        fileName: "WST-2025-04182_akta_wasiat.pdf",
        fileSize: "2.85 MB",
        uploadedAt: "12 Mei 2025 · 09:15 WIB",
        checkIndex: 1,
        docNumber: "Akta No. 17 / 18 Feb 2024",
        issuedBy: "Notaris Dr. Kartika Sari, S.H., M.Kn.",
        summary: "Salinan resmi Akta Wasiat Terbuka yang dibuat di hadapan Notaris di Jakarta Selatan.",
        fields: [
          ["Nomor Akta Wasiat", "Akta No. 17"],
          ["Tanggal Pembuatan Akta", "18 Februari 2024"],
          ["Nama Pewasiat", "Hendro Adiwijaya"],
          ["Notaris Pembuat", "Dr. Kartika Sari, S.H., M.Kn."],
          ["Alamat Kantor Notaris", "Jl. Wijaya II No. 64, Kebayoran Baru, Jakarta Selatan"],
        ],
      },
      {
        id: "doc-3",
        title: "Akta Penyimpanan (Akta van Depot / Superscriptie)",
        shortTitle: "03. Akta Penyimpanan",
        fileName: "WST-2025-04182_akta_van_depot.pdf",
        fileSize: "1.96 MB",
        uploadedAt: "12 Mei 2025 · 09:16 WIB",
        checkIndex: 2,
        docNumber: "REG-DEP/JKS/2024/0198",
        issuedBy: "Notaris Dr. Kartika Sari, S.H., M.Kn.",
        summary: "Berita acara penyimpanan akta wasiat dengan cap jabatan notaris dan dua orang saksi.",
        fields: [
          ["Nomor Registrasi Penyimpanan", "REG-DEP/JKS/2024/0198"],
          ["Jenis Akta Penyimpanan", "Akta van Depot (Wasiat Terbuka)"],
          ["Stempel & Paraf Notaris", "Tercantum & Jelas"],
          ["Saksi Akta", "2 Orang Saksi Terdaftar"],
        ],
      },
      {
        id: "doc-4",
        title: "Surat Keterangan Waris & Identitas Ahli Waris",
        shortTitle: "04. Data Ahli Waris",
        fileName: "WST-2025-04182_ahli_waris.pdf",
        fileSize: "2.18 MB",
        uploadedAt: "12 Mei 2025 · 09:18 WIB",
        checkIndex: 3,
        docNumber: "SKW/112/IV/2025",
        issuedBy: "Kelurahan Bangka · Jakarta Selatan",
        summary: "Surat Keterangan Ahli Waris dan lampiran KTP/KK ketiga ahli waris.",
        fields: [
          ["Jumlah Ahli Waris", "3 Orang (Istri & 2 Anak Kandung)"],
          ["Ahli Waris 1", "Rama Adiwijaya (3174081405850002)"],
          ["Ahli Waris 2", "Sinta Adiwijaya (3174085209880005)"],
          ["Ahli Waris 3", "Dra. Ratna Kusuma (3174086103600001)"],
        ],
      },
    ],
  },
  {
    id: "WST-2025-04179",
    kind: "Pendaftaran Wasiat Tertutup",
    applicant: "Citra Lestari",
    received: "9 Mei 2025",
    verified: "13 Mei 2025",
    due: "27 Mei 2025",
    day: 9,
    initials: "CL",
    checks: [
      ["Verifikasi Umum Permohonan", "Sesuai"],
      ["Verifikasi Data Wasiat", "Sesuai"],
      [
        "Verifikasi Akta Penyimpanan (Akta van depot/Supersciptie) dari Pemohon",
        "Perlu tinjauan",
      ],
      ["Verifikasi Data dan Informasi para Ahli Waris", "Sesuai"],
    ],
    firstVerifierNote:
      "Tanggal pada Akta Superscriptie perlu dicocokkan ulang oleh Fungsional Muda karena hasil pindai pada bagian segel agak buram.",
    applicantDetail: {
      nik: "3273024408890004",
      capacity: "Kuasa Notaris / Pemohon",
      phone: "0813 2201 7745",
      email: "citra.lestari@notariat.id",
      address: "Jl. Dago Pakar Barat No. 12, Kota Bandung",
    },
    wasiatData: {
      aktaNumber: "Akta No. 09",
      aktaDate: "04 November 2023",
      testatorName: "Alm. Ir. Baskoro Wibowo",
      testatorStatus: "Meninggal Dunia (02 April 2025)",
      notaryName: "Notaris H. Gunawan Wijaya, S.H., Sp.N.",
      notaryRegion: "Jl. Ir. H. Juanda No. 108, Coblong, Kota Bandung",
      depositoryRef: "REG-SUP/BDG/2023/0044",
    },
    heirs: [
      { name: "Nadine Wibowo", relation: "Anak Kandung", nik: "3273026801940003" },
      { name: "Bagas Wibowo", relation: "Anak Kandung", nik: "3273021907970001" },
    ],
    documents: [
      {
        id: "doc-1",
        title: "Surat Permohonan & Identitas Kuasa Pemohon",
        shortTitle: "01. Surat Permohonan & KTP",
        fileName: "WST-2025-04179_permohonan.pdf",
        fileSize: "1.18 MB",
        uploadedAt: "9 Mei 2025 · 11:02 WIB",
        checkIndex: 0,
        docNumber: "PMH/WST/2025/04179",
        issuedBy: "Citra Lestari (Kuasa Pemohon)",
        summary: "Surat permohonan pembukaan wasiat tertutup beserta surat tugas dari Kantor Notaris.",
        fields: [
          ["Nama Pemohon", "Citra Lestari"],
          ["NIK Tercantum", "3273024408890004"],
          ["Jenis Permohonan", "Pendaftaran Wasiat Tertutup"],
          ["Kapasitas", "Kuasa Notaris Pembuat Akta"],
        ],
      },
      {
        id: "doc-2",
        title: "Sampul & Informasi Wasiat Tertutup",
        shortTitle: "02. Data Wasiat Tertutup",
        fileName: "WST-2025-04179_data_wasiat.pdf",
        fileSize: "1.74 MB",
        uploadedAt: "9 Mei 2025 · 11:03 WIB",
        checkIndex: 1,
        docNumber: "Akta No. 09 / 04 Nov 2023",
        issuedBy: "Notaris H. Gunawan Wijaya, S.H., Sp.N.",
        summary: "Keterangan registrasi wasiat tertutup dan fotokopi akta kematian pewasiat.",
        fields: [
          ["Nomor Akta", "Akta No. 09"],
          ["Tanggal Akta", "04 November 2023"],
          ["Nama Pewasiat", "Ir. Baskoro Wibowo"],
          ["Akta Kematian", "No. 3273-KM-14042025-0019"],
        ],
      },
      {
        id: "doc-3",
        title: "Akta Superscriptie (Penyimpanan Wasiat Tertutup)",
        shortTitle: "03. Akta Superscriptie",
        fileName: "WST-2025-04179_superscriptie.pdf",
        fileSize: "3.10 MB",
        uploadedAt: "9 Mei 2025 · 11:05 WIB",
        checkIndex: 2,
        docNumber: "REG-SUP/BDG/2023/0044",
        issuedBy: "Notaris H. Gunawan Wijaya, S.H., Sp.N.",
        summary: "Pindaian sampul wasiat tertutup dengan tulisan superskripsi dan segel lak notaris.",
        fields: [
          ["Nomor Superscriptie", "REG-SUP/BDG/2023/0044"],
          ["Tanggal Tertulis pada Sampul", "04 November 2023 (Cetakan agak pudar)"],
          ["Kondisi Segel Lak", "Utuh, perlu verifikasi visual"],
          ["Saksi Penyerahan", "2 Orang Saksi"],
        ],
        highlightWarning:
          "Fungsional Pertama menandai poin ini 'Perlu tinjauan': angka tanggal di sudut kanan akta superscriptie terlihat buram pada hasil pindai.",
      },
      {
        id: "doc-4",
        title: "Daftar & Identitas Para Ahli Waris",
        shortTitle: "04. Data Ahli Waris",
        fileName: "WST-2025-04179_ahli_waris.pdf",
        fileSize: "1.65 MB",
        uploadedAt: "9 Mei 2025 · 11:07 WIB",
        checkIndex: 3,
        docNumber: "SKW/089/IV/2025",
        issuedBy: "Kecamatan Coblong · Kota Bandung",
        summary: "Surat keterangan waris beserta salinan KTP kedua ahli waris.",
        fields: [
          ["Jumlah Ahli Waris", "2 Orang (Anak Kandung)"],
          ["Ahli Waris 1", "Nadine Wibowo (3273026801940003)"],
          ["Ahli Waris 2", "Bagas Wibowo (3273021907970001)"],
        ],
      },
    ],
  },
  {
    id: "WST-2025-04165",
    kind: "Permohonan Salinan Wasiat",
    applicant: "Budi Santoso",
    received: "6 Mei 2025",
    verified: "8 Mei 2025",
    due: "22 Mei 2025",
    day: 13,
    initials: "BS",
    checks: [
      ["Verifikasi Umum Permohonan", "Sesuai"],
      ["Verifikasi Data Wasiat", "Sesuai"],
      [
        "Verifikasi Akta Penyimpanan (Akta van depot/Supersciptie) dari Pemohon",
        "Sesuai",
      ],
      ["Verifikasi Data dan Informasi para Ahli Waris", "Sesuai"],
    ],
    firstVerifierNote:
      "Permohonan salinan wasiat memenuhi persyaratan administratif. Batas SLA mendekati jatuh tempo, mohon segera ditindaklanjuti.",
    applicantDetail: {
      nik: "3578041203780009",
      capacity: "Ahli Waris Langsung",
      phone: "0811 3342 9901",
      email: "budi.santoso78@gmail.com",
      address: "Jl. Darmo Permai Selatan No. 27, Surabaya",
    },
    wasiatData: {
      aktaNumber: "Akta No. 31",
      aktaDate: "22 Juli 2022",
      testatorName: "Alm. Sugeng Santoso",
      testatorStatus: "Meninggal Dunia (19 Maret 2025)",
      notaryName: "Notaris Meilani Tanoto, S.H., M.Kn.",
      notaryRegion: "Jl. Mayjen Sungkono No. 72, Dukuh Pakis, Kota Surabaya",
      depositoryRef: "REG-DEP/SBY/2022/0312",
    },
    heirs: [
      { name: "Budi Santoso", relation: "Anak Kandung", nik: "3578041203780009" },
      { name: "Yanti Santoso", relation: "Anak Kandung", nik: "3578045506820007" },
    ],
    documents: [
      {
        id: "doc-1",
        title: "Surat Permohonan Salinan Wasiat & KTP",
        shortTitle: "01. Permohonan & KTP",
        fileName: "WST-2025-04165_permohonan.pdf",
        fileSize: "1.05 MB",
        uploadedAt: "6 Mei 2025 · 14:21 WIB",
        checkIndex: 0,
        docNumber: "PMH/WST/2025/04165",
        issuedBy: "Budi Santoso",
        summary: "Surat permohonan penerbitan salinan resmi akta wasiat yang telah terdaftar di Daftar Pusat Wasiat.",
        fields: [
          ["Nama Pemohon", "Budi Santoso"],
          ["NIK Tercantum", "3578041203780009"],
          ["Jenis Permohonan", "Permohonan Salinan Wasiat"],
          ["Tujuan Permohonan", "Pengurusan Penetapan Waris"],
        ],
      },
      {
        id: "doc-2",
        title: "Bukti Registrasi Daftar Pusat Wasiat",
        shortTitle: "02. Data Wasiat Terdaftar",
        fileName: "WST-2025-04165_registrasi_wasiat.pdf",
        fileSize: "1.52 MB",
        uploadedAt: "6 Mei 2025 · 14:22 WIB",
        checkIndex: 1,
        docNumber: "Akta No. 31 / 22 Jul 2022",
        issuedBy: "Notaris Meilani Tanoto, S.H., M.Kn.",
        summary: "Salinan bukti laporan wasiat dan akta kematian pewasiat.",
        fields: [
          ["Nomor Akta", "Akta No. 31"],
          ["Tanggal Akta", "22 Juli 2022"],
          ["Pewasiat", "Sugeng Santoso"],
          ["Notaris", "Meilani Tanoto, S.H., M.Kn."],
        ],
      },
      {
        id: "doc-3",
        title: "Akta Penyimpanan / Berita Acara",
        shortTitle: "03. Akta Penyimpanan",
        fileName: "WST-2025-04165_akta_penyimpanan.pdf",
        fileSize: "1.88 MB",
        uploadedAt: "6 Mei 2025 · 14:24 WIB",
        checkIndex: 2,
        docNumber: "REG-DEP/SBY/2022/0312",
        issuedBy: "Notaris Meilani Tanoto, S.H., M.Kn.",
        summary: "Salinan akta penyimpanan dari notaris wilayah Kota Surabaya.",
        fields: [
          ["Nomor Penyimpanan", "REG-DEP/SBY/2022/0312"],
          ["Kelengkapan Tanda Tangan", "Lengkap & Terbaca Jelas"],
          ["Alamat Kantor Notaris", "Jl. Mayjen Sungkono No. 72, Dukuh Pakis, Kota Surabaya"],
        ],
      },
      {
        id: "doc-4",
        title: "Keterangan Hubungan Ahli Waris",
        shortTitle: "04. Data Ahli Waris",
        fileName: "WST-2025-04165_ahli_waris.pdf",
        fileSize: "1.39 MB",
        uploadedAt: "6 Mei 2025 · 14:25 WIB",
        checkIndex: 3,
        docNumber: "SKW/045/III/2025",
        issuedBy: "Kelurahan Dukuh Pakis · Surabaya",
        summary: "Surat keterangan ahli waris dan kartu keluarga pewaris.",
        fields: [
          ["Jumlah Ahli Waris", "2 Orang"],
          ["Ahli Waris 1", "Budi Santoso (3578041203780009)"],
          ["Ahli Waris 2", "Yanti Santoso (3578045506820007)"],
        ],
      },
    ],
  },
  {
    id: "WST-2025-04151",
    kind: "Pendaftaran Wasiat Terbuka",
    applicant: "Nadia Permatasari",
    received: "5 Mei 2025",
    verified: "7 Mei 2025",
    due: "21 Mei 2025",
    day: 14,
    initials: "NP",
    checks: [
      ["Verifikasi Umum Permohonan", "Sesuai"],
      ["Verifikasi Data Wasiat", "Sesuai"],
      [
        "Verifikasi Akta Penyimpanan (Akta van depot/Supersciptie) dari Pemohon",
        "Sesuai",
      ],
      ["Verifikasi Data dan Informasi para Ahli Waris", "Perlu tinjauan"],
    ],
    firstVerifierNote:
      "Terdapat perbedaan penulisan ejaan nama salah satu ahli waris antara form input dan dokumen Keterangan Waris. Mohon keputusan Fungsional Muda.",
    applicantDetail: {
      nik: "3171036211910006",
      capacity: "Ahli Waris / Pemohon Utama",
      phone: "0815 8891 4402",
      email: "nadia.permatasari@mail.co.id",
      address: "Jl. Menteng Raya No. 19, Jakarta Pusat",
    },
    wasiatData: {
      aktaNumber: "Akta No. 05",
      aktaDate: "11 Januari 2024",
      testatorName: "Alm. R. Suryo Permono",
      testatorStatus: "Meninggal Dunia (28 Maret 2025)",
      notaryName: "Notaris Agus Salim, S.H., M.Kn.",
      notaryRegion: "Jl. HOS Cokroaminoto No. 51, Menteng, Jakarta Pusat",
      depositoryRef: "REG-DEP/JKP/2024/0081",
    },
    heirs: [
      { name: "Nadia Permatasari", relation: "Anak Kandung", nik: "3171036211910006" },
      { name: "Rizky Permana", relation: "Anak Kandung", nik: "3171031108950004" },
    ],
    documents: [
      {
        id: "doc-1",
        title: "Surat Permohonan & Identitas Pemohon",
        shortTitle: "01. Surat Permohonan & KTP",
        fileName: "WST-2025-04151_permohonan.pdf",
        fileSize: "1.27 MB",
        uploadedAt: "5 Mei 2025 · 10:08 WIB",
        checkIndex: 0,
        docNumber: "PMH/WST/2025/04151",
        issuedBy: "Nadia Permatasari",
        summary: "Surat permohonan pendaftaran wasiat terbuka beserta KTP pemohon.",
        fields: [
          ["Nama Pemohon", "Nadia Permatasari"],
          ["NIK Tercantum", "3171036211910006"],
          ["Jenis Layanan", "Pendaftaran Wasiat Terbuka"],
        ],
      },
      {
        id: "doc-2",
        title: "Salinan Akta Wasiat Terbuka",
        shortTitle: "02. Data & Akta Wasiat",
        fileName: "WST-2025-04151_akta_wasiat.pdf",
        fileSize: "2.41 MB",
        uploadedAt: "5 Mei 2025 · 10:09 WIB",
        checkIndex: 1,
        docNumber: "Akta No. 05 / 11 Jan 2024",
        issuedBy: "Notaris Agus Salim, S.H., M.Kn.",
        summary: "Salinan Akta Wasiat Terbuka lengkap dengan tanda tangan penghadap dan saksi.",
        fields: [
          ["Nomor Akta", "Akta No. 05"],
          ["Tanggal Akta", "11 Januari 2024"],
          ["Nama Pewasiat", "R. Suryo Permono"],
          ["Notaris", "Agus Salim, S.H., M.Kn."],
        ],
      },
      {
        id: "doc-3",
        title: "Akta Penyimpanan (Akta van Depot)",
        shortTitle: "03. Akta Penyimpanan",
        fileName: "WST-2025-04151_akta_depot.pdf",
        fileSize: "1.73 MB",
        uploadedAt: "5 Mei 2025 · 10:11 WIB",
        checkIndex: 2,
        docNumber: "REG-DEP/JKP/2024/0081",
        issuedBy: "Notaris Agus Salim, S.H., M.Kn.",
        summary: "Akta penyimpanan wasiat terbuka terverifikasi sesuai.",
        fields: [
          ["Nomor Penyimpanan", "REG-DEP/JKP/2024/0081"],
          ["Status Penyimpanan", "Sah & Terdaftar"],
        ],
      },
      {
        id: "doc-4",
        title: "Dokumen Data & Identitas Ahli Waris",
        shortTitle: "04. Data Ahli Waris",
        fileName: "WST-2025-04151_ahli_waris.pdf",
        fileSize: "2.05 MB",
        uploadedAt: "5 Mei 2025 · 10:13 WIB",
        checkIndex: 3,
        docNumber: "SKW/031/IV/2025",
        issuedBy: "Kelurahan Gondangdia · Jakarta Pusat",
        summary: "Surat Keterangan Waris dan lampiran identitas para ahli waris.",
        fields: [
          ["Ahli Waris 1", "Nadia Permatasari (3171036211910006)"],
          ["Ahli Waris 2 (pada SKW)", "Rizki Permana (3171031108950004)"],
          ["Input Sistem Pemohon", "Rizky Permana (Perbedaan 1 huruf: i / y)"],
        ],
        highlightWarning:
          "Fungsional Pertama menandai poin ini 'Perlu tinjauan': pada dokumen SKW tertulis 'Rizki Permana', sedangkan pada input pemohon tertulis 'Rizky Permana'.",
      },
    ],
  },
]

const scheduled = [
  {
    id: "WST-2025-04098",
    serviceNumber: "Pembukaan Wasiat-00001/XII/2026",
    kind: "Pembukaan Wasiat Tertutup/Rahasia",
    applicant: "Suryadi, S.H., M.Kn.",
    received: "14 Mei 2025",
    testatorName: "Alm. Drs. Bambang Mahendra",
    notaryOffice: "Jl. Raya Darmo No. 112, Kec. Wonokromo, Kota Surabaya",
    due: "23 Mei 2025",
    day: 12,
    schedule: "Selasa, 20 Mei 2025",
    time: "10.00 WIB",
    phone: "0812 8876 2104",
    status: "Menunggu persetujuan",
    heirs: [
      { name: "Dimas Mahendra", relation: "Anak", identity: "3174••••2104" },
      { name: "Laras Mahendra", relation: "Anak", identity: "3174••••8831" },
      {
        name: "Ratna Puspitasari",
        relation: "Istri",
        identity: "3174••••1047",
      },
    ],
  },
  {
    id: "WST-2025-04081",
    serviceNumber: "Pembukaan Wasiat-00002/XII/2026",
    kind: "Pembukaan Wasiat Tertutup/Rahasia",
    applicant: "Ratna Dewi, S.H., M.Kn.",
    received: "16 Mei 2025",
    testatorName: "Alm. Ir. Haryanto Kusuma",
    notaryOffice: "Jl. Pemuda No. 45, Kec. Genteng, Kota Surabaya",
    due: "27 Mei 2025",
    day: 8,
    schedule: "Kamis, 22 Mei 2025",
    time: "13.30 WIB",
    phone: "0813 9012 4765",
    status: "Menunggu persetujuan",
    heirs: [
      {
        name: "Bambang Kusuma",
        relation: "Saudara Kandung",
        identity: "3273••••9102",
      },
      { name: "Sari Wulandari", relation: "Anak", identity: "3273••••4765" },
      {
        name: "Hj. Kartini Kusuma",
        relation: "Orang Tua",
        identity: "3273••••1120",
      },
      { name: "Rendi Kurniawan", relation: "Anak", identity: "3273••••3028" },
    ],
  },
  {
    id: "WST-2025-04072",
    serviceNumber: "Pembukaan Wasiat-00003/XII/2026",
    kind: "Pembukaan Wasiat Tertutup/Rahasia",
    applicant: "Ahmad Fauzi, S.H., Sp.N.",
    received: "18 Mei 2025",
    testatorName: "Alm. H. Sutrisno Nugraha",
    notaryOffice: "Jl. Ahmad Yani No. 88, Kec. Waru, Kabupaten Sidoarjo",
    due: "29 Mei 2025",
    day: 5,
    schedule: "Senin, 26 Mei 2025",
    time: "09.00 WIB",
    phone: "0857 1120 8843",
    status: "Menunggu persetujuan",
    heirs: [
      { name: "Fajar Nugraha", relation: "Anak", identity: "3175••••8843" },
      { name: "Nina Nugraha", relation: "Istri", identity: "3175••••6672" },
      { name: "Raka Nugraha", relation: "Anak", identity: "3175••••1190" },
    ],
  },
]

type DelegatePerson = {
  id: string
  name: string
  nik: string
  birthPlaceDate: string
  gender: string
  citizenship: string
  address: string
  occupation: string
  role: string
}

const pemberiKuasa = {
  name: "Hendra Andy Satya Gurning",
  nik: "3276112905750001",
  birthPlaceDate: "Medan, 29-05-1975",
  gender: "Laki-laki",
  citizenship: "Indonesia",
  address: "Taman Serua Blok D2 No. 3, Bojongsari, Kota Depok",
  occupation: "PNS",
  role: "Kepala Balai Harta Peninggalan Surabaya",
}

const delegates: DelegatePerson[] = [
  {
    id: "199108152015031002",
    name: "Yaffed Septian Bernada",
    nik: "3515181508910003",
    birthPlaceDate: "Surabaya, 15-08-1991",
    gender: "Laki-laki",
    citizenship: "Indonesia",
    address: "Jl. Raya Waru Permai Blok C-14, Waru, Sidoarjo",
    occupation: "PNS",
    role: "Kurator Keperdataan Ahli Muda",
  },
  {
    id: "198705122010011004",
    name: "Andi Pratama, S.H.",
    nik: "3578041205870001",
    birthPlaceDate: "Sidoarjo, 12-05-1987",
    gender: "Laki-laki",
    citizenship: "Indonesia",
    address: "Perum Puri Indah Blok AB-08, Sidoarjo",
    occupation: "PNS",
    role: "Penata Tk. I / Fungsional Muda",
  },
  {
    id: "199003242014022006",
    name: "Rina Kusumawardani, S.H., M.H.",
    nik: "3578106403900002",
    birthPlaceDate: "Malang, 24-03-1990",
    gender: "Perempuan",
    citizenship: "Indonesia",
    address: "Jl. Ketintang Baru IV No. 22, Surabaya",
    occupation: "PNS",
    role: "Penata / Analis Hukum Ahli Muda",
  },
  {
    id: "198811082012011003",
    name: "Bagus Setiawan, S.H.",
    nik: "3515070811880004",
    birthPlaceDate: "Surabaya, 08-11-1988",
    gender: "Laki-laki",
    citizenship: "Indonesia",
    address: "Jl. Taman Pinang Indah Blok E-11, Sidoarjo",
    occupation: "PNS",
    role: "Penata / Fungsional Pertama",
  },
  {
    id: "199205172018012002",
    name: "Dewi Anggraini, S.H.",
    nik: "3578085705920005",
    birthPlaceDate: "Gresik, 17-05-1992",
    gender: "Perempuan",
    citizenship: "Indonesia",
    address: "Jl. Gayungsari Timur III No. 9, Surabaya",
    occupation: "PNS",
    role: "Penata Muda Tk. I / Analis Hukum",
  },
]

const history = [
  {
    id: "WST-2025-03984",
    kind: "Pendaftaran Wasiat Terbuka",
    received: "21 Apr 2025",
    verified: "23 Apr 2025",
    due: "8 Mei 2025",
    result: "Disetujui",
    attendance: "Konsep daftar hadir pembukaan wasiat",
    power: "Surat kuasa tidak diperlukan",
  },
  {
    id: "WST-2025-03962",
    kind: "Pendaftaran Wasiat Tertutup",
    received: "17 Apr 2025",
    verified: "21 Apr 2025",
    due: "6 Mei 2025",
    result: "Disetujui",
    attendance: "Konsep daftar hadir pembukaan wasiat",
    power: "Surat kuasa terverifikasi",
  },
  {
    id: "WST-2025-03931",
    kind: "Permohonan Salinan Wasiat",
    received: "11 Apr 2025",
    verified: "15 Apr 2025",
    due: "30 Apr 2025",
    result: "Ditolak",
    attendance: "Tidak diperlukan",
    power: "Dokumen perbaikan tidak dilengkapi",
  },
  {
    id: "WST-2025-03904",
    kind: "Pendaftaran Wasiat Terbuka",
    received: "7 Apr 2025",
    verified: "9 Apr 2025",
    due: "24 Apr 2025",
    result: "Disetujui",
    attendance: "Konsep daftar hadir pembukaan wasiat",
    power: "Surat kuasa tidak diperlukan",
  },
]

function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName
  size?: number
  className?: string
}) {
  const paths: Record<IconName, ReactNode> = {
    archive: (
      <>
        <path d="M4 7h16v13H4z" />
        <path d="M3 3h18v4H3zM9 11h6" />
      </>
    ),
    "arrow-left": <path d="m15 18-6-6 6-6" />,
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    close: <path d="M6 6l12 12M18 6 6 18" />,
    document: (
      <>
        <path d="M6 2h9l4 4v16H6z" />
        <path d="M14 2v5h5M9 12h6M9 16h6" />
      </>
    ),
    eye: (
      <>
        <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    history: (
      <>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5M12 7v5l3 2" />
      </>
    ),
    home: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v11h14V10M9 21v-7h6v7" />
      </>
    ),
    logout: (
      <>
        <path d="M10 4H5v16h5M14 8l4 4-4 4M9 12h9" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    printer: (
      <>
        <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <path d="M6 14h12v7H6zM18 12h.01" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    shield: (
      <>
        <path d="M12 2 4.5 5v6c0 5 3.2 8.7 7.5 11 4.3-2.3 7.5-6 7.5-11V5z" />
        <path d="m9 12 2 2 4-5" />
      </>
    ),
    upload: (
      <>
        <path d="M12 16V4M7 9l5-5 5 5" />
        <path d="M5 14v6h14v-6" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
      </>
    ),
    warning: (
      <>
        <path d="M12 3 2.5 20h19z" />
        <path d="M12 9v4M12 17h.01" />
      </>
    ),
    "zoom-in": (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
      </>
    ),
    "zoom-out": (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5M8 11h6" />
      </>
    ),
  }
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

function Sla({ day }: { day: number }) {
  const tone = day <= 7 ? "green" : day <= 11 ? "yellow" : "red"
  const remaining = Math.max(14 - day, 0)
  return (
    <div className="sla">
      <span className={`sla-dot ${tone}`} />
      <div>
        <strong>{remaining} hari tersisa</strong>
        <small>Hari ke-{day} dari 14</small>
      </div>
    </div>
  )
}

function ModalShell({
  title,
  subtitle,
  onClose,
  children,
  wide = false,
}: {
  title: string
  subtitle?: string
  onClose: () => void
  children: ReactNode
  wide?: boolean
}) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <section
        className={`modal-card ${wide ? "wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="modal-head">
          <div>
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Tutup">
            <Icon name="close" />
          </button>
        </div>
        {children}
      </section>
    </div>
  )
}

function openPrintDocument(title: string, content: string) {
  const printWindow = window.open("", "_blank", "width=900,height=700")
  if (!printWindow) return false

  printWindow.document.write(`<!doctype html>
    <html lang="id">
      <head>
        <meta charset="utf-8" />
        <title>${title}</title>
        <style>
          @page { size: A4; margin: 20mm; }
          * { box-sizing: border-box; }
          body { margin: 0; color: #111827; font: 12px Arial, sans-serif; line-height: 1.55; }
          .letterhead { display: flex; align-items: center; gap: 16px; padding-bottom: 14px; border-bottom: 3px double #111827; }
          .mark { width: 58px; height: 58px; display: grid; place-items: center; border: 2px solid #0f766e; border-radius: 50%; color: #0f766e; font-size: 10px; font-weight: 700; text-align: center; }
          .sk-crest-img { width: 66px; height: 74px; object-fit: contain; display: block; }
          .letterhead h1 { margin: 0; font-size: 16px; text-transform: uppercase; letter-spacing: .4px; }
          .letterhead p { margin: 2px 0 0; font-size: 10px; }
          .document-title { margin: 28px 0 4px; text-align: center; font-size: 15px; text-decoration: underline; text-transform: uppercase; }
          .document-number { margin: 0 0 24px; text-align: center; }
          table { width: 100%; border-collapse: collapse; }
          .details td { padding: 5px 8px; vertical-align: top; }
          .details td:first-child { width: 190px; color: #475467; }
          .decision { margin: 22px 0; padding: 16px; border: 1px solid #98a2b3; }
          .decision h3 { margin: 0 0 12px; font-size: 12px; text-transform: uppercase; }
          .checkline { margin: 9px 0; }
          .box { display: inline-block; width: 14px; height: 14px; margin-right: 7px; border: 1px solid #111827; text-align: center; line-height: 12px; }
          .assignment { margin-top: 20px; }
          .assignment th, .assignment td { padding: 8px; border: 1px solid #667085; text-align: left; }
          .assignment th { background: #f2f4f7; }
          .signature { width: 260px; margin: 45px 0 0 auto; text-align: center; }
          .signature-space { height: 70px; }
          .muted { color: #667085; font-size: 10px; }
          .footer { position: fixed; bottom: 0; left: 0; right: 0; padding-top: 8px; border-top: 1px solid #d0d5dd; color: #667085; font-size: 9px; }
          @media print { button { display: none; } }
        </style>
      </head>
      <body>${content}<script>window.onload = () => { window.print() }<\/script></body>
    </html>`)
  printWindow.document.close()
  return true
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

function formatLinesToHtmlList(text: string) {
  const lines = text
    .split("\n")
    .map((line) => line.replace(/^[-•]\s*/, "").trim())
    .filter(Boolean)
  if (lines.length === 0) return "<p>-</p>"
  return `<ol class="letter-list">${lines
    .map((line) => `<li>${escapeHtml(line)}</li>`)
    .join("")}</ol>`
}

type RejectionLetterRecord = {
  letterNumber: string
  date: string
  reason: string
  repair: string
  verifier: string
}

function buildRejectionLetterHtml(
  item: ServiceItem,
  record: RejectionLetterRecord,
) {
  return `
    <div class="card-subject">
      <span>Subjek Email</span>
      <strong>[WASIATAHU] Perbaikan Diperlukan – Permohonan ${escapeHtml(item.id)}</strong>
    </div>
    <article class="digital-card">
      <header class="card-head">
        <div>
          <div class="card-brand">WASIAT<span>AHU</span> · Direktorat Perdata, Ditjen AHU</div>
          <p class="card-sub">Bukti Pemberitahuan Hasil Verifikasi Lanjutan</p>
        </div>
        <span class="card-status">DITOLAK SEMENTARA · PERLU PERBAIKAN</span>
      </header>
      <div class="card-body">
        <p class="card-greeting">Halo <strong>${escapeHtml(item.applicant)}</strong>,</p>
        <p class="card-intro">Permohonan layanan wasiat Anda telah diperiksa oleh <strong>Fungsional Muda</strong> dan saat ini memerlukan perbaikan sebelum dapat dilanjutkan.</p>
        <table class="card-table">
          <tr><td>Nomor Layanan</td><td><strong>${escapeHtml(item.id)}</strong></td></tr>
          <tr><td>Jenis Layanan</td><td>${escapeHtml(item.kind)}</td></tr>
          <tr><td>Tanggal Masuk</td><td>${escapeHtml(item.received)}</td></tr>
          <tr><td>Tanggal Pemeriksaan</td><td>${escapeHtml(record.date)} (oleh ${escapeHtml(record.verifier)} – Fungsional Muda)</td></tr>
          <tr><td>Batas Akhir SLA</td><td><strong>${escapeHtml(item.due)}</strong></td></tr>
        </table>
        <section class="card-section reason">
          <h3>Alasan Penolakan (Hasil Verifikasi)</h3>
          ${formatLinesToHtmlList(record.reason)}
        </section>
        <section class="card-section repair">
          <h3>Petunjuk Perbaikan yang Diperlukan</h3>
          ${formatLinesToHtmlList(record.repair)}
        </section>
        <div class="card-cta">
          <span class="cta-pill">Lihat Progres &amp; Perbaiki di Aplikasi PanduBHP →</span>
          <small>Tautan portal layanan PanduBHP disisipkan pada notifikasi email pemohon.</small>
        </div>
      </div>
      <footer class="card-foot">
        Harap segera melengkapi perbaikan sebelum <strong>${escapeHtml(item.due)}</strong> agar layanan dapat diproses kembali. Pesan ini merupakan bukti pemberitahuan resmi otomatis dari Sistem WASIATAHU.
      </footer>
    </article>
  `
}

function printRawHtmlInFrame(html: string) {
  const iframe = document.createElement("iframe")
  iframe.style.position = "fixed"
  iframe.style.right = "0"
  iframe.style.bottom = "0"
  iframe.style.width = "0"
  iframe.style.height = "0"
  iframe.style.border = "0"
  iframe.setAttribute("aria-hidden", "true")
  document.body.appendChild(iframe)

  const doc = iframe.contentWindow?.document
  if (!doc || !iframe.contentWindow) {
    document.body.removeChild(iframe)
    return false
  }
  doc.open()
  doc.write(html)
  doc.close()

  const triggerPrint = () => {
    iframe.contentWindow?.focus()
    iframe.contentWindow?.print()
    window.setTimeout(() => {
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe)
      }
    }, 1500)
  }

  const images = Array.from(doc.images)
  const pending = images.filter((img) => !img.complete)
  if (pending.length === 0) {
    window.setTimeout(triggerPrint, 150)
  } else {
    let settled = false
    const done = () => {
      if (settled) return
      settled = true
      window.setTimeout(triggerPrint, 100)
    }
    let remaining = pending.length
    pending.forEach((img) => {
      const onFinish = () => {
        remaining -= 1
        if (remaining <= 0) done()
      }
      img.addEventListener("load", onFinish, { once: true })
      img.addEventListener("error", onFinish, { once: true })
    })
    window.setTimeout(done, 1200)
  }
  return true
}

function printLetterInFrame(title: string, content: string) {
  const html = `<!doctype html>
    <html lang="id">
      <head>
        <meta charset="utf-8" />
        <title>${escapeHtml(title)}</title>
        <style>
          @page { size: A4; margin: 16mm; }
          * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          body { margin: 0; color: #1d2939; font: 12px/1.55 Arial, sans-serif; background: #fff; }
          .card-subject { margin-bottom: 12px; padding: 10px 14px; border: 1px solid #d0d5dd; border-radius: 8px; background: #f9fafb; font-size: 11px; }
          .card-subject span { display: block; color: #667085; font-size: 9px; text-transform: uppercase; letter-spacing: .5px; }
          .digital-card { border: 1px solid #d0d5dd; border-radius: 10px; overflow: hidden; }
          .card-head { padding: 16px 20px; display: flex; align-items: center; justify-content: space-between; gap: 12px; background: #082f49; color: #fff; }
          .card-brand { font-size: 14px; font-weight: 700; }
          .card-brand span { color: #5eead4; }
          .card-sub { margin: 3px 0 0; color: #a8c3d1; font-size: 10px; }
          .card-status { padding: 5px 10px; border-radius: 999px; background: #fef3f2; color: #b42318; font-size: 9px; font-weight: 700; white-space: nowrap; }
          .card-body { padding: 20px; }
          .card-greeting { margin: 0 0 6px; font-size: 12.5px; }
          .card-intro { margin: 0 0 14px; color: #475467; font-size: 11px; }
          .card-table { width: 100%; border-collapse: collapse; border: 1px solid #eaecf0; margin-bottom: 14px; }
          .card-table td { padding: 7px 10px; border-bottom: 1px solid #eaecf0; font-size: 11px; vertical-align: top; }
          .card-table tr:last-child td { border-bottom: 0; }
          .card-table td:first-child { width: 170px; background: #f9fafb; color: #475467; font-weight: 600; }
          .card-section { margin: 12px 0; padding: 12px 14px; border-radius: 8px; }
          .card-section.reason { background: #fef3f2; border: 1px solid #fecdca; }
          .card-section.repair { background: #f0fdfa; border: 1px solid #99f6e4; }
          .card-section h3 { margin: 0 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: .3px; }
          .card-section.reason h3 { color: #b42318; }
          .card-section.repair h3 { color: #0f766e; }
          .letter-list { margin: 0; padding-left: 18px; font-size: 11px; }
          .letter-list li { margin: 3px 0; }
          .card-cta { margin-top: 16px; padding: 14px; border: 1px dashed #cbd5e1; border-radius: 8px; text-align: center; background: #f8fafc; }
          .cta-pill { display: inline-block; padding: 8px 16px; border-radius: 7px; background: #0f766e; color: #fff; font-size: 11px; font-weight: 700; }
          .card-cta small { display: block; margin-top: 6px; color: #667085; font-size: 9.5px; }
          .card-foot { padding: 12px 20px; border-top: 1px solid #eaecf0; background: #f9fafb; color: #475467; font-size: 10px; line-height: 1.5; }
        </style>
      </head>
      <body>${content}</body>
    </html>`

  return printRawHtmlInFrame(html)
}

function buildScheduleApprovalHtml(item: {
  id: string
  serviceNumber?: string
  applicant: string
  phone: string
  schedule: string
  time: string
  due: string
}) {
  return `
    <div class="sa-doc">
      <header class="sa-header">
        <div>PERSETUJUAN JADWAL</div>
        <div>PEMBUKAAN DAN PEMBACAAN WASIAT TERTUTUP/RAHASIA</div>
        <div>No Layanan: ${escapeHtml(item.serviceNumber ?? item.id)}</div>
      </header>

      <div class="sa-recipient">
        <div>Kepada Yth.</div>
        <div><strong>Kepala BHP Surabaya</strong></div>
        <div>di Tempat</div>
      </div>

      <p class="sa-intro">
        Disampaikan pengajuan jadwal pembukaan dan pembacaan wasiat tertutup/rahasia dari pemohon untuk mendapatkan persetujuan dan perintah lebih lanjut, dengan rincian:
      </p>

      <table class="sa-details">
        <tr>
          <td>Nama pemohon</td>
          <td>:${escapeHtml(item.applicant)}</td>
        </tr>
        <tr>
          <td>Nomor telepon</td>
          <td>:${escapeHtml(item.phone)}</td>
        </tr>
        <tr>
          <td>Jadwal yang diajukan</td>
          <td>:${escapeHtml(item.schedule)}, ${escapeHtml(item.time)}</td>
        </tr>
        <tr>
          <td>Batas akhir SLA</td>
          <td>:${escapeHtml(item.due)}</td>
        </tr>
      </table>

      <div class="sa-section-title">PERSETUJUAN / PENJADWALAN ULANG</div>

      <div class="sa-dashed-box">
        <div class="sa-checkline">
          <span class="sa-checkbox"></span>
          <span>Jadwal disetujui</span>
        </div>
        <div class="sa-checkline">
          <span class="sa-checkbox"></span>
          <span>Jadwal ulang secara manual setelah menghubungi pemohon</span>
        </div>
        <div class="sa-subline">Tanggal yang diajukan: ........................................</div>
        <div class="sa-note-block">
          <div>Catatan <em>(coret salah satu)</em>:</div>
          <div>Dihadiri langsung</div>
          <div>Diwakilkan</div>
        </div>
      </div>

      <div class="sa-power-heading">Perintah Penunjukan <strong>Kuasa</strong></div>
      <p class="sa-power-intro">
        Apabila pembukaan dan pembacaan wasiat tertutup/rahasia diwakilkan, Kepala BHP Surabaya wajib menunjuk pegawai untuk bertindak sebagai kuasa dalam pelaksanaan pembukaan dan pembacaan wasiat tersebut di atas, yaitu:
      </p>

      <table class="sa-power-table">
        <thead>
          <tr>
            <th style="width: 48px;">No.</th>
            <th>Nama</th>
            <th style="width: 44%;">Jabatan</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="sa-center">1</td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td class="sa-center">2</td>
            <td></td>
            <td></td>
          </tr>
          <tr>
            <td colspan="3" class="sa-table-note">
              <strong>Catatan:</strong><br />
              <em>Apabila disaat yang bersamaan, pegawai di nomor 1 berhalangan, maka pegawai yang ditunjuk untuk pembukaan dan pembacaan wasiat tertutup/rahasia adalah pegawai yang tercantum di nomor selanjutnya.</em>
            </td>
          </tr>
        </tbody>
      </table>

      <div class="sa-signature">
        <div>Sidoarjo, .......-.......-.........</div>
        <div>Kepala <strong>BHP Surabaya</strong></div>
        <div class="sa-sign-space"></div>
        <div><strong>Hendra Andy Satya Gurning</strong></div>
      </div>
    </div>
  `
}

function printScheduleApprovalInFrame(item: {
  id: string
  serviceNumber?: string
  applicant: string
  phone: string
  schedule: string
  time: string
  due: string
}) {
  const html = `<!doctype html>
    <html lang="id">
      <head>
        <meta charset="utf-8" />
        <title>Persetujuan Jadwal ${escapeHtml(item.serviceNumber ?? item.id)}</title>
        <style>
          @page { size: A4; margin: 18mm 20mm; }
          * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          body { margin: 0; color: #111827; background: #fff; font: 12px/1.45 'Courier New', Courier, monospace; }
          .sa-doc { width: 100%; }
          .sa-header { text-align: center; padding-bottom: 8px; margin-bottom: 18px; border-bottom: 3px double #111827; line-height: 1.35; }
          .sa-recipient { margin-bottom: 16px; line-height: 1.35; }
          .sa-intro { margin: 0 0 14px; text-align: justify; }
          .sa-details { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
          .sa-details td { padding: 2px 0; vertical-align: top; }
          .sa-details td:first-child { width: 205px; }
          .sa-section-title { font-weight: 700; margin-bottom: 10px; letter-spacing: .2px; }
          .sa-dashed-box { border: 1px dashed #4b5563; padding: 10px 14px 12px; margin-bottom: 20px; }
          .sa-checkline { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 10px; }
          .sa-checkbox { display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 12px; margin-top: 2px; border: 1px solid #111827; font-size: 10px; line-height: 1; flex: none; }
          .sa-subline { margin: -4px 0 14px 28px; }
          .sa-note-block { line-height: 1.4; }
          .sa-power-heading { margin-bottom: 4px; }
          .sa-power-intro { margin: 0 0 12px; text-align: justify; }
          .sa-power-table { width: 100%; border-collapse: collapse; margin-bottom: 28px; }
          .sa-power-table th, .sa-power-table td { border: 1px solid #111827; padding: 6px 8px; vertical-align: middle; }
          .sa-power-table th { text-align: center; font-weight: 700; }
          .sa-power-table tbody tr:not(:last-child) td { height: 32px; }
          .sa-center { text-align: center; }
          .sa-table-note { padding: 6px 8px; line-height: 1.35; font-size: 11.5px; }
          .sa-signature { width: 255px; margin-left: auto; text-align: left; line-height: 1.35; }
          .sa-sign-space { height: 58px; }
        </style>
      </head>
      <body>${buildScheduleApprovalHtml(item)}</body>
    </html>`

  return printRawHtmlInFrame(html)
}

type PowerLetterDraft = {
  delegateId: string
  letterNumber: string
  testatorName: string
  scheduleText: string
  notaryOffice: string
  signedDate: string
}

const KUMHAM_LOGO_PATH = "/assets/aistudio/Logo_Kumham_AHU_fca22007.png"

function getKumhamLogoHtml() {
  const src =
    typeof window !== "undefined"
      ? `${window.location.origin}${KUMHAM_LOGO_PATH}`
      : KUMHAM_LOGO_PATH
  return `<img src="${escapeHtml(src)}" alt="Logo Kementerian Hukum RI" class="sk-crest-img" />`
}

function PengayomanCrest() {
  return (
    <img
      src={KUMHAM_LOGO_PATH}
      alt="Logo Kementerian Hukum RI"
      className="sk-crest-img"
    />
  )
}

function buildSuratKuasaHtml(
  draft: PowerLetterDraft,
  delegate?: DelegatePerson,
) {
  const rec = delegate
  return `
    <div class="sk-doc">
      <header class="sk-kop">
        <div class="sk-logo">${getKumhamLogoHtml()}</div>
        <div class="sk-kop-text">
          <div class="sk-ministry">KEMENTERIAN HUKUM REPUBLIK INDONESIA</div>
          <div class="sk-unit">BALAI HARTA PENINGGALAN SURABAYA</div>
          <div class="sk-addr">Jalan Jend. S. Parman No.58A Waru, Sidoarjo</div>
          <div class="sk-addr">Telp.(031) 8531785</div>
          <div class="sk-addr">Laman : <span class="sk-link">http://bhpsurabaya.kemenkum.go.id</span> , Pos el: <span class="sk-link">bhp.surabaya@kemenkum.go.id</span></div>
        </div>
      </header>

      <div class="sk-title-wrap">
        <div class="sk-title">SURAT KUASA</div>
        <div class="sk-number">Nomor: ${escapeHtml(draft.letterNumber)}</div>
      </div>

      <p class="sk-p">Yang bertanda tangan di bawah ini:</p>
      <table class="sk-identity">
        <tr><td>Nama</td><td>:</td><td>${escapeHtml(pemberiKuasa.name)}</td></tr>
        <tr><td>Nomor Induk KTP</td><td>:</td><td>${escapeHtml(pemberiKuasa.nik)}</td></tr>
        <tr><td>Tempat/Tanggal Lahir</td><td>:</td><td>${escapeHtml(pemberiKuasa.birthPlaceDate)}</td></tr>
        <tr><td>Jenis Kelamin</td><td>:</td><td>${escapeHtml(pemberiKuasa.gender)}</td></tr>
        <tr><td>Warga Negara</td><td>:</td><td>${escapeHtml(pemberiKuasa.citizenship)}</td></tr>
        <tr><td>Alamat</td><td>:</td><td>${escapeHtml(pemberiKuasa.address)}</td></tr>
        <tr><td>Pekerjaan</td><td>:</td><td>${escapeHtml(pemberiKuasa.occupation)}</td></tr>
        <tr><td>Jabatan</td><td>:</td><td>${escapeHtml(pemberiKuasa.role)}</td></tr>
      </table>

      <p class="sk-p sk-justify">
        Dalam hal ini bertindak untuk dan atas nama Balai Harta Peninggalan Surabaya berdasarkan Surat Keputusan Menteri Hukum dan Hak Asasi Manusia RI Nomor: SEK-53.KP.03.03 Tahun 2022 tanggal 9 Desember 2022, selanjutnya disebut sebagai <strong>Pemberi Kuasa</strong>.
      </p>

      <p class="sk-p">Dengan ini memberikan kuasa kepada:</p>
      <table class="sk-identity">
        <tr><td>Nama</td><td>:</td><td>${escapeHtml(rec?.name ?? "")}</td></tr>
        <tr><td>Nomor Induk KTP</td><td>:</td><td>${escapeHtml(rec?.nik ?? "")}</td></tr>
        <tr><td>Tempat/Tanggal Lahir</td><td>:</td><td>${escapeHtml(rec?.birthPlaceDate ?? "")}</td></tr>
        <tr><td>Jenis Kelamin</td><td>:</td><td>${escapeHtml(rec?.gender ?? "")}</td></tr>
        <tr><td>Warga Negara</td><td>:</td><td>${escapeHtml(rec?.citizenship ?? "")}</td></tr>
        <tr><td>Alamat</td><td>:</td><td>${escapeHtml(rec?.address ?? "")}</td></tr>
        <tr><td>Pekerjaan</td><td>:</td><td>${escapeHtml(rec?.occupation ?? "")}</td></tr>
        <tr><td>Jabatan</td><td>:</td><td>${escapeHtml(rec?.role ?? "")}</td></tr>
      </table>

      <p class="sk-p">Selanjutnya disebut sebagai <strong>Penerima Kuasa</strong>.</p>

      <div class="sk-khusus">KHUSUS</div>

      <p class="sk-p sk-justify">
        Untuk dan atas nama Pemberi Kuasa melakukan pembukaan dan pembacaan wasiat tertutup/rahasia mendiang ${escapeHtml(draft.testatorName || "......")} pada ${escapeHtml(draft.scheduleText || "hari ...., tanggal ... bulan ... dan tahun .... (...-...-...)")} bertempat di ${escapeHtml(draft.notaryOffice || "Jl. ...")} Untuk tujuan tersebut di atas Penerima Kuasa diberi hak untuk mengajukan pertanyaan-pertanyaan, membuka dan membacakan, menandatangani surat-surat/dokumen yang berkenaan dan melakukan segala tindakan hukum lainnya tanpa perkecualian.
      </p>

      <p class="sk-p">Demikian Surat Kuasa ini dibuat untuk dipergunakan sebagaimana mestinya.</p>

      <div class="sk-date">Sidoarjo, ${escapeHtml(draft.signedDate || "... November 2026")}</div>

      <table class="sk-sign-table">
        <tr>
          <td>
            <div class="sk-sign-role">Penerima Kuasa</div>
            <div class="sk-sign-gap"></div>
            <div class="sk-sign-name">${escapeHtml(rec?.name ?? "................................")}</div>
          </td>
          <td>
            <div class="sk-sign-role">Pemberi Kuasa</div>
            <div class="sk-sign-gap"></div>
            <div class="sk-sign-name">${escapeHtml(pemberiKuasa.name)}</div>
          </td>
        </tr>
      </table>
    </div>
  `
}

function printSuratKuasaInFrame(
  serviceLabel: string,
  draft: PowerLetterDraft,
  delegate?: DelegatePerson,
) {
  const html = `<!doctype html>
    <html lang="id">
      <head>
        <meta charset="utf-8" />
        <title>Surat Kuasa ${escapeHtml(serviceLabel)}</title>
        <style>
          @page { size: A4; margin: 15mm 18mm; }
          * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          body { margin: 0; color: #111827; background: #fff; font: 11.5px/1.4 'Courier New', Courier, monospace; }
          .sk-kop { display: flex; align-items: center; gap: 14px; padding-bottom: 8px; border-bottom: 2.5px solid #111827; margin-bottom: 14px; font-family: Arial, Helvetica, sans-serif; }
          .sk-logo { flex: none; }
          .sk-crest-img { width: 66px; height: 74px; object-fit: contain; display: block; }
          .sk-kop-text { flex: 1; text-align: center; line-height: 1.25; }
          .sk-ministry { font-size: 13px; letter-spacing: .2px; }
          .sk-unit { font-size: 13px; font-weight: 700; }
          .sk-addr { font-size: 9.5px; color: #1f2937; }
          .sk-link { color: #1d4ed8; text-decoration: underline; }
          .sk-title-wrap { text-align: center; margin-bottom: 14px; font-family: Arial, Helvetica, sans-serif; }
          .sk-title { font-size: 12.5px; font-weight: 700; text-decoration: underline; }
          .sk-number { font-size: 11.5px; font-weight: 700; margin-top: 2px; }
          .sk-p { margin: 0 0 8px; }
          .sk-justify { text-align: justify; }
          .sk-identity { width: 100%; border-collapse: collapse; margin: 6px 0 10px 14px; }
          .sk-identity td { padding: 1.5px 4px; vertical-align: top; border-bottom: 1px dashed #d1d5db; }
          .sk-identity td:first-child { width: 185px; }
          .sk-identity td:nth-child(2) { width: 14px; text-align: center; }
          .sk-khusus { text-align: center; font-family: Arial, Helvetica, sans-serif; font-weight: 700; text-decoration: underline; margin: 12px 0 10px; }
          .sk-date { text-align: right; margin: 12px 0 8px; }
          .sk-sign-table { width: 100%; border-collapse: collapse; margin-top: 4px; }
          .sk-sign-table td { width: 50%; vertical-align: top; padding: 4px 8px; }
          .sk-sign-gap { height: 64px; }
        </style>
      </head>
      <body>${buildSuratKuasaHtml(draft, delegate)}</body>
    </html>`

  return printRawHtmlInFrame(html)
}

type AttendanceEntry = {
  no: string
  name: string
  role: string
  detail?: string
}

function getHeirOrderRank(relation: string): number {
  const normalized = relation.trim().toLowerCase()
  if (/(suami|istri|pasangan|janda|duda)/.test(normalized)) return 1
  if (/\banak\b/.test(normalized)) return 2
  if (/(orang\s*tua|ayah|ibu|bapak)/.test(normalized)) return 3
  if (/(saudara\s*kandung|saudara|kakak|adik)/.test(normalized)) return 4
  return 5
}

function sortHeirsByHierarchy<T extends { relation: string }>(heirs: T[]): T[] {
  return heirs
    .map((heir, index) => ({ heir, index }))
    .sort((a, b) => {
      const rankDiff =
        getHeirOrderRank(a.heir.relation) - getHeirOrderRank(b.heir.relation)
      return rankDiff !== 0 ? rankDiff : a.index - b.index
    })
    .map((entry) => entry.heir)
}

function buildAttendanceRows(
  item: (typeof scheduled)[number],
  testatorName: string,
  notaryOffice: string,
  appointedDelegate?: DelegatePerson,
): AttendanceEntry[] {
  const orderedHeirs = sortHeirsByHierarchy(item.heirs)
  const rows: AttendanceEntry[] = [
    appointedDelegate
      ? {
          no: "1.",
          name: appointedDelegate.name,
          role: `${appointedDelegate.role} (Kuasa Kepala BHP Surabaya)`,
          detail: `NIP. ${appointedDelegate.id}`,
        }
      : {
          no: "1.",
          name: pemberiKuasa.name,
          role: pemberiKuasa.role,
        },
    {
      no: "2.",
      name: item.applicant,
      role: "Notaris",
      detail: notaryOffice,
    },
    ...orderedHeirs.map((heir, idx) => ({
      no: `${idx + 3}.`,
      name: heir.name,
      role: `Ahli Waris Pewasiat ${testatorName} (${heir.relation})`,
      detail: `NIK/Identitas: ${heir.identity}`,
    })),
  ]
  return rows
}

function extractCityFromAddress(address: string) {
  const trimmed = address.trim()
  if (!trimmed) return "Surabaya"
  const parts = trimmed
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
  const rawCity = parts[parts.length - 1] ?? trimmed
  const cleaned = rawCity
    .replace(/^(Kota Administrasi|Kota|Kabupaten|Kab\.?)\s+/i, "")
    .trim()
  return cleaned || rawCity
}

function printDaftarHadirInFrame(
  item: (typeof scheduled)[number],
  testatorName: string,
  scheduleText: string,
  notaryOffice: string,
  appointedDelegate?: DelegatePerson,
) {
  const ratificationCity = extractCityFromAddress(notaryOffice)
  const rows = buildAttendanceRows(
    item,
    testatorName,
    notaryOffice,
    appointedDelegate,
  )
  const autoRowsHtml = rows
    .map(
      (row, index) => `
      <tr>
        <td class="dh-no">${escapeHtml(row.no)}</td>
        <td>
          <strong>${escapeHtml(row.name)}</strong>
          <div class="dh-role">${escapeHtml(row.role)}</div>
          ${row.detail ? `<div class="dh-detail">${escapeHtml(row.detail)}</div>` : ""}
        </td>
        <td class="dh-sign-cell">
          <div class="dh-sign-slot ${index % 2 === 0 ? "odd" : "even"}">${escapeHtml(row.no)} ....................</div>
        </td>
      </tr>`,
    )
    .join("")

  const html = `<!doctype html>
    <html lang="id">
      <head>
        <meta charset="utf-8" />
        <title>Daftar Hadir ${escapeHtml(item.serviceNumber)}</title>
        <style>
          @page { size: A4; margin: 15mm 18mm; }
          * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          body { margin: 0; color: #111827; background: #fff; font: 11.5px/1.42 Arial, Helvetica, sans-serif; }
          .sk-kop { display: flex; align-items: center; gap: 14px; padding-bottom: 8px; border-bottom: 2.5px solid #111827; margin-bottom: 16px; }
          .sk-logo { flex: none; }
          .sk-crest-img { width: 66px; height: 74px; object-fit: contain; display: block; }
          .sk-kop-text { flex: 1; text-align: center; line-height: 1.28; }
          .sk-ministry { font-size: 13px; letter-spacing: .2px; }
          .sk-unit { font-size: 13px; font-weight: 700; }
          .sk-addr { font-size: 9.5px; color: #1f2937; }
          .sk-link { color: #1d4ed8; text-decoration: underline; }
          .dh-title-wrap { text-align: center; margin-bottom: 14px; }
          .dh-title { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: .3px; }
          .dh-sub { font-size: 12px; font-weight: 700; margin-top: 3px; }
          .dh-meta { width: 100%; border-collapse: collapse; margin-bottom: 14px; font-size: 11px; }
          .dh-meta td { padding: 2px 4px; vertical-align: top; }
          .dh-meta td:first-child { width: 150px; font-weight: 600; }
          .dh-meta td:nth-child(2) { width: 14px; text-align: center; }
          .dh-table { width: 100%; border-collapse: collapse; }
          .dh-table th, .dh-table td { border: 1px solid #111827; padding: 8px 10px; vertical-align: middle; font-size: 11px; }
          .dh-table th { background: #f3f4f6; text-align: center; font-weight: 700; text-transform: uppercase; font-size: 10px; }
          .dh-no { width: 58px; text-align: center; font-weight: 700; }
          .dh-role { margin-top: 2px; color: #1f2937; }
          .dh-detail { margin-top: 2px; font-size: 9.5px; color: #4b5563; }
          .dh-sign-cell { width: 245px; height: 60px; vertical-align: bottom !important; padding: 8px 10px !important; }
          .dh-sign-slot { width: 52%; color: #374151; font-size: 10.5px; white-space: nowrap; }
          .dh-sign-slot.odd { margin-right: auto; text-align: left; }
          .dh-sign-slot.even { margin-left: auto; text-align: left; }
          .dh-witness-head td { background: #f3f4f6; font-weight: 700; text-align: left; text-transform: uppercase; font-size: 10.5px; padding: 7px 10px; }
          .dh-witness-head span { font-weight: 400; text-transform: none; font-size: 9.5px; color: #4b5563; margin-left: 6px; }
          .dh-manual-line { color: #374151; line-height: 1.85; }
          .dh-signature { width: 270px; margin: 26px 0 0 auto; text-align: left; font-size: 11px; line-height: 1.4; }
          .dh-sign-space { height: 64px; }
        </style>
      </head>
      <body>
        <header class="sk-kop">
          <div class="sk-logo">${getKumhamLogoHtml()}</div>
          <div class="sk-kop-text">
            <div class="sk-ministry">KEMENTERIAN HUKUM REPUBLIK INDONESIA</div>
            <div class="sk-unit">BALAI HARTA PENINGGALAN SURABAYA</div>
            <div class="sk-addr">Jalan Jend. S. Parman No.58A Waru, Sidoarjo</div>
            <div class="sk-addr">Telp.(031) 8531785</div>
            <div class="sk-addr">Laman : <span class="sk-link">http://bhpsurabaya.kemenkum.go.id</span> , Pos el: <span class="sk-link">bhp.surabaya@kemenkum.go.id</span></div>
          </div>
        </header>

        <div class="dh-title-wrap">
          <div class="dh-title">Daftar Hadir Pembukaan dan Pembacaan Wasiat</div>
          <div class="dh-sub">a.n. ${escapeHtml(testatorName)}</div>
        </div>

        <table class="dh-meta">
          <tr><td>Nomor Layanan</td><td>:</td><td>${escapeHtml(item.serviceNumber)}</td></tr>
          <tr><td>Jadwal Pelaksanaan</td><td>:</td><td>${escapeHtml(scheduleText)}</td></tr>
          <tr><td>Tempat</td><td>:</td><td>${escapeHtml(notaryOffice)}</td></tr>
        </table>

        <table class="dh-table">
          <thead>
            <tr>
              <th>No. Urut</th>
              <th>Nama dan Jabatan</th>
              <th>Tanda Tangan</th>
            </tr>
          </thead>
          <tbody>
            ${autoRowsHtml}
            <tr class="dh-witness-head">
              <td colspan="3">Saksi</td>
            </tr>
            <tr>
              <td class="dh-no">1.</td>
              <td class="dh-manual-line">
                Nama &nbsp;&nbsp;&nbsp;: ........................................................<br/>
                Jabatan : ........................................................
              </td>
              <td class="dh-sign-cell">
                <div class="dh-sign-slot odd">1. ....................</div>
              </td>
            </tr>
            <tr>
              <td class="dh-no">2.</td>
              <td class="dh-manual-line">
                Nama &nbsp;&nbsp;&nbsp;: ........................................................<br/>
                Jabatan : ........................................................
              </td>
              <td class="dh-sign-cell">
                <div class="dh-sign-slot even">2. ....................</div>
              </td>
            </tr>
          </tbody>
        </table>

        <div class="dh-signature">
          <div>${escapeHtml(ratificationCity)}, .... ...................... 2026</div>
          <div><strong>${escapeHtml(pemberiKuasa.role)}</strong></div>
          <div class="dh-sign-space"></div>
          <div><strong><u>${escapeHtml(pemberiKuasa.name)}</u></strong></div>
        </div>
      </body>
    </html>`

  return printRawHtmlInFrame(html)
}

export default function App() {
  const [page, setPage] = useState<"verification" | "history">("verification")
  const [section, setSection] = useState<"review" | "schedule" | "documents">(
    "review",
  )
  const [modal, setModal] = useState<Modal>(null)
  const [query, setQuery] = useState("")
  const [toast, setToast] = useState("")
  const [rejection, setRejection] = useState({ reason: "", repair: "" })
  const [powerRequired, setPowerRequired] = useState(false)
  const [selectedDelegates, setSelectedDelegates] = useState<string[]>([])
  const [scheduleDecisions, setScheduleDecisions] =
    useState<Record<string, "Disetujui" | "Jadwal ulang">>({})
  const [uploadedPowers, setUploadedPowers] = useState<Record<string, {
    name: string
    size: number
  }>>({})
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeCheckId, setActiveCheckId] = useState<string | null>(null)
  const [activeScheduleId, setActiveScheduleId] = useState<string | null>(null)
  const [activePowerId, setActivePowerId] = useState<string | null>(null)
  const [activeAttendanceId, setActiveAttendanceId] = useState<string | null>(
    null,
  )
  const [rescheduledDetails, setRescheduledDetails] = useState<
    Record<
      string,
      { newDate: string; newTime: string; note: string; saved?: boolean }
    >
  >({})
  const [uploadedScheduleApprovals, setUploadedScheduleApprovals] = useState<
    Record<string, { name: string; size: number }>
  >({})
  const [powerLetterDrafts, setPowerLetterDrafts] = useState<
    Record<string, PowerLetterDraft>
  >({})
  const [savedPowerDelegates, setSavedPowerDelegates] = useState<
    Record<string, string>
  >({})
  const [powerNeededStatus, setPowerNeededStatus] = useState<
    Record<string, "yes" | "no">
  >({})
  const [printedPowers, setPrintedPowers] = useState<Record<string, boolean>>({})
  const [activeDocIndex, setActiveDocIndex] = useState(0)
  const [docZoom, setDocZoom] = useState(100)
  const [worksheets, setWorksheets] = useState<
    Record<
      string,
      {
        decisions: Record<number, "pending" | "valid" | "invalid">
        notes: Record<number, string>
        summaryNote: string
        savedAt?: string
      }
    >
  >({})
  const [verificationOutcomes, setVerificationOutcomes] = useState<
    Record<string, "Disetujui" | "Ditolak">
  >({})
  const [rejectedRecords, setRejectedRecords] = useState<
    Record<string, RejectionLetterRecord>
  >({})

  const filteredServices = useMemo(
    () =>
      services.filter((item) =>
        `${item.id} ${item.kind} ${item.applicant}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [query],
  )
  const filteredHistory = useMemo(
    () =>
      history.filter((item) =>
        `${item.id} ${item.kind}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  )

  const showToast = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(""), 3500)
  }

  const uploadPowerOfAttorney = (serviceId: string, file: File | undefined) => {
    if (!file) return

    const allowedTypes = ["application/pdf", "image/jpeg", "image/png"]
    if (!allowedTypes.includes(file.type)) {
      showToast("Format tidak didukung. Gunakan PDF, JPG, atau PNG.")
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast("Ukuran dokumen melebihi batas maksimal 10 MB.")
      return
    }

    setUploadedPowers((current) => ({
      ...current,
      [serviceId]: { name: file.name, size: file.size },
    }))
    showToast(`Surat kuasa ${file.name} berhasil diunggah`)
  }

  const printScheduleRequest = (item: typeof scheduled[number]) => {
    if (!printScheduleApprovalInFrame(item)) {
      showToast("Gagal membuka dialog cetak. Coba lagi.")
    }
  }

  const printPowerOfAttorney = (serviceId: string) => {
    const item = scheduled.find((entry) => entry.id === serviceId)
    const selected = delegates.filter((delegate) =>
      selectedDelegates.includes(delegate.id),
    )
    const rows = selected
      .map(
        (delegate, index) =>
          `<tr><td>${index + 1}.</td><td><strong>${delegate.name}</strong><br/><span class="muted">NIP. ${delegate.id}</span></td><td>${delegate.role}</td></tr>`,
      )
      .join("")
    const content = `
      <header class="letterhead">
        <div>${getKumhamLogoHtml()}</div>
        <div><h1>Kantor Wilayah Kementerian Hukum</h1><p>Direktorat Jenderal Administrasi Hukum Umum</p></div>
      </header>
      <h2 class="document-title">Surat Kuasa Pembukaan Wasiat</h2>
      <p class="document-number">Nomor: ${serviceId}/SK/V/2025</p>
      <p>Yang bertanda tangan di bawah ini, <strong>Kepala Kantor</strong>, dengan ini memberikan kuasa kepada:</p>
      <table class="assignment"><thead><tr><th style="width:35px">No.</th><th>Nama / NIP</th><th>Jabatan</th></tr></thead><tbody>${rows}</tbody></table>
      <p style="margin-top:22px">Untuk bertindak mewakili Kepala Kantor dalam pelaksanaan pembukaan wasiat dengan data layanan sebagai berikut:</p>
      <table class="details">
        <tr><td>Nomor layanan</td><td>: <strong>${serviceId}</strong></td></tr>
        <tr><td>Nama pemohon</td><td>: ${item?.applicant ?? "-"}</td></tr>
        <tr><td>Jadwal pembukaan</td><td>: ${
          item ? `${item.schedule}, ${item.time}` : "-"
        }</td></tr>
        <tr><td>Tempat pelaksanaan</td><td>: ${item?.notaryOffice ?? "Jl. Raya Darmo No. 112, Kec. Wonokromo, Kota Surabaya"}</td></tr>
      </table>
      <p>Surat kuasa ini dibuat untuk dipergunakan sebagaimana mestinya dan berlaku sampai seluruh rangkaian pembukaan wasiat selesai dilaksanakan.</p>
      <div class="signature"><p>...................., ........................ 2025<br/><strong>Pemberi Kuasa,<br/>Kepala Kantor</strong></p><div class="signature-space"></div><p><strong>(................................................)</strong><br/>NIP. ........................................</p></div>
      <div class="footer">Dicetak dari Sistem Layanan Wasiat AHU · 19 Mei 2025</div>`
    if (!openPrintDocument(`Surat Kuasa ${serviceId}`, content)) {
      showToast("Jendela cetak diblokir. Izinkan pop-up untuk mencetak.")
    }
  }

  const navTo = (target: "verification" | "history") => {
    setPage(target)
    setActiveCheckId(null)
    setActiveScheduleId(null)
    setActivePowerId(null)
    setActiveAttendanceId(null)
    setSidebarOpen(false)
    setQuery("")
  }

  const openSchedulePage = (serviceId: string) => {
    setActiveScheduleId(serviceId)
    setActivePowerId(null)
    setActiveAttendanceId(null)
    setActiveCheckId(null)
  }

  const openAttendancePage = (serviceId: string) => {
    setActiveAttendanceId(serviceId)
    setActiveScheduleId(null)
    setActivePowerId(null)
    setActiveCheckId(null)
  }

  const openPowerPage = (serviceId: string) => {
    const item = scheduled.find((entry) => entry.id === serviceId)
    const agreed = rescheduledDetails[serviceId]
    const effectiveSchedule =
      agreed?.saved && agreed.newDate
        ? `${agreed.newDate}${agreed.newTime ? `, ${agreed.newTime}` : ""}`
        : item
          ? `${item.schedule}, ${item.time}`
          : "hari ...., tanggal ... bulan ... dan tahun .... (...-...-...)"
    setPowerLetterDrafts((current) => {
      if (current[serviceId]) return current
      return {
        ...current,
        [serviceId]: {
          delegateId: savedPowerDelegates[serviceId] ?? "",
          letterNumber: "W15.AHU.AHU.1.UM.01.01-000...",
          testatorName: item?.testatorName ?? "......",
          scheduleText: effectiveSchedule,
          notaryOffice:
            item?.notaryOffice ??
            "Jl. Raya Darmo No. 112, Kec. Wonokromo, Kota Surabaya",
          signedDate: "... November 2026",
        },
      }
    })
    setActivePowerId(serviceId)
    setActiveAttendanceId(null)
    setActiveCheckId(null)
  }

  const uploadScheduleApprovalFile = (
    serviceId: string,
    file: File | undefined,
  ) => {
    if (!file) return
    const allowedTypes = ["application/pdf", "image/jpeg", "image/png"]
    if (!allowedTypes.includes(file.type)) {
      showToast("Format tidak didukung. Gunakan PDF, JPG, atau PNG.")
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      showToast("Ukuran dokumen melebihi batas maksimal 10 MB.")
      return
    }
    setUploadedScheduleApprovals((current) => ({
      ...current,
      [serviceId]: { name: file.name, size: file.size },
    }))
    showToast(`Persetujuan jadwal ${file.name} berhasil diunggah`)
  }

  const openCheckPage = (serviceId: string) => {
    setActiveCheckId(serviceId)
    setActiveScheduleId(null)
    setActivePowerId(null)
    setActiveAttendanceId(null)
    setActiveDocIndex(0)
    setDocZoom(100)
    setWorksheets((current) => {
      if (current[serviceId]) return current
      return {
        ...current,
        [serviceId]: {
          decisions: { 0: "pending", 1: "pending", 2: "pending", 3: "pending" },
          notes: {},
          summaryNote: "",
        },
      }
    })
  }

  const updateWorksheetDecision = (
    serviceId: string,
    checkIdx: number,
    decision: "pending" | "valid" | "invalid",
  ) => {
    setWorksheets((current) => {
      const existing = current[serviceId] ?? {
        decisions: {},
        notes: {},
        summaryNote: "",
      }
      return {
        ...current,
        [serviceId]: {
          ...existing,
          decisions: { ...existing.decisions, [checkIdx]: decision },
        },
      }
    })
  }

  const updateWorksheetNote = (
    serviceId: string,
    checkIdx: number,
    note: string,
  ) => {
    setWorksheets((current) => {
      const existing = current[serviceId] ?? {
        decisions: {},
        notes: {},
        summaryNote: "",
      }
      return {
        ...current,
        [serviceId]: {
          ...existing,
          notes: { ...existing.notes, [checkIdx]: note },
        },
      }
    })
  }

  const updateWorksheetSummary = (serviceId: string, summaryNote: string) => {
    setWorksheets((current) => {
      const existing = current[serviceId] ?? {
        decisions: {},
        notes: {},
        summaryNote: "",
      }
      return {
        ...current,
        [serviceId]: {
          ...existing,
          summaryNote,
        },
      }
    })
  }

  const activeCheckService = useMemo(
    () =>
      activeCheckId
        ? services.find((item) => item.id === activeCheckId) ?? null
        : null,
    [activeCheckId],
  )
  const activeScheduleService = useMemo(
    () =>
      activeScheduleId
        ? scheduled.find((item) => item.id === activeScheduleId) ?? null
        : null,
    [activeScheduleId],
  )
  const activePowerService = useMemo(
    () =>
      activePowerId
        ? scheduled.find((item) => item.id === activePowerId) ?? null
        : null,
    [activePowerId],
  )
  const activeAttendanceService = useMemo(
    () =>
      activeAttendanceId
        ? scheduled.find((item) => item.id === activeAttendanceId) ?? null
        : null,
    [activeAttendanceId],
  )

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Icon name="shield" size={24} />
          </div>
          <div>
            <strong>
              WASIAT<span>AHU</span>
            </strong>
            <small>Administrasi Hukum Umum</small>
          </div>
        </div>
        <nav>
          <p className="nav-label">MENU UTAMA</p>
          <button
            className={`nav-item ${page === "verification" ? "active" : ""}`}
            onClick={() => navTo("verification")}
          >
            <Icon name="shield" />
            <span>Verifikasi Lanjutan</span>
            <b>7</b>
          </button>
          <button
            className={`nav-item ${page === "history" ? "active" : ""}`}
            onClick={() => navTo("history")}
          >
            <Icon name="history" />
            <span>History Verifikasi</span>
          </button>
        </nav>
        <div className="sidebar-footer">
          <button className="logout">
            <Icon name="logout" /> Keluar
          </button>
        </div>
      </aside>
      {sidebarOpen && (
        <button
          className="sidebar-scrim"
          aria-label="Tutup menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main>
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka menu"
          >
            <Icon name="menu" />
          </button>
          <div className="breadcrumb">
            Direktorat Perdata <Icon name="chevron" size={14} />{" "}
            {activeCheckService ? (
              <>
                <button
                  type="button"
                  className="breadcrumb-link"
                  onClick={() => setActiveCheckId(null)}
                >
                  Fungsional Muda
                </button>{" "}
                <Icon name="chevron" size={14} /> <b>Cek Verifikasi</b>
              </>
            ) : activePowerService ? (
              <>
                <button
                  type="button"
                  className="breadcrumb-link"
                  onClick={() => {
                    setActivePowerId(null)
                    setActiveScheduleId(null)
                    setSection("schedule")
                  }}
                >
                  Penjadwalan Pembukaan
                </button>{" "}
                <Icon name="chevron" size={14} />{" "}
                <button
                  type="button"
                  className="breadcrumb-link"
                  onClick={() => {
                    setActivePowerId(null)
                    setActiveScheduleId(activePowerService.id)
                  }}
                >
                  Persetujuan Jadwal
                </button>{" "}
                <Icon name="chevron" size={14} /> <b>Surat Kuasa</b>
              </>
            ) : activeAttendanceService ? (
              <>
                <button
                  type="button"
                  className="breadcrumb-link"
                  onClick={() => {
                    setActiveAttendanceId(null)
                    setSection("documents")
                  }}
                >
                  Buat Daftar Hadir
                </button>{" "}
                <Icon name="chevron" size={14} /> <b>Daftar Hadir</b>
              </>
            ) : activeScheduleService ? (
              <>
                <button
                  type="button"
                  className="breadcrumb-link"
                  onClick={() => {
                    setActiveScheduleId(null)
                    setSection("schedule")
                  }}
                >
                  Penjadwalan Pembukaan
                </button>{" "}
                <Icon name="chevron" size={14} /> <b>Persetujuan Jadwal</b>
              </>
            ) : (
              <b>Fungsional Muda</b>
            )}
          </div>
          <div className="top-actions">
            <div className="profile">
              <div className="avatar">AS</div>
              <div>
                <strong>Aditya Saputra</strong>
                <small>Fungsional Muda</small>
              </div>
              <Icon name="chevron" size={15} className="down" />
            </div>
          </div>
        </header>

        <div className="content">
          {page === "verification" && activeAttendanceService ? (
            (() => {
              const item = activeAttendanceService
              const draft = powerLetterDrafts[item.id]
              const agreed = rescheduledDetails[item.id]
              const effectiveSchedule =
                agreed?.saved && agreed.newDate
                  ? `${agreed.newDate}${agreed.newTime ? `, ${agreed.newTime}` : ""}`
                  : draft?.scheduleText || `${item.schedule}, ${item.time}`
              const effectiveTestator =
                draft?.testatorName?.trim() || item.testatorName
              const effectiveNotaryOffice =
                draft?.notaryOffice?.trim() || item.notaryOffice
              const appointedDelegateId =
                draft?.delegateId || savedPowerDelegates[item.id] || ""
              const appointedDelegate =
                powerNeededStatus[item.id] === "yes" || appointedDelegateId
                  ? delegates.find((entry) => entry.id === appointedDelegateId)
                  : undefined
              const attendanceRows = buildAttendanceRows(
                item,
                effectiveTestator,
                effectiveNotaryOffice,
                appointedDelegate,
              )

              return (
                <div className="check-workspace">
                  <div className="check-page-head">
                    <div className="check-page-title">
                      <button
                        type="button"
                        className="button outline check-back-btn"
                        onClick={() => {
                          setActiveAttendanceId(null)
                          setSection("documents")
                        }}
                      >
                        <Icon name="arrow-left" size={16} /> Kembali ke Buat
                        Daftar Hadir
                      </button>
                      <div>
                        <p className="eyebrow">BUAT DAFTAR HADIR</p>
                        <div className="check-title-row">
                          <h1>
                            Daftar Hadir Pembukaan dan Pembacaan Wasiat
                          </h1>
                          <span className="check-kind-badge">
                            {item.serviceNumber}
                          </span>
                        </div>
                        <p className="check-meta-sub">
                          a.n. <strong>{effectiveTestator}</strong> · Pemohon:{" "}
                          <strong>{item.applicant}</strong> ·{" "}
                          {appointedDelegate ? (
                            <>
                              Kuasa BHP:{" "}
                              <strong>{appointedDelegate.name}</strong>
                            </>
                          ) : (
                            <>
                              Hadir Langsung:{" "}
                              <strong>{pemberiKuasa.name}</strong> (Kepala BHP
                              Surabaya)
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  <section className="panel">
                    <div className="panel-head check-card-head">
                      <div>
                        <h2>
                          Pratinjau Daftar Hadir Pembukaan dan Pembacaan Wasiat
                          a.n. {effectiveTestator}
                        </h2>
                        <p>
                          Data Kepala BHP Surabaya / Kuasa, Pemohon (Notaris),
                          dan Ahli Waris diisi otomatis oleh sistem. Kolom Saksi
                          disiapkan untuk diisi manual langsung di kertas.
                        </p>
                      </div>
                      <button
                        type="button"
                        className="button primary"
                        onClick={() => {
                          if (
                            !printDaftarHadirInFrame(
                              item,
                              effectiveTestator,
                              effectiveSchedule,
                              effectiveNotaryOffice,
                              appointedDelegate,
                            )
                          ) {
                            showToast("Gagal membuka dialog cetak. Coba lagi.")
                          }
                        }}
                      >
                        <Icon name="printer" size={16} /> Print Daftar Hadir
                      </button>
                    </div>

                    <div className="sk-preview-viewport">
                      <div className="dh-paper">
                        <header className="sk-kop">
                          <div className="sk-logo">
                            <PengayomanCrest />
                          </div>
                          <div className="sk-kop-text">
                            <div className="sk-ministry">
                              KEMENTERIAN HUKUM REPUBLIK INDONESIA
                            </div>
                            <div className="sk-unit">
                              BALAI HARTA PENINGGALAN SURABAYA
                            </div>
                            <div className="sk-addr">
                              Jalan Jend. S. Parman No.58A Waru, Sidoarjo
                            </div>
                            <div className="sk-addr">Telp.(031) 8531785</div>
                            <div className="sk-addr">
                              Laman :{" "}
                              <span className="sk-link">
                                http://bhpsurabaya.kemenkum.go.id
                              </span>{" "}
                              , Pos el:{" "}
                              <span className="sk-link">
                                bhp.surabaya@kemenkum.go.id
                              </span>
                            </div>
                          </div>
                        </header>

                        <div className="dh-title-wrap">
                          <div className="dh-title">
                            Daftar Hadir Pembukaan dan Pembacaan Wasiat
                          </div>
                          <div className="dh-sub">
                            a.n. {effectiveTestator}
                          </div>
                        </div>

                        <table className="dh-meta">
                          <tbody>
                            <tr>
                              <td>Nomor Layanan</td>
                              <td>:</td>
                              <td>{item.serviceNumber}</td>
                            </tr>
                            <tr>
                              <td>Jadwal Pelaksanaan</td>
                              <td>:</td>
                              <td>{effectiveSchedule}</td>
                            </tr>
                            <tr>
                              <td>Tempat</td>
                              <td>:</td>
                              <td>{effectiveNotaryOffice}</td>
                            </tr>
                          </tbody>
                        </table>

                        <table className="dh-table">
                          <thead>
                            <tr>
                              <th>No. Urut</th>
                              <th>Nama dan Jabatan</th>
                              <th>Tanda Tangan</th>
                            </tr>
                          </thead>
                          <tbody>
                            {attendanceRows.map((row, index) => (
                              <tr key={`${row.no}-${row.name}`}>
                                <td className="dh-no">{row.no}</td>
                                <td>
                                  <strong>{row.name}</strong>
                                  <div className="dh-role">{row.role}</div>
                                  {row.detail && (
                                    <div className="dh-detail">
                                      {row.detail}
                                    </div>
                                  )}
                                </td>
                                <td className="dh-sign-cell">
                                  <div
                                    className={`dh-sign-slot ${
                                      index % 2 === 0 ? "odd" : "even"
                                    }`}
                                  >
                                    {row.no} ....................
                                  </div>
                                </td>
                              </tr>
                            ))}
                            <tr className="dh-witness-head">
                              <td colSpan={3}>Saksi</td>
                            </tr>
                            <tr>
                              <td className="dh-no">1.</td>
                              <td className="dh-manual-line">
                                Nama &nbsp;&nbsp;&nbsp;:
                                ........................................................
                                <br />
                                Jabatan :
                                ........................................................
                              </td>
                              <td className="dh-sign-cell">
                                <div className="dh-sign-slot odd">
                                  1. ....................
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td className="dh-no">2.</td>
                              <td className="dh-manual-line">
                                Nama &nbsp;&nbsp;&nbsp;:
                                ........................................................
                                <br />
                                Jabatan :
                                ........................................................
                              </td>
                              <td className="dh-sign-cell">
                                <div className="dh-sign-slot even">
                                  2. ....................
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>

                        <div className="dh-signature">
                          <div>
                            {extractCityFromAddress(effectiveNotaryOffice)},
                            .... ...................... 2026
                          </div>
                          <div>
                            <strong>{pemberiKuasa.role}</strong>
                          </div>
                          <div className="dh-sign-space" />
                          <div>
                            <strong>
                              <u>{pemberiKuasa.name}</u>
                            </strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="panel">
                    <div className="modal-actions split worksheet-footer">
                      <button
                        type="button"
                        className="button outline"
                        onClick={() => {
                          setActiveAttendanceId(null)
                          setSection("documents")
                        }}
                      >
                        <Icon name="arrow-left" size={16} /> Kembali ke Buat
                        Daftar Hadir
                      </button>
                      <div>
                        <button
                          type="button"
                          className="button primary"
                          onClick={() => {
                            if (
                              !printDaftarHadirInFrame(
                                item,
                                effectiveTestator,
                                effectiveSchedule,
                                effectiveNotaryOffice,
                                appointedDelegate,
                              )
                            ) {
                              showToast(
                                "Gagal membuka dialog cetak. Coba lagi.",
                              )
                            }
                          }}
                        >
                          <Icon name="printer" size={16} /> Print Daftar Hadir
                        </button>
                      </div>
                    </div>
                  </section>
                </div>
              )
            })()
          ) : page === "verification" && activePowerService ? (
            (() => {
              const item = activePowerService
              const draft = powerLetterDrafts[item.id] ?? {
                delegateId: savedPowerDelegates[item.id] ?? "",
                letterNumber: "W15.AHU.AHU.1.UM.01.01-000...",
                testatorName: item.testatorName,
                scheduleText: `${item.schedule}, ${item.time}`,
                notaryOffice: item.notaryOffice,
                signedDate: "... November 2026",
              }
              const selectedDelegate = delegates.find(
                (entry) => entry.id === draft.delegateId,
              )
              const isPowerFormComplete = Boolean(
                draft.delegateId &&
                  draft.letterNumber.trim() &&
                  draft.testatorName.trim() &&
                  draft.scheduleText.trim() &&
                  draft.notaryOffice.trim(),
              )
              const updateDraft = (patch: Partial<PowerLetterDraft>) => {
                setPowerLetterDrafts((current) => ({
                  ...current,
                  [item.id]: { ...draft, ...patch },
                }))
              }

              return (
                <div className="check-workspace">
                  <div className="check-page-head">
                    <div className="check-page-title">
                      <button
                        type="button"
                        className="button outline check-back-btn"
                        onClick={() => {
                          setActivePowerId(null)
                          if (!activeScheduleId) {
                            setActiveScheduleId(item.id)
                          }
                        }}
                      >
                        <Icon name="arrow-left" size={16} /> Kembali ke Detail
                        Jadwal
                      </button>
                      <div>
                        <p className="eyebrow">PEMBUATAN SURAT KUASA</p>
                        <div className="check-title-row">
                          <h1>Surat Kuasa Pembukaan Wasiat</h1>
                          <span className="check-kind-badge">
                            {item.serviceNumber}
                          </span>
                        </div>
                        <p className="check-meta-sub">
                          Pemohon: <strong>{item.applicant}</strong> · Pemberi
                          Kuasa: <strong>{pemberiKuasa.name}</strong> (Kepala BHP
                          Surabaya)
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="power-split-grid">
                    <section className="panel power-left-col">
                      <div className="panel-head check-card-head">
                      <div>
                        <h2>Pilih Penerima Kuasa & Rincian Surat Kuasa</h2>
                        <p>
                          Pilih pegawai sebagai Penerima Kuasa untuk mengisi
                          identitas pada format Surat Kuasa di bawah ini.
                        </p>
                      </div>
                      <span className="check-pill-tag">
                        {selectedDelegate
                          ? `Terpilih: ${selectedDelegate.name}`
                          : "Belum dipilih"}
                      </span>
                    </div>
                    <div className="schedule-page-body">
                      <div className="power-meta-grid">
                        <label className="power-field">
                          <span>Nomor Surat Kuasa</span>
                          <input
                            type="text"
                            value={draft.letterNumber}
                            onChange={(e) =>
                              updateDraft({ letterNumber: e.target.value })
                            }
                          />
                        </label>
                        <label className="power-field">
                          <span>Nama Mendiang (Pewasiat)</span>
                          <input
                            type="text"
                            value={draft.testatorName}
                            onChange={(e) =>
                              updateDraft({ testatorName: e.target.value })
                            }
                          />
                        </label>
                        <label className="power-field">
                          <span>Hari & Tanggal Pembukaan</span>
                          <input
                            type="text"
                            value={draft.scheduleText}
                            onChange={(e) =>
                              updateDraft({ scheduleText: e.target.value })
                            }
                          />
                        </label>
                        <label className="power-field">
                          <span>Alamat Pelaksanaan / Kantor Notaris</span>
                          <input
                            type="text"
                            value={draft.notaryOffice}
                            onChange={(e) =>
                              updateDraft({ notaryOffice: e.target.value })
                            }
                          />
                        </label>
                      </div>

                      <div className="delegate-table-wrap">
                        <table className="delegate-table">
                          <thead>
                            <tr>
                              <th aria-label="Pilih"></th>
                              <th>Nama Pegawai</th>
                              <th>NIK</th>
                              <th>Tempat/Tgl Lahir</th>
                              <th>Jabatan</th>
                            </tr>
                          </thead>
                          <tbody>
                            {delegates.map((delegate) => {
                              const isSelected =
                                draft.delegateId === delegate.id
                              return (
                                <tr
                                  key={delegate.id}
                                  className={isSelected ? "selected" : ""}
                                  onClick={() =>
                                    updateDraft({ delegateId: delegate.id })
                                  }
                                >
                                  <td>
                                    <input
                                      type="radio"
                                      name={`delegate-${item.id}`}
                                      checked={isSelected}
                                      onChange={() =>
                                        updateDraft({ delegateId: delegate.id })
                                      }
                                      aria-label={`Pilih ${delegate.name}`}
                                    />
                                  </td>
                                  <td>
                                    <strong>{delegate.name}</strong>
                                    <small className="block">
                                      NIP. {delegate.id}
                                    </small>
                                  </td>
                                  <td>{delegate.nik}</td>
                                  <td>{delegate.birthPlaceDate}</td>
                                  <td>{delegate.role}</td>
                                </tr>
                              )
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>

                    <section className="panel power-right-col">
                      <div className="panel-head check-card-head">
                      <div>
                        <h2>Pratinjau Surat Kuasa (BHP Surabaya)</h2>
                        <p>
                          Format resmi Surat Kuasa yang siap dicetak dan
                          ditandatangani Kepala Balai Harta Peninggalan Surabaya.
                        </p>
                      </div>
                    </div>
                    <div className="sk-preview-viewport">
                      <div className="sk-paper">
                        <header className="sk-kop">
                          <div className="sk-logo">
                            <PengayomanCrest />
                          </div>
                          <div className="sk-kop-text">
                            <div className="sk-ministry">
                              KEMENTERIAN HUKUM REPUBLIK INDONESIA
                            </div>
                            <div className="sk-unit">
                              BALAI HARTA PENINGGALAN SURABAYA
                            </div>
                            <div className="sk-addr">
                              Jalan Jend. S. Parman No.58A Waru, Sidoarjo
                            </div>
                            <div className="sk-addr">Telp.(031) 8531785</div>
                            <div className="sk-addr">
                              Laman :{" "}
                              <span className="sk-link">
                                http://bhpsurabaya.kemenkum.go.id
                              </span>{" "}
                              , Pos el:{" "}
                              <span className="sk-link">
                                bhp.surabaya@kemenkum.go.id
                              </span>
                            </div>
                          </div>
                        </header>

                        <div className="sk-title-wrap">
                          <div className="sk-title">SURAT KUASA</div>
                          <div className="sk-number">
                            Nomor: {draft.letterNumber}
                          </div>
                        </div>

                        <p className="sk-p">
                          Yang bertanda tangan di bawah ini:
                        </p>
                        <table className="sk-identity">
                          <tbody>
                            <tr>
                              <td>Nama</td>
                              <td>:</td>
                              <td>{pemberiKuasa.name}</td>
                            </tr>
                            <tr>
                              <td>Nomor Induk KTP</td>
                              <td>:</td>
                              <td>{pemberiKuasa.nik}</td>
                            </tr>
                            <tr>
                              <td>Tempat/Tanggal Lahir</td>
                              <td>:</td>
                              <td>{pemberiKuasa.birthPlaceDate}</td>
                            </tr>
                            <tr>
                              <td>Jenis Kelamin</td>
                              <td>:</td>
                              <td>{pemberiKuasa.gender}</td>
                            </tr>
                            <tr>
                              <td>Warga Negara</td>
                              <td>:</td>
                              <td>{pemberiKuasa.citizenship}</td>
                            </tr>
                            <tr>
                              <td>Alamat</td>
                              <td>:</td>
                              <td>{pemberiKuasa.address}</td>
                            </tr>
                            <tr>
                              <td>Pekerjaan</td>
                              <td>:</td>
                              <td>{pemberiKuasa.occupation}</td>
                            </tr>
                            <tr>
                              <td>Jabatan</td>
                              <td>:</td>
                              <td>{pemberiKuasa.role}</td>
                            </tr>
                          </tbody>
                        </table>

                        <p className="sk-p sk-justify">
                          Dalam hal ini bertindak untuk dan atas nama Balai
                          Harta Peninggalan Surabaya berdasarkan Surat Keputusan
                          Menteri Hukum dan Hak Asasi Manusia RI Nomor:
                          SEK-53.KP.03.03 Tahun 2022 tanggal 9 Desember 2022,
                          selanjutnya disebut sebagai{" "}
                          <strong>Pemberi Kuasa</strong>.
                        </p>

                        <p className="sk-p">
                          Dengan ini memberikan kuasa kepada:
                        </p>
                        <table className="sk-identity">
                          <tbody>
                            <tr>
                              <td>Nama</td>
                              <td>:</td>
                              <td>{selectedDelegate?.name ?? ""}</td>
                            </tr>
                            <tr>
                              <td>Nomor Induk KTP</td>
                              <td>:</td>
                              <td>{selectedDelegate?.nik ?? ""}</td>
                            </tr>
                            <tr>
                              <td>Tempat/Tanggal Lahir</td>
                              <td>:</td>
                              <td>
                                {selectedDelegate?.birthPlaceDate ?? ""}
                              </td>
                            </tr>
                            <tr>
                              <td>Jenis Kelamin</td>
                              <td>:</td>
                              <td>{selectedDelegate?.gender ?? ""}</td>
                            </tr>
                            <tr>
                              <td>Warga Negara</td>
                              <td>:</td>
                              <td>{selectedDelegate?.citizenship ?? ""}</td>
                            </tr>
                            <tr>
                              <td>Alamat</td>
                              <td>:</td>
                              <td>{selectedDelegate?.address ?? ""}</td>
                            </tr>
                            <tr>
                              <td>Pekerjaan</td>
                              <td>:</td>
                              <td>{selectedDelegate?.occupation ?? ""}</td>
                            </tr>
                            <tr>
                              <td>Jabatan</td>
                              <td>:</td>
                              <td>{selectedDelegate?.role ?? ""}</td>
                            </tr>
                          </tbody>
                        </table>

                        <p className="sk-p">
                          Selanjutnya disebut sebagai{" "}
                          <strong>Penerima Kuasa</strong>.
                        </p>

                        <div className="sk-khusus">KHUSUS</div>

                        <p className="sk-p sk-justify">
                          Untuk dan atas nama Pemberi Kuasa melakukan pembukaan
                          dan pembacaan wasiat tertutup/rahasia mendiang{" "}
                          {draft.testatorName || "......"} pada{" "}
                          {draft.scheduleText ||
                            "hari ...., tanggal ... bulan ... dan tahun .... (...-...-...)"}{" "}
                          bertempat di {draft.notaryOffice || "Jl. ..."}{" "}
                          Untuk tujuan tersebut di atas Penerima Kuasa diberi
                          hak untuk mengajukan pertanyaan-pertanyaan, membuka
                          dan membacakan, menandatangani surat-surat/dokumen
                          yang berkenaan dan melakukan segala tindakan hukum
                          lainnya tanpa perkecualian.
                        </p>

                        <p className="sk-p">
                          Demikian Surat Kuasa ini dibuat untuk dipergunakan
                          sebagaimana mestinya.
                        </p>

                        <div className="sk-date">
                          Sidoarjo, {draft.signedDate || "... November 2026"}
                        </div>

                        <table className="sk-sign-table">
                          <tbody>
                            <tr>
                              <td>
                                <div>Penerima Kuasa</div>
                                <div className="sk-sign-gap" />
                                <div>
                                  {selectedDelegate?.name ??
                                    "................................"}
                                </div>
                              </td>
                              <td>
                                <div>Pemberi Kuasa</div>
                                <div className="sk-sign-gap" />
                                <div>{pemberiKuasa.name}</div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </section>
                  </div>

                  <section className="panel">
                    <div className="modal-actions split worksheet-footer">
                      <button
                        type="button"
                        className="button outline"
                        onClick={() => {
                          setActivePowerId(null)
                          if (!activeScheduleId) {
                            setActiveScheduleId(item.id)
                          }
                        }}
                      >
                        <Icon name="arrow-left" size={16} /> Kembali ke Detail
                        Jadwal
                      </button>
                      <div className="power-footer-right">
                        {!isPowerFormComplete && (
                          <span className="power-footer-hint">
                            Pilih Penerima Kuasa & lengkapi rincian untuk mencetak.
                          </span>
                        )}
                        <button
                          type="button"
                          className="button primary"
                          disabled={!isPowerFormComplete}
                          onClick={() => {
                            if (
                              printSuratKuasaInFrame(
                                item.serviceNumber,
                                draft,
                                selectedDelegate,
                              )
                            ) {
                              setSavedPowerDelegates((current) => ({
                                ...current,
                                [item.id]: draft.delegateId,
                              }))
                              setPrintedPowers((current) => ({
                                ...current,
                                [item.id]: true,
                              }))
                              showToast(
                                "Surat Kuasa dicetak. Kembali ke Detail Jadwal untuk mengunggah Surat Kuasa.",
                              )
                            } else {
                              showToast(
                                "Gagal membuka dialog cetak. Coba lagi.",
                              )
                            }
                          }}
                        >
                          <Icon name="printer" size={16} /> Print Surat Kuasa
                        </button>
                      </div>
                    </div>
                  </section>
                </div>
              )
            })()
          ) : page === "verification" && activeScheduleService ? (
            (() => {
              const item = activeScheduleService
              const decision = scheduleDecisions[item.id]
              const reschedule = rescheduledDetails[item.id] ?? {
                newDate: "",
                newTime: "",
                note: "",
                saved: false,
              }
              const uploadedApproval = uploadedScheduleApprovals[item.id]
              const hasScheduleDecision = Boolean(uploadedApproval && decision)
              const powerChoice = powerNeededStatus[item.id]
              const powerDraft = powerLetterDrafts[item.id]
              const isPowerFormComplete = Boolean(
                (powerDraft?.delegateId || savedPowerDelegates[item.id]) &&
                  (
                    powerDraft?.letterNumber ?? "W15.AHU.AHU.1.UM.01.01-000..."
                  ).trim() &&
                  (powerDraft?.testatorName ?? item.testatorName).trim() &&
                  (
                    powerDraft?.scheduleText ?? `${item.schedule}, ${item.time}`
                  ).trim() &&
                  (powerDraft?.notaryOffice ?? item.notaryOffice).trim(),
              )
              const isPowerPrinted = Boolean(printedPowers[item.id])
              const uploadedPower = uploadedPowers[item.id]
              const canUploadPower = Boolean(
                hasScheduleDecision &&
                  powerChoice === "yes" &&
                  isPowerFormComplete &&
                  isPowerPrinted,
              )
              const canProceedToDocumentsWithPower = Boolean(
                canUploadPower && uploadedPower,
              )

              return (
                <div className="check-workspace">
                  {/* 1. Ringkasan & Print Persetujuan Jadwal */}
                  <section className="panel">
                    <div className="panel-head check-card-head">
                      <div>
                        <h2>Ringkasan Pengajuan Jadwal</h2>
                        <p>
                          Informasi permohonan pembukaan dan pembacaan wasiat
                          tertutup/rahasia untuk diajukan kepada Kepala BHP
                          Surabaya.
                        </p>
                      </div>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="button outline"
                          onClick={() =>
                            setModal({ type: "schedule-letter", id: item.id })
                          }
                        >
                          <Icon name="document" size={16} /> Pratinjau Surat
                        </button>
                      </div>
                    </div>
                    <div className="schedule-page-body">
                      <dl className="kv-grid schedule-summary-grid">
                        <div>
                          <dt>No Layanan</dt>
                          <dd>{item.serviceNumber}</dd>
                        </div>
                        <div>
                          <dt>Nama Pemohon</dt>
                          <dd>{item.applicant}</dd>
                        </div>
                        <div>
                          <dt>Nomor Telepon</dt>
                          <dd>{item.phone}</dd>
                        </div>
                        <div>
                          <dt>Jadwal yang Diajukan</dt>
                          <dd>
                            {item.schedule}, {item.time}
                          </dd>
                        </div>
                        <div>
                          <dt>Batas Akhir SLA</dt>
                          <dd>{item.due}</dd>
                        </div>
                        {reschedule.saved && reschedule.newDate && (
                          <div>
                            <dt>Jadwal Baru (Kesepakatan)</dt>
                            <dd>
                              {reschedule.newDate}
                              {reschedule.newTime
                                ? `, ${reschedule.newTime}`
                                : ""}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  </section>

                  {/* 2. Upload Persetujuan Jadwal (di atas Keputusan Persetujuan Jadwal) */}
                  <section className="panel">
                    <div className="panel-head check-card-head">
                      <div>
                        <h2>
                          Upload Persetujuan Jadwal Pembukaan dan Pembacaan
                          Wasiat Tertutup/Rahasia
                        </h2>
                        <p>
                          Unggah pindaian lembar Persetujuan Jadwal yang telah
                          ditandatangani Kepala BHP Surabaya untuk membuka kolom
                          Keputusan Persetujuan Jadwal (PDF, JPG, atau PNG
                          maksimal 10 MB).
                        </p>
                      </div>
                      <label
                        className={`button upload-button ${
                          uploadedApproval ? "uploaded" : ""
                        }`}
                      >
                        <Icon
                          name={uploadedApproval ? "check" : "upload"}
                          size={16}
                        />
                        {uploadedApproval
                          ? "Dokumen Persetujuan Terunggah"
                          : "Upload Persetujuan Jadwal Pembukaan dan Pembacaan Wasiat Tertutup/Rahasia"}
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                          onChange={(event) => {
                            uploadScheduleApprovalFile(
                              item.id,
                              event.target.files?.[0],
                            )
                            event.target.value = ""
                          }}
                        />
                      </label>
                    </div>
                    {uploadedApproval && (
                      <div className="schedule-page-body">
                        <div className="success-box upload-confirm-box">
                          <Icon name="check" />
                          <div>
                            <strong>{uploadedApproval.name}</strong>
                            <p>
                              Ukuran:{" "}
                              {(uploadedApproval.size / 1024 / 1024).toFixed(2)}{" "}
                              MB · Kolom Keputusan Persetujuan Jadwal kini aktif
                              di bawah.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </section>

                  {/* 3. Keputusan Kepala (muncul hanya setelah Upload Persetujuan Jadwal) */}
                  {uploadedApproval && (
                    <section className="panel">
                      <div className="panel-head check-card-head">
                        <div>
                          <h2>Keputusan Persetujuan Jadwal</h2>
                          <p>
                            Wajib pilih salah satu keputusan dari Kepala BHP
                            Surabaya. Jika ada perubahan jadwal, isikan jadwal
                            baru sesuai kesepakatan dengan pemohon.
                          </p>
                        </div>
                      </div>
                      <div className="schedule-page-body">
                        <div className="schedule-action-pair">
                          <button
                            type="button"
                            className={`schedule-choice-btn approve ${
                              decision === "Disetujui" ? "active" : ""
                            }`}
                            onClick={() => {
                              setScheduleDecisions((current) => ({
                                ...current,
                                [item.id]: "Disetujui",
                              }))
                              showToast("Status diperbarui: Jadwal Disetujui")
                            }}
                          >
                            <span className="schedule-choice-icon">
                              <Icon name="check" size={18} />
                            </span>
                            <div>
                              <strong>Jadwal Disetujui</strong>
                              <small>
                                Kepala BHP Surabaya menyetujui jadwal pembukaan
                                yang diajukan pemohon.
                              </small>
                            </div>
                          </button>

                          <button
                            type="button"
                            className={`schedule-choice-btn reschedule ${
                              decision === "Jadwal ulang" ? "active" : ""
                            }`}
                            onClick={() => {
                              setScheduleDecisions((current) => ({
                                ...current,
                                [item.id]: "Jadwal ulang",
                              }))
                              showToast(
                                "Silakan isikan jadwal baru sesuai kesepakatan dengan pemohon di bawah.",
                              )
                            }}
                          >
                            <span className="schedule-choice-icon">
                              <Icon name="clock" size={18} />
                            </span>
                            <div>
                              <strong>Perubahan Jadwal</strong>
                              <small>
                                Tentukan tanggal & waktu baru sesuai kesepakatan
                                dengan pemohon.
                              </small>
                            </div>
                          </button>
                        </div>

                        {decision === "Jadwal ulang" && (
                          <div className="reschedule-panel">
                            <div className="reschedule-panel-head">
                              <div>
                                <h3>
                                  Jadwal Baru Sesuai Kesepakatan dengan Pemohon
                                </h3>
                                <p>
                                  Hubungi pemohon di{" "}
                                  <strong>{item.phone}</strong> lalu catat
                                  jadwal pembukaan pengganti di bawah ini.
                                </p>
                              </div>
                            </div>
                            <div className="reschedule-form-grid">
                              <label className="power-field">
                                <span>Hari & Tanggal Baru</span>
                                <input
                                  type="text"
                                  placeholder="Contoh: Senin, 26 Mei 2025"
                                  value={reschedule.newDate}
                                  onChange={(e) =>
                                    setRescheduledDetails((current) => ({
                                      ...current,
                                      [item.id]: {
                                        ...reschedule,
                                        newDate: e.target.value,
                                        saved: false,
                                      },
                                    }))
                                  }
                                />
                              </label>
                              <label className="power-field">
                                <span>Waktu Pelaksanaan</span>
                                <input
                                  type="text"
                                  placeholder="Contoh: 10.00 WIB"
                                  value={reschedule.newTime}
                                  onChange={(e) =>
                                    setRescheduledDetails((current) => ({
                                      ...current,
                                      [item.id]: {
                                        ...reschedule,
                                        newTime: e.target.value,
                                        saved: false,
                                      },
                                    }))
                                  }
                                />
                              </label>
                              <label className="power-field full">
                                <span>Catatan Kesepakatan dengan Pemohon</span>
                                <input
                                  type="text"
                                  placeholder="Contoh: Pemohon setuju jadwal pengganti melalui telepon..."
                                  value={reschedule.note}
                                  onChange={(e) =>
                                    setRescheduledDetails((current) => ({
                                      ...current,
                                      [item.id]: {
                                        ...reschedule,
                                        note: e.target.value,
                                        saved: false,
                                      },
                                    }))
                                  }
                                />
                              </label>
                            </div>
                            <div className="reschedule-form-actions">
                              {reschedule.saved && reschedule.newDate && (
                                <span className="decision-status approved">
                                  <Icon name="check" size={14} /> Jadwal baru
                                  tersimpan: {reschedule.newDate}
                                  {reschedule.newTime
                                    ? `, ${reschedule.newTime}`
                                    : ""}
                                </span>
                              )}
                              <button
                                type="button"
                                className="button primary small"
                                disabled={!reschedule.newDate.trim()}
                                onClick={() => {
                                  setRescheduledDetails((current) => ({
                                    ...current,
                                    [item.id]: { ...reschedule, saved: true },
                                  }))
                                  showToast(
                                    "Jadwal baru sesuai kesepakatan berhasil disimpan",
                                  )
                                }}
                              >
                                <Icon name="check" size={15} /> Simpan Jadwal
                                Baru
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </section>
                  )}

                  {/* 4. Tindak Lanjut: Apakah Perlu Surat Kuasa? */}
                  <section className="panel">
                    <div className="panel-head check-card-head">
                      <div>
                        <h2>Tindak Lanjut: Apakah Perlu Surat Kuasa?</h2>
                        <p>
                          Jika diwakilkan oleh pegawai yang ditunjuk, lanjutkan
                          ke pembuatan Surat Kuasa. Jika dihadiri langsung,
                          lanjutkan ke Penerbitan Dokumen.
                        </p>
                      </div>
                      {powerChoice && (
                        <span className="check-pill-tag">
                          {powerChoice === "yes"
                            ? "Perlu Surat Kuasa"
                            : "Tanpa Surat Kuasa"}
                        </span>
                      )}
                    </div>
                    <div className="schedule-page-body">
                      {!hasScheduleDecision && (
                        <p className="schedule-gate-hint">
                          <Icon name="clock" size={15} />
                          Unggah Persetujuan Jadwal dan pilih salah satu{" "}
                          <strong>Keputusan Persetujuan Jadwal</strong>{" "}
                          terlebih dahulu sebelum memilih tindak lanjut.
                        </p>
                      )}
                      <div className="choice-grid">
                        <button
                          type="button"
                          disabled={!hasScheduleDecision}
                          className={powerChoice === "yes" ? "selected" : ""}
                          onClick={() => {
                            setPowerNeededStatus((current) => ({
                              ...current,
                              [item.id]: "yes",
                            }))
                            openPowerPage(item.id)
                          }}
                        >
                          <span>
                            <Icon name="document" />
                          </span>
                          <strong>Ya, Perlu Surat Kuasa</strong>
                          <small>
                            Menuju ke halaman Surat Kuasa untuk mengisi rincian,
                            memilih penerima kuasa, dan mencetak surat.
                          </small>
                        </button>
                        <button
                          type="button"
                          disabled={!hasScheduleDecision}
                          className={powerChoice === "no" ? "selected" : ""}
                          onClick={() => {
                            setPowerNeededStatus((current) => ({
                              ...current,
                              [item.id]: "no",
                            }))
                            setActiveScheduleId(null)
                            setActivePowerId(null)
                            setPage("verification")
                            setSection("documents")
                            showToast(
                              "Proses dilanjutkan tanpa Surat Kuasa ke halaman Penerbitan Dokumen.",
                            )
                          }}
                        >
                          <span>
                            <Icon name="check" />
                          </span>
                          <strong>
                            Tidak, Lanjut ke Penerbitan Dokumen
                          </strong>
                          <small>
                            Langsung melanjutkan ke halaman Penerbitan Dokumen
                            tanpa membuat Surat Kuasa.
                          </small>
                        </button>
                      </div>
                    </div>
                  </section>

                  {/* 5. Upload Surat Kuasa & Lanjut ke Penerbitan Dokumen */}
                  <section className="panel">
                    <div className="panel-head check-card-head">
                      <div>
                        <h2>Upload Surat Kuasa</h2>
                        <p>
                          Unggah pindaian Surat Kuasa yang telah diisi, dicetak,
                          dan ditandatangani Kepala BHP Surabaya beserta
                          penerima kuasa (PDF, JPG, atau PNG maksimal 10 MB).
                        </p>
                      </div>
                      <label
                        className={`button upload-button ${
                          uploadedPower ? "uploaded" : ""
                        } ${!canUploadPower ? "disabled" : ""}`}
                        aria-disabled={!canUploadPower}
                      >
                        <Icon
                          name={uploadedPower ? "check" : "upload"}
                          size={16}
                        />
                        {uploadedPower
                          ? "Surat Kuasa Terunggah"
                          : "Upload Surat Kuasa"}
                        <input
                          type="file"
                          disabled={!canUploadPower}
                          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                          onChange={(event) => {
                            uploadPowerOfAttorney(
                              item.id,
                              event.target.files?.[0],
                            )
                            event.target.value = ""
                          }}
                        />
                      </label>
                    </div>
                    <div className="schedule-page-body">
                      <div className="power-flow-steps">
                        <span
                          className={`power-step-chip ${
                            powerChoice === "yes" ? "done" : ""
                          }`}
                        >
                          <Icon
                            name={powerChoice === "yes" ? "check" : "clock"}
                            size={13}
                          />
                          1. Pilih Ya, Perlu Surat Kuasa
                        </span>
                        <span
                          className={`power-step-chip ${
                            isPowerFormComplete ? "done" : ""
                          }`}
                        >
                          <Icon
                            name={isPowerFormComplete ? "check" : "clock"}
                            size={13}
                          />
                          2. Isi Surat Kuasa & Penerima Kuasa
                        </span>
                        <span
                          className={`power-step-chip ${
                            isPowerPrinted ? "done" : ""
                          }`}
                        >
                          <Icon
                            name={isPowerPrinted ? "check" : "clock"}
                            size={13}
                          />
                          3. Print Surat Kuasa
                        </span>
                        <span
                          className={`power-step-chip ${
                            uploadedPower ? "done" : ""
                          }`}
                        >
                          <Icon
                            name={uploadedPower ? "check" : "clock"}
                            size={13}
                          />
                          4. Upload Surat Kuasa
                        </span>
                      </div>

                      {uploadedPower && (
                        <div className="success-box upload-confirm-box">
                          <Icon name="check" />
                          <div>
                            <strong>{uploadedPower.name}</strong>
                            <p>
                              Ukuran:{" "}
                              {(uploadedPower.size / 1024 / 1024).toFixed(2)} MB
                              · Surat Kuasa tersimpan dan siap melanjutkan ke
                              Penerbitan Dokumen.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="power-upload-footer">
                      <small>
                        {canProceedToDocumentsWithPower
                          ? "Seluruh syarat Surat Kuasa terpenuhi. Silakan lanjutkan ke Penerbitan Dokumen."
                          : "Selesaikan pengisian, pencetakan, dan unggah Surat Kuasa untuk mengaktifkan tombol Lanjutkan ke Penerbitan Dokumen."}
                      </small>
                      <button
                        type="button"
                        className="button primary"
                        disabled={!canProceedToDocumentsWithPower}
                        onClick={() => {
                          setActiveScheduleId(null)
                          setActivePowerId(null)
                          setPage("verification")
                          setSection("documents")
                          showToast(
                            "Surat Kuasa lengkap. Melanjutkan ke halaman Penerbitan Dokumen.",
                          )
                        }}
                      >
                        <Icon name="check" size={16} /> Lanjutkan ke Penerbitan
                        Dokumen
                      </button>
                    </div>
                  </section>
                </div>
              )
            })()
          ) : page === "verification" && activeCheckService ? (
            (() => {
              const item = activeCheckService
              const docs = item.documents
              const safeDocIndex = Math.min(activeDocIndex, docs.length - 1)
              const activeDoc = docs[safeDocIndex]
              const ws = worksheets[item.id] ?? {
                decisions: { 0: "pending", 1: "pending", 2: "pending", 3: "pending" },
                notes: {},
                summaryNote: "",
              }
              const completedCount = item.checks.filter(
                (_, idx) =>
                  ws.decisions[idx] === "valid" || ws.decisions[idx] === "invalid",
              ).length
              const validCount = item.checks.filter(
                (_, idx) => ws.decisions[idx] === "valid",
              ).length
              const invalidCount = item.checks.filter(
                (_, idx) => ws.decisions[idx] === "invalid",
              ).length
              const outcome = verificationOutcomes[item.id]

              return (
                <div className="check-workspace">
                  <div className="check-page-head">
                    <div className="check-page-title">
                      <button
                        type="button"
                        className="button outline check-back-btn"
                        onClick={() => setActiveCheckId(null)}
                      >
                        <Icon name="arrow-left" size={16} /> Kembali ke Daftar
                      </button>
                      <div>
                        <p className="eyebrow">CEK VERIFIKASI LANJUTAN</p>
                        <div className="check-title-row">
                          <h1>{item.id}</h1>
                          <span className="check-kind-badge">{item.kind}</span>
                          {outcome && (
                            <span
                              className={`status ${
                                outcome === "Disetujui" ? "approved" : "rejected"
                              }`}
                            >
                              {outcome}
                            </span>
                          )}
                        </div>
                        <p className="check-meta-sub">
                          Pemohon: <strong>{item.applicant}</strong> · Masuk:{" "}
                          {item.received} · Verifikasi Pertama: {item.verified}{" "}
                          · Batas SLA: {item.due}
                        </p>
                      </div>
                    </div>
                    <div className="check-head-right">
                      {outcome === "Ditolak" && rejectedRecords[item.id] && (
                        <button
                          type="button"
                          className="button outline"
                          onClick={() =>
                            setModal({
                              type: "rejection-letter",
                              id: item.id,
                            })
                          }
                        >
                          <Icon name="printer" size={16} /> Kartu Penolakan
                        </button>
                      )}
                      <div className="check-sla-box">
                        <small>Status SLA</small>
                        <Sla day={item.day} />
                      </div>
                    </div>
                  </div>

                  <div className="check-top-grid">
                    {/* KIRI ATAS: Hasil Input Pemohon */}
                    <section className="panel check-input-card">
                      <div className="panel-head check-card-head">
                        <div>
                          <h2>Hasil Input Pemohon</h2>
                          <p>
                            Data isian formulir permohonan untuk dicocokkan
                            dengan berkas unggahan.
                          </p>
                        </div>
                        <span className="check-pill-tag">Data Sistem</span>
                      </div>
                      <div className="check-input-body">
                        <div className="input-section">
                          <h3>1. Identitas Pemohon</h3>
                          <dl className="kv-grid">
                            <div>
                              <dt>Nama Pemohon</dt>
                              <dd>{item.applicant}</dd>
                            </div>
                            <div>
                              <dt>NIK</dt>
                              <dd>{item.applicantDetail.nik}</dd>
                            </div>
                            <div>
                              <dt>Kapasitas Pengajuan</dt>
                              <dd>{item.applicantDetail.capacity}</dd>
                            </div>
                            <div>
                              <dt>No. Telepon</dt>
                              <dd>{item.applicantDetail.phone}</dd>
                            </div>
                            <div>
                              <dt>Email</dt>
                              <dd>{item.applicantDetail.email}</dd>
                            </div>
                            <div>
                              <dt>Alamat</dt>
                              <dd>{item.applicantDetail.address}</dd>
                            </div>
                          </dl>
                        </div>

                        <div className="input-section">
                          <h3>2. Data Wasiat & Notaris</h3>
                          <dl className="kv-grid">
                            <div>
                              <dt>Jenis Layanan</dt>
                              <dd>{item.kind}</dd>
                            </div>
                            <div>
                              <dt>Nomor & Tanggal Akta</dt>
                              <dd>
                                {item.wasiatData.aktaNumber} ·{" "}
                                {item.wasiatData.aktaDate}
                              </dd>
                            </div>
                            <div>
                              <dt>Nama Pewasiat</dt>
                              <dd>{item.wasiatData.testatorName}</dd>
                            </div>
                            <div>
                              <dt>Status Pewasiat</dt>
                              <dd>{item.wasiatData.testatorStatus}</dd>
                            </div>
                            <div>
                              <dt>Notaris Pembuat</dt>
                              <dd>{item.wasiatData.notaryName}</dd>
                            </div>
                            <div>
                              <dt>Alamat Kantor Notaris</dt>
                              <dd>{item.wasiatData.notaryRegion}</dd>
                            </div>
                            <div>
                              <dt>Reg. Penyimpanan</dt>
                              <dd>{item.wasiatData.depositoryRef}</dd>
                            </div>
                          </dl>
                        </div>

                        <div className="input-section">
                          <h3>3. Data Ahli Waris Terinput ({item.heirs.length})</h3>
                          <div className="heir-mini-list">
                            {sortHeirsByHierarchy(item.heirs).map((heir) => (
                              <div key={heir.nik} className="heir-mini-row">
                                <div>
                                  <strong>{heir.name}</strong>
                                  <small>{heir.relation}</small>
                                </div>
                                <span>NIK {heir.nik}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="review-note check-first-note">
                          <Icon name="document" />
                          <div>
                            <strong>Catatan Fungsional Pertama</strong>
                            <p>{item.firstVerifierNote}</p>
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* KANAN ATAS: Tampilan Dokumen yang Diupload + Menu Geser di Atasnya */}
                    <section className="panel check-doc-card">
                      <div className="panel-head check-card-head">
                        <div>
                          <h2>Dokumen yang Diupload Pemohon</h2>
                          <p>
                            Geser atau pilih tab di atas pratinjau untuk
                            berpindah antar dokumen.
                          </p>
                        </div>
                        <div className="doc-counter-controls">
                          <button
                            type="button"
                            className="icon-button"
                            disabled={safeDocIndex === 0}
                            onClick={() =>
                              setActiveDocIndex((idx) => Math.max(0, idx - 1))
                            }
                            aria-label="Dokumen sebelumnya"
                            title="Dokumen sebelumnya"
                          >
                            ‹
                          </button>
                          <span className="doc-counter-label">
                            Dokumen {safeDocIndex + 1} / {docs.length}
                          </span>
                          <button
                            type="button"
                            className="icon-button"
                            disabled={safeDocIndex === docs.length - 1}
                            onClick={() =>
                              setActiveDocIndex((idx) =>
                                Math.min(docs.length - 1, idx + 1),
                              )
                            }
                            aria-label="Dokumen selanjutnya"
                            title="Dokumen selanjutnya"
                          >
                            ›
                          </button>
                        </div>
                      </div>

                      {/* Menu geser dokumen */}
                      <div
                        className="doc-slider-bar"
                        role="tablist"
                        aria-label="Menu geser dokumen"
                      >
                        <div className="doc-slider-track">
                          {docs.map((doc, idx) => {
                            const hasWarn =
                              item.checks[doc.checkIndex]?.[1] !== "Sesuai"
                            return (
                              <button
                                key={doc.id}
                                type="button"
                                role="tab"
                                aria-selected={idx === safeDocIndex}
                                className={`doc-slider-tab ${
                                  idx === safeDocIndex ? "active" : ""
                                }`}
                                onClick={() => setActiveDocIndex(idx)}
                              >
                                <Icon name="document" size={14} />
                                <span>{doc.shortTitle}</span>
                                {hasWarn && (
                                  <i
                                    className="doc-warn-dot"
                                    title="Perlu tinjauan"
                                  />
                                )}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      {/* Toolbar file & zoom */}
                      <div className="doc-viewer-toolbar">
                        <div className="doc-file-meta">
                          <strong>{activeDoc.fileName}</strong>
                          <small>
                            PDF · {activeDoc.fileSize} · Diunggah{" "}
                            {activeDoc.uploadedAt}
                          </small>
                        </div>
                        <div className="doc-zoom-controls">
                          <button
                            type="button"
                            className="icon-button"
                            onClick={() =>
                              setDocZoom((z) => Math.max(80, z - 10))
                            }
                            aria-label="Perkecil dokumen"
                            title="Perkecil"
                          >
                            <Icon name="zoom-out" size={15} />
                          </button>
                          <span>{docZoom}%</span>
                          <button
                            type="button"
                            className="icon-button"
                            onClick={() =>
                              setDocZoom((z) => Math.min(130, z + 10))
                            }
                            aria-label="Perbesar dokumen"
                            title="Perbesar"
                          >
                            <Icon name="zoom-in" size={15} />
                          </button>
                        </div>
                      </div>

                      {/* Pratinjau dokumen */}
                      <div className="doc-viewer-viewport">
                        <article
                          className="doc-sheet"
                          style={{
                            transform: `scale(${docZoom / 100})`,
                            transformOrigin: "top center",
                          }}
                        >
                          <header className="doc-sheet-head">
                            <div>
                              <small>ARSIP DOKUMEN UNGGAHAN PEMOHON</small>
                              <h4>{activeDoc.title}</h4>
                            </div>
                            <span className="doc-sheet-number">
                              {activeDoc.docNumber}
                            </span>
                          </header>

                          <p className="doc-sheet-issuer">
                            Diterbitkan / Diajukan oleh:{" "}
                            <strong>{activeDoc.issuedBy}</strong>
                          </p>
                          <p className="doc-sheet-summary">
                            {activeDoc.summary}
                          </p>

                          {activeDoc.highlightWarning && (
                            <div className="doc-sheet-warning">
                              <Icon name="warning" size={16} />
                              <p>{activeDoc.highlightWarning}</p>
                            </div>
                          )}

                          <table className="doc-sheet-table">
                            <tbody>
                              {activeDoc.fields.map(([label, val]) => (
                                <tr key={label}>
                                  <td>{label}</td>
                                  <td>{val}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>

                          <footer className="doc-sheet-footer">
                            <div>
                              <span>Nomor Layanan</span>
                              <strong>{item.id}</strong>
                            </div>
                            <div className="doc-stamp">
                              TERUNGGAH
                              <small>{item.received}</small>
                            </div>
                          </footer>
                        </article>
                      </div>
                    </section>
                  </div>

                  {/* TEPAT DI BAWAHNYA: Lembar Kerja Alat Bantu Verifikasi */}
                  <section className="panel worksheet-card">
                    <div className="panel-head">
                      <div>
                        <h2>Lembar Kerja Alat Bantu Verifikasi</h2>
                        <p>
                          Periksa kesesuaian setiap poin antara hasil input
                          pemohon (kiri atas) dan dokumen unggahan (kanan atas).
                        </p>
                      </div>
                      <div className="worksheet-stats">
                        <span className="ws-stat neutral">
                          Progres: {completedCount}/{item.checks.length}
                        </span>
                        <span className="ws-stat valid">
                          Sesuai: {validCount}
                        </span>
                        <span className="ws-stat invalid">
                          Tidak Sesuai: {invalidCount}
                        </span>
                      </div>
                    </div>

                    <div className="worksheet-body">
                      <div className="worksheet-list">
                        {item.checks.map(([label, firstStatus], idx) => {
                          const decision = ws.decisions[idx] ?? "pending"
                          const note = ws.notes[idx] ?? ""
                          const matchingDocIdx = docs.findIndex(
                            (d) => d.checkIndex === idx,
                          )

                          return (
                            <div
                              key={label}
                              className={`worksheet-row ${
                                decision === "valid"
                                  ? "is-valid"
                                  : decision === "invalid"
                                    ? "is-invalid"
                                    : ""
                              }`}
                            >
                              <div className="ws-row-main">
                                <span className="ws-num">
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                                <div className="ws-info">
                                  <div className="ws-title-line">
                                    <strong>{label}</strong>
                                    <span
                                      className={`ws-first-badge ${
                                        firstStatus === "Sesuai"
                                          ? "ok"
                                          : "warn"
                                      }`}
                                    >
                                      Fungsional I: {firstStatus}
                                    </span>
                                  </div>
                                  <p>{verificationGuides[idx]}</p>
                                  {matchingDocIdx >= 0 && (
                                    <button
                                      type="button"
                                      className={`ws-jump-doc ${
                                        safeDocIndex === matchingDocIdx
                                          ? "active"
                                          : ""
                                      }`}
                                      onClick={() =>
                                        setActiveDocIndex(matchingDocIdx)
                                      }
                                    >
                                      <Icon name="eye" size={13} />{" "}
                                      {safeDocIndex === matchingDocIdx
                                        ? `Sedang dilihat: ${docs[matchingDocIdx].shortTitle}`
                                        : `Buka ${docs[matchingDocIdx].shortTitle}`}
                                    </button>
                                  )}
                                </div>
                              </div>

                              <div className="ws-row-controls">
                                <div
                                  className="ws-decision-group"
                                  role="group"
                                  aria-label={`Keputusan ${label}`}
                                >
                                  <button
                                    type="button"
                                    className={`ws-choice valid ${
                                      decision === "valid" ? "active" : ""
                                    }`}
                                    onClick={() =>
                                      updateWorksheetDecision(
                                        item.id,
                                        idx,
                                        "valid",
                                      )
                                    }
                                  >
                                    <Icon name="check" size={14} /> Sesuai
                                  </button>
                                  <button
                                    type="button"
                                    className={`ws-choice invalid ${
                                      decision === "invalid" ? "active" : ""
                                    }`}
                                    onClick={() =>
                                      updateWorksheetDecision(
                                        item.id,
                                        idx,
                                        "invalid",
                                      )
                                    }
                                  >
                                    <Icon name="warning" size={14} /> Tidak
                                    Sesuai
                                  </button>
                                </div>
                                <input
                                  type="text"
                                  className="ws-note-input"
                                  value={note}
                                  onChange={(e) =>
                                    updateWorksheetNote(
                                      item.id,
                                      idx,
                                      e.target.value,
                                    )
                                  }
                                  placeholder="Tambahkan catatan pemeriksaan poin ini..."
                                />
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    <div className="modal-actions worksheet-footer">
                      {outcome === "Ditolak" && rejectedRecords[item.id] && (
                        <button
                          type="button"
                          className="button outline"
                          onClick={() =>
                            setModal({
                              type: "rejection-letter",
                              id: item.id,
                            })
                          }
                        >
                          <Icon name="printer" size={16} /> Print Kartu Penolakan
                        </button>
                      )}
                      <button
                        type="button"
                        className="button danger-outline"
                        onClick={() => {
                          const invalidReasons = item.checks
                            .map(([label], idx) =>
                              ws.decisions[idx] === "invalid"
                                ? `- ${label}${ws.notes[idx] ? `: ${ws.notes[idx]}` : ""}`
                                : null,
                            )
                            .filter(Boolean)
                            .join("\n")
                          setRejection({
                            reason: invalidReasons,
                            repair: "",
                          })
                          setModal({ type: "rejection", id: item.id })
                        }}
                      >
                        Tolak Layanan
                      </button>
                      <button
                        type="button"
                        className="button primary"
                        onClick={() => {
                          setVerificationOutcomes((current) => ({
                            ...current,
                            [item.id]: "Disetujui",
                          }))
                          showToast(
                            `${item.id} disetujui. Permintaan pemesanan jadwal telah dikirim kepada pemohon`,
                          )
                        }}
                      >
                        <Icon name="calendar" size={16} /> Setuju & Kirim
                        Jadwal
                      </button>
                    </div>
                  </section>
                </div>
              )
            })()
          ) : (
            <>
              <div className="page-heading">
                <div>
                  <p className="eyebrow">
                    {page === "verification" ? "RUANG KERJA" : "ARSIP VERIFIKASI"}
                  </p>
                  <h1>
                    {page === "verification"
                      ? "Verifikasi Lanjutan & Penjadwalan"
                      : "History Verifikasi Lanjutan"}
                  </h1>
                </div>
              </div>

              {page === "verification" ? (
            <>
              <div className="section-tabs">
                <button
                  className={section === "review" ? "active" : ""}
                  onClick={() => setSection("review")}
                >
                  <Icon name="shield" /> Hasil Verifikasi Pertama <span>4</span>
                </button>
                <button
                  className={section === "schedule" ? "active" : ""}
                  onClick={() => setSection("schedule")}
                >
                  <Icon name="calendar" /> Penjadwalan Pembukaan <span>3</span>
                </button>
                <button
                  className={section === "documents" ? "active" : ""}
                  onClick={() => setSection("documents")}
                >
                  <Icon name="document" /> Buat Daftar Hadir <span>3</span>
                </button>
              </div>

              <section className="panel">
                <div className="panel-head">
                  <div>
                    <h2>
                      {section === "review"
                        ? "Daftar Hasil Verifikasi Fungsional Pertama"
                        : section === "schedule"
                          ? "Jadwal Pembukaan Wasiat"
                          : "Buat Daftar Hadir Pembukaan Wasiat"}
                    </h2>
                    <p>
                      {section === "review"
                        ? "Layanan yang memerlukan pemeriksaan dan keputusan lanjutan."
                        : section === "schedule"
                          ? "Permohonan pembukaan dan pembacaan wasiat tertutup/rahasia yang menunggu tindak lanjut."
                          : "Lihat dan cetak daftar hadir pembukaan dan pembacaan wasiat untuk setiap layanan."}
                    </p>
                  </div>
                  {section === "review" && (
                    <label className="search">
                      <Icon name="search" />
                      <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Cari layanan atau pemohon..."
                      />
                    </label>
                  )}
                </div>
                <div className="table-wrap">
                  {section === "review" ? (
                    <table>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>Nomor & Jenis Layanan</th>
                          <th>Nama Pemohon</th>
                          <th>Tanggal Masuk</th>
                          <th>Verifikasi Pertama</th>
                          <th>Batas SLA</th>
                          <th>Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredServices.map((item, index) => (
                          <tr key={item.id}>
                            <td className="number">
                              {String(index + 1).padStart(2, "0")}
                            </td>
                            <td>
                              <strong className="service-id">{item.id}</strong>
                              <small className="block">{item.kind}</small>
                            </td>
                            <td>
                              <div className="person">
                                <span>{item.initials}</span>
                                <strong>{item.applicant}</strong>
                              </div>
                            </td>
                            <td>{item.received}</td>
                            <td>{item.verified}</td>
                            <td>
                              <strong>{item.due}</strong>
                              <Sla day={item.day} />
                            </td>
                            <td>
                              <div className="row-actions">
                                <button
                                  className="button outline"
                                  onClick={() => openCheckPage(item.id)}
                                >
                                  <Icon name="shield" size={16} /> Cek Verifikasi
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : section === "schedule" ? (
                    <table>
                      <thead>
                        <tr>
                          <th>No.</th>
                          <th>Nomor Layanan</th>
                          <th>Nama Pemohon</th>
                          <th>Batas SLA</th>
                          <th>Jadwal Pemohon</th>
                          <th>No. Telepon</th>
                          <th>Status & Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {scheduled.map((item, index) => {
                          const status =
                            scheduleDecisions[item.id] ?? item.status
                          return (
                            <tr key={item.id}>
                              <td className="number">
                                {String(index + 1).padStart(2, "0")}
                              </td>
                              <td>
                                <strong className="service-id">
                                  {item.id}
                                </strong>
                                <small className="block">
                                  Wasiat Tertutup/Rahasia
                                </small>
                              </td>
                              <td>
                                <strong>{item.applicant}</strong>
                              </td>
                              <td>
                                <strong>{item.due}</strong>
                                <Sla day={item.day} />
                              </td>
                              <td>
                                <strong>{item.schedule}</strong>
                                <small className="block">{item.time}</small>
                              </td>
                              <td>{item.phone}</td>
                              <td>
                                <span
                                  className={`status ${
                                    status === "Disetujui"
                                      ? "approved"
                                      : status === "Jadwal ulang"
                                        ? "rejected"
                                        : "pending"
                                  }`}
                                >
                                  {status}
                                </span>
                                <div className="row-actions spaced">
                                  <button
                                    className="button outline"
                                    onClick={() => openSchedulePage(item.id)}
                                  >
                                    <Icon name="eye" size={16} /> Lihat
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  ) : (
                    <table className="document-issuance-table">
                      <thead>
                        <tr>
                          <th>No. Urut</th>
                          <th>Nomor Layanan</th>
                          <th>Jenis Layanan</th>
                          <th>Nama Pemohon</th>
                          <th>Tanggal Masuk</th>
                          <th>Jadwal Pembukaan</th>
                          <th>SLA</th>
                          <th>Daftar Hadir</th>
                        </tr>
                      </thead>
                      <tbody>
                        {scheduled.map((item, index) => {
                          const agreed = rescheduledDetails[item.id]
                          const displayDate =
                            agreed?.saved && agreed.newDate
                              ? agreed.newDate
                              : item.schedule
                          const displayTime =
                            agreed?.saved && agreed.newDate
                              ? agreed.newTime || item.time
                              : item.time
                          return (
                            <tr key={item.id}>
                              <td className="number">
                                {String(index + 1).padStart(2, "0")}
                              </td>
                              <td>
                                <strong className="service-id">
                                  {item.serviceNumber}
                                </strong>
                                <small className="block">{item.id}</small>
                              </td>
                              <td>{item.kind}</td>
                              <td>
                                <strong>{item.applicant}</strong>
                                <small className="block">Notaris</small>
                              </td>
                              <td>{item.received}</td>
                              <td>
                                <strong>{displayDate}</strong>
                                <small className="block">{displayTime}</small>
                              </td>
                              <td>
                                <strong>{item.due}</strong>
                                <Sla day={item.day} />
                              </td>
                              <td>
                                <div className="row-actions">
                                  <button
                                    type="button"
                                    className="button outline"
                                    onClick={() => openAttendancePage(item.id)}
                                  >
                                    <Icon name="eye" size={16} /> Lihat
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  )}
                </div>
                <div className="panel-foot">
                  <span>
                    Menampilkan{" "}
                    {section === "review"
                      ? filteredServices.length
                      : scheduled.length}{" "}
                    layanan
                  </span>
                  <div>
                    <button disabled>‹</button>
                    <button className="current">1</button>
                    <button disabled>›</button>
                  </div>
                </div>
              </section>
            </>
          ) : (
            <section className="panel history-panel">
              <div className="panel-head">
                <div>
                  <h2>Daftar Riwayat Verifikasi</h2>
                  <p>
                    Seluruh layanan yang telah mendapatkan keputusan Fungsional
                    Muda.
                  </p>
                </div>
                <label className="search">
                  <Icon name="search" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Cari nomor atau jenis layanan..."
                  />
                </label>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>No.</th>
                      <th>Nomor Layanan</th>
                      <th>Jenis Layanan</th>
                      <th>Tanggal Masuk</th>
                      <th>Verifikasi Pertama</th>
                      <th>Tanggal Akhir SLA</th>
                      <th>Hasil</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredHistory.map((item, index) => (
                      <tr key={item.id}>
                        <td className="number">
                          {String(index + 1).padStart(2, "0")}
                        </td>
                        <td>
                          <strong className="service-id">{item.id}</strong>
                        </td>
                        <td>
                          <strong>{item.kind}</strong>
                        </td>
                        <td>{item.received}</td>
                        <td>{item.verified}</td>
                        <td>
                          {item.due}
                          <small className="block">14 hari kerja</small>
                        </td>
                        <td>
                          <span
                            className={`status ${
                              item.result === "Disetujui"
                                ? "approved"
                                : "rejected"
                            }`}
                          >
                            {item.result}
                          </span>
                        </td>
                        <td>
                          <button
                            className="button outline"
                            onClick={() =>
                              setModal({ type: "history", id: item.id })
                            }
                          >
                            <Icon name="eye" size={16} /> Lihat
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="panel-foot">
                <span>
                  Menampilkan {filteredHistory.length} dari {history.length}{" "}
                  riwayat
                </span>
                <div>
                  <button disabled>‹</button>
                  <button className="current">1</button>
                  <button disabled>›</button>
                </div>
              </div>
            </section>
          )}
            </>
          )}
        </div>
      </main>

      {modal?.type === "verification" &&
        (() => {
          const item = services.find((service) => service.id === modal.id)!
          return (
            <ModalShell
              title="Hasil Verifikasi Fungsional Pertama"
              subtitle={`${item.id} · ${item.applicant}`}
              onClose={() => setModal(null)}
              wide
            >
              <div className="modal-body">
                <div className="summary-strip">
                  <div>
                    <small>Jenis layanan</small>
                    <strong>{item.kind}</strong>
                  </div>
                  <div>
                    <small>Tanggal verifikasi</small>
                    <strong>{item.verified}</strong>
                  </div>
                  <div>
                    <small>Batas SLA</small>
                    <strong>{item.due}</strong>
                  </div>
                </div>
                <h3 className="subheading">Daftar Verifikasi Dokumen</h3>
                <div className="check-list">
                  {item.checks.map(([label, value], i) => (
                    <div key={label}>
                      <span
                        className={`check-mark ${
                          value === "Sesuai" ? "" : "warn"
                        }`}
                      >
                        {value === "Sesuai" ? (
                          <Icon name="check" size={15} />
                        ) : (
                          <Icon name="warning" size={15} />
                        )}
                      </span>
                      <div>
                        <strong>{label}</strong>
                        <small>
                          Dokumen #{String(i + 1).padStart(2, "0")} telah
                          diperiksa
                        </small>
                      </div>
                      <span
                        className={
                          value === "Sesuai" ? "text-green" : "text-yellow"
                        }
                      >
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="review-note">
                  <Icon name="document" />
                  <div>
                    <strong>Catatan Fungsional Pertama</strong>
                    <p>
                      Dokumen utama telah diverifikasi. Mohon tinjau kesesuaian
                      dokumen hukum dan kewenangan pembukaan wasiat.
                    </p>
                  </div>
                </div>
              </div>
              <div className="modal-actions split">
                <button
                  className="button danger-outline"
                  onClick={() => setModal({ type: "rejection", id: item.id })}
                >
                  Tolak layanan
                </button>
                <div>
                  <button
                    className="button primary"
                    onClick={() => {
                      setModal(null)
                      showToast(
                        `${item.id} disetujui. Permintaan pemesanan jadwal telah dikirim kepada pemohon`,
                      )
                    }}
                  >
                    <Icon name="calendar" size={17} /> Setuju & Kirim Jadwal
                  </button>
                </div>
              </div>
            </ModalShell>
          )
        })()}

      {modal?.type === "rejection" && (
        <ModalShell
          title="Tolak Layanan"
          subtitle={`${modal.id} · Notifikasi akan dikirim kepada pemohon`}
          onClose={() => setModal(null)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const rejectedId = modal.id
              const record: RejectionLetterRecord = {
                letterNumber: `AHU.2.UM.01.01-${rejectedId}`,
                date: "19 Mei 2025",
                reason: rejection.reason,
                repair: rejection.repair,
                verifier: "Aditya Saputra",
              }
              setRejectedRecords((current) => ({
                ...current,
                [rejectedId]: record,
              }))
              setVerificationOutcomes((current) => ({
                ...current,
                [rejectedId]: "Ditolak",
              }))
              setRejection({ reason: "", repair: "" })
              setModal({ type: "rejection-letter", id: rejectedId })
              showToast(
                "Penolakan dikirim ke pemohon. Kartu ringkasan digital siap dicetak.",
              )
            }}
          >
            <div className="modal-body form-body">
              <div className="alert-box">
                <Icon name="warning" />
                <p>
                  Pastikan alasan dan instruksi perbaikan ditulis dengan jelas
                  agar pemohon dapat segera menindaklanjuti.
                </p>
              </div>
              <label>
                Alasan penolakan <span>*</span>
                <textarea
                  required
                  value={rejection.reason}
                  onChange={(e) =>
                    setRejection({ ...rejection, reason: e.target.value })
                  }
                  placeholder="Jelaskan alasan layanan belum dapat dilanjutkan..."
                />
              </label>
              <label>
                Perbaikan yang diperlukan <span>*</span>
                <textarea
                  required
                  value={rejection.repair}
                  onChange={(e) =>
                    setRejection({ ...rejection, repair: e.target.value })
                  }
                  placeholder="Tuliskan dokumen atau informasi yang perlu diperbaiki..."
                />
              </label>
            </div>
            <div className="modal-actions split">
              <button
                type="button"
                className="button outline"
                onClick={() => {
                  if (!rejection.reason.trim() || !rejection.repair.trim()) {
                    showToast(
                      "Lengkapi Alasan penolakan dan Perbaikan yang diperlukan untuk pratinjau kartu.",
                    )
                    return
                  }
                  setModal({
                    type: "rejection-letter",
                    id: modal.id,
                    isPreviewDraft: true,
                  })
                }}
              >
                <Icon name="printer" size={16} /> Pratinjau Kartu
              </button>
              <div>
                <button
                  type="button"
                  className="button ghost"
                  onClick={() => setModal(null)}
                >
                  Batal
                </button>
                <button className="button danger">Kirim ke Pemohon</button>
              </div>
            </div>
          </form>
        </ModalShell>
      )}

      {modal?.type === "rejection-letter" &&
        (() => {
          const item = services.find((entry) => entry.id === modal.id)!
          const record: RejectionLetterRecord = modal.isPreviewDraft
            ? {
                letterNumber: `AHU.2.UM.01.01-${item.id}`,
                date: "19 Mei 2025",
                reason: rejection.reason,
                repair: rejection.repair,
                verifier: "Aditya Saputra",
              }
            : rejectedRecords[item.id] ?? {
                letterNumber: `AHU.2.UM.01.01-${item.id}`,
                date: "19 Mei 2025",
                reason: rejection.reason,
                repair: rejection.repair,
                verifier: "Aditya Saputra",
              }
          const reasonLines = record.reason
            .split("\n")
            .map((line) => line.replace(/^[-•]\s*/, "").trim())
            .filter(Boolean)
          const repairLines = record.repair
            .split("\n")
            .map((line) => line.replace(/^[-•]\s*/, "").trim())
            .filter(Boolean)

          return (
            <ModalShell
              title="Kartu Ringkasan Digital"
              subtitle={`Notifikasi Email Resmi · ${item.id} · ${item.applicant}`}
              onClose={() => setModal(null)}
              wide
            >
              <div className="letter-preview-viewport">
                <div className="digital-email-subject">
                  <span>Subjek Email</span>
                  <strong>
                    [WASIATAHU] Perbaikan Diperlukan – Permohonan {item.id}
                  </strong>
                </div>

                <article className="digital-card-paper">
                  <header className="digital-card-head">
                    <div>
                      <div className="digital-card-brand">
                        WASIAT<span>AHU</span> — Direktorat Perdata, Ditjen AHU
                      </div>
                      <p>Bukti Pemberitahuan Hasil Verifikasi Lanjutan</p>
                    </div>
                    <span className="digital-card-status">
                      DITOLAK SEMENTARA · PERLU PERBAIKAN
                    </span>
                  </header>

                  <div className="digital-card-body">
                    <p className="digital-card-greeting">
                      Halo <strong>{item.applicant}</strong>,
                    </p>
                    <p className="digital-card-intro">
                      Permohonan layanan wasiat Anda telah diperiksa oleh{" "}
                      <strong>Fungsional Muda</strong> dan saat ini memerlukan
                      perbaikan sebelum dapat dilanjutkan.
                    </p>

                    <table className="digital-card-table">
                      <tbody>
                        <tr>
                          <td>Nomor Layanan</td>
                          <td>
                            <strong>{item.id}</strong>
                          </td>
                        </tr>
                        <tr>
                          <td>Jenis Layanan</td>
                          <td>{item.kind}</td>
                        </tr>
                        <tr>
                          <td>Tanggal Masuk</td>
                          <td>{item.received}</td>
                        </tr>
                        <tr>
                          <td>Tanggal Pemeriksaan</td>
                          <td>
                            {record.date} (oleh {record.verifier} – Fungsional
                            Muda)
                          </td>
                        </tr>
                        <tr>
                          <td>Batas Akhir SLA</td>
                          <td>
                            <strong>{item.due}</strong>
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    <section className="digital-card-box reason">
                      <h5>Alasan Penolakan (Hasil Verifikasi)</h5>
                      <ol>
                        {reasonLines.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ol>
                    </section>

                    <section className="digital-card-box repair">
                      <h5>Petunjuk Perbaikan yang Diperlukan</h5>
                      <ol>
                        {repairLines.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ol>
                    </section>

                    <div className="digital-card-cta">
                      <button
                        type="button"
                        className="button primary"
                        onClick={() =>
                          showToast(
                            "Tautan ini akan mengarahkan pemohon ke portal Aplikasi PanduBHP (tahap berikutnya).",
                          )
                        }
                      >
                        Lihat Progres &amp; Perbaiki di Aplikasi PanduBHP →
                      </button>
                      <small>
                        Tautan portal layanan PanduBHP pada badan email
                        notifikasi pemohon.
                      </small>
                    </div>
                  </div>

                  <footer className="digital-card-foot">
                    Harap segera melengkapi perbaikan sebelum{" "}
                    <strong>{item.due}</strong> agar layanan dapat diproses
                    kembali. Pesan ini merupakan bukti pemberitahuan resmi
                    otomatis dari Sistem WASIATAHU.
                  </footer>
                </article>
              </div>
              <div className="modal-actions split">
                {modal.isPreviewDraft ? (
                  <button
                    type="button"
                    className="button outline"
                    onClick={() => setModal({ type: "rejection", id: item.id })}
                  >
                    <Icon name="arrow-left" size={16} /> Kembali Edit
                  </button>
                ) : (
                  <button
                    type="button"
                    className="button ghost"
                    onClick={() => setModal(null)}
                  >
                    Tutup
                  </button>
                )}
                <div>
                  <button
                    type="button"
                    className="button primary"
                    onClick={() => {
                      const content = buildRejectionLetterHtml(item, record)
                      if (
                        !printLetterInFrame(
                          `Kartu Pemberitahuan ${item.id}`,
                          content,
                        )
                      ) {
                        showToast(
                          "Gagal membuka dialog cetak. Coba lagi.",
                        )
                      }
                    }}
                  >
                    <Icon name="printer" size={16} /> Print Kartu Pemberitahuan
                  </button>
                </div>
              </div>
            </ModalShell>
          )
        })()}

      {modal?.type === "schedule-detail" &&
        (() => {
          const item = scheduled.find((entry) => entry.id === modal.id)!
          const status = scheduleDecisions[item.id] ?? item.status
          return (
            <ModalShell
              title="Detail Pengajuan Jadwal"
              subtitle={`${item.id} · ${item.applicant}`}
              onClose={() => setModal(null)}
              wide
            >
              <div className="modal-body">
                <div className="schedule-date">
                  <div>
                    <Icon name="calendar" size={24} />
                  </div>
                  <section>
                    <small>Jadwal yang diajukan pemohon</small>
                    <h3>{item.schedule}</h3>
                    <p>{item.time}</p>
                  </section>
                </div>
                <div className="detail-grid">
                  <div>
                    <small>Nomor telepon</small>
                    <strong>{item.phone}</strong>
                  </div>
                  <div>
                    <small>Batas SLA</small>
                    <strong>{item.due}</strong>
                  </div>
                </div>
                <div className="schedule-decision-list">
                  <section
                    className={`schedule-decision-row ${
                      status === "Disetujui"
                        ? "approved"
                        : status === "Jadwal ulang"
                          ? "rejected"
                          : ""
                    }`}
                  >
                    <span className="decision-number">01</span>
                    <div className="decision-icon">
                      <Icon name="check" />
                    </div>
                    <div className="decision-copy">
                      <strong>
                        Persetujuan Pengajuan Jadwal oleh Kepala BHP Surabaya
                      </strong>
                      <p>
                        Kepala BHP Surabaya meninjau jadwal yang diajukan
                        pemohon dan memberikan keputusan persetujuan.
                      </p>
                    </div>
                    <div className="decision-action">
                      {status === "Disetujui" ? (
                        <span className="decision-status approved">
                          <Icon name="check" size={14} /> Disetujui
                        </span>
                      ) : status === "Jadwal ulang" ? (
                        <span className="decision-status rejected">
                          Ditolak
                        </span>
                      ) : (
                        <button
                          className="button primary"
                          onClick={() => {
                            setScheduleDecisions((current) => ({
                              ...current,
                              [item.id]: "Disetujui",
                            }))
                            showToast(
                              "Pengajuan jadwal disetujui oleh Kepala BHP Surabaya",
                            )
                          }}
                        >
                          <Icon name="check" size={16} /> Setujui Pengajuan
                        </button>
                      )}
                    </div>
                  </section>

                  <section
                    className={`schedule-decision-row ${
                      status === "Jadwal ulang"
                        ? "reschedule"
                        : status === "Disetujui"
                          ? "inactive"
                          : ""
                    }`}
                  >
                    <span className="decision-number">02</span>
                    <div className="decision-icon">
                      <Icon name="clock" />
                    </div>
                    <div className="decision-copy">
                      <strong>Penjadwalan Ulang oleh Verifikator</strong>
                      <p>
                        Jika ditolak, verifikator wajib menghubungi pemohon
                        melalui telepon sebelum menentukan jadwal baru secara
                        manual.
                      </p>
                    </div>
                    <div className="decision-action">
                      {status === "Disetujui" ? (
                        <span className="decision-status muted">
                          Tidak diperlukan
                        </span>
                      ) : status === "Jadwal ulang" ? (
                        <>
                          <span className="decision-status pending">
                            Perlu jadwal baru
                          </span>
                          <a
                            className="button outline"
                            href={`tel:${item.phone.replaceAll(" ", "")}`}
                          >
                            Hubungi Pemohon
                          </a>
                        </>
                      ) : (
                        <button
                          className="button danger-outline"
                          onClick={() => {
                            setScheduleDecisions((current) => ({
                              ...current,
                              [item.id]: "Jadwal ulang",
                            }))
                            showToast(
                              "Pengajuan ditolak. Hubungi pemohon sebelum menjadwalkan ulang.",
                            )
                          }}
                        >
                          Tolak & Jadwalkan Ulang
                        </button>
                      )}
                    </div>
                  </section>
                </div>
              </div>
              <div className="modal-actions split">
                <button
                  className="button outline"
                  onClick={() =>
                    setModal({ type: "schedule-letter", id: item.id })
                  }
                >
                  <Icon name="document" size={17} /> Pratinjau Format Surat
                </button>
                <button
                  className="button primary"
                  onClick={() => printScheduleRequest(item)}
                >
                  <Icon name="printer" size={17} /> Print Pengajuan
                </button>
              </div>
            </ModalShell>
          )
        })()}

      {modal?.type === "schedule-letter" &&
        (() => {
          const item = scheduled.find((entry) => entry.id === modal.id)!
          return (
            <ModalShell
              title="Pratinjau Persetujuan Jadwal"
              subtitle={`${item.id} · ${item.applicant} · Format Lembar Persetujuan`}
              onClose={() => setModal(null)}
              wide
            >
              <div className="letter-preview-viewport">
                <div className="schedule-paper">
                  <header className="schedule-paper-header">
                    <div>PERSETUJUAN JADWAL</div>
                    <div>
                      PEMBUKAAN DAN PEMBACAAN WASIAT TERTUTUP/RAHASIA
                    </div>
                    <div>No Layanan: {item.serviceNumber}</div>
                  </header>

                  <div className="schedule-paper-recipient">
                    <div>Kepada Yth.</div>
                    <div>
                      <strong>Kepala BHP Surabaya</strong>
                    </div>
                    <div>di Tempat</div>
                  </div>

                  <p className="schedule-paper-intro">
                    Disampaikan pengajuan jadwal pembukaan dan pembacaan wasiat
                    tertutup/rahasia dari pemohon untuk mendapatkan persetujuan
                    dan perintah lebih lanjut, dengan rincian:
                  </p>

                  <table className="schedule-paper-details">
                    <tbody>
                      <tr>
                        <td>Nama pemohon</td>
                        <td>:{item.applicant}</td>
                      </tr>
                      <tr>
                        <td>Nomor telepon</td>
                        <td>:{item.phone}</td>
                      </tr>
                      <tr>
                        <td>Jadwal yang diajukan</td>
                        <td>
                          :{item.schedule}, {item.time}
                        </td>
                      </tr>
                      <tr>
                        <td>Batas akhir SLA</td>
                        <td>:{item.due}</td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="schedule-paper-section-title">
                    PERSETUJUAN / PENJADWALAN ULANG
                  </div>

                  <div className="schedule-paper-dashed">
                    <div className="schedule-paper-checkline">
                      <span className="schedule-paper-checkbox" />
                      <span>Jadwal disetujui</span>
                    </div>
                    <div className="schedule-paper-checkline">
                      <span className="schedule-paper-checkbox" />
                      <span>
                        Jadwal ulang secara manual setelah menghubungi pemohon
                      </span>
                    </div>
                    <div className="schedule-paper-subline">
                      Tanggal yang diajukan: ........................................
                    </div>
                    <div className="schedule-paper-note">
                      <div>
                        Catatan <em>(coret salah satu)</em>:
                      </div>
                      <div>Dihadiri langsung</div>
                      <div>Diwakilkan</div>
                    </div>
                  </div>

                  <div className="schedule-paper-power-heading">
                    Perintah Penunjukan <strong>Kuasa</strong>
                  </div>
                  <p className="schedule-paper-power-intro">
                    Apabila pembukaan dan pembacaan wasiat tertutup/rahasia
                    diwakilkan, Kepala BHP Surabaya wajib menunjuk pegawai untuk
                    bertindak sebagai kuasa dalam pelaksanaan pembukaan dan
                    pembacaan wasiat tersebut di atas, yaitu:
                  </p>

                  <table className="schedule-paper-table">
                    <thead>
                      <tr>
                        <th style={{ width: 48 }}>No.</th>
                        <th>Nama</th>
                        <th style={{ width: "44%" }}>Jabatan</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="center">1</td>
                        <td></td>
                        <td></td>
                      </tr>
                      <tr>
                        <td className="center">2</td>
                        <td></td>
                        <td></td>
                      </tr>
                      <tr>
                        <td colSpan={3} className="table-note">
                          <strong>Catatan:</strong>
                          <br />
                          <em>
                            Apabila disaat yang bersamaan, pegawai di nomor 1
                            berhalangan, maka pegawai yang ditunjuk untuk
                            pembukaan dan pembacaan wasiat tertutup/rahasia
                            adalah pegawai yang tercantum di nomor selanjutnya.
                          </em>
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="schedule-paper-signature">
                    <div>Sidoarjo, .......-.......-.........</div>
                    <div>
                      Kepala <strong>BHP Surabaya</strong>
                    </div>
                    <div className="sign-space" />
                    <div>
                      <strong>Hendra Andy Satya Gurning</strong>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-actions split">
                <button
                  type="button"
                  className="button outline"
                  onClick={() => setModal(null)}
                >
                  <Icon name="arrow-left" size={16} /> Kembali
                </button>
                <button
                  type="button"
                  className="button primary"
                  onClick={() => printScheduleRequest(item)}
                >
                  <Icon name="printer" size={16} /> Print Persetujuan Jadwal
                </button>
              </div>
            </ModalShell>
          )
        })()}

      {modal?.type === "follow-up" && (
        <ModalShell
          title="Tindak Lanjut Pembukaan"
          subtitle={`${modal.id} · Penetapan dokumen hukum`}
          onClose={() => {
            setModal(null)
            setPowerRequired(false)
            setSelectedDelegates([])
          }}
          wide={powerRequired}
        >
          <div className="modal-body">
            {!powerRequired ? (
              <>
                <div className="question-card">
                  <div className="question-icon">
                    <Icon name="document" />
                  </div>
                  <h3>Apakah diperlukan surat kuasa?</h3>
                  <p>
                    Tentukan kebutuhan surat kuasa untuk proses pembukaan wasiat
                    tertutup.
                  </p>
                </div>
                <div className="choice-grid">
                  <button
                    onClick={() => {
                      const targetId = modal.id
                      setModal(null)
                      setPowerNeededStatus((current) => ({
                        ...current,
                        [targetId]: "yes",
                      }))
                      openPowerPage(targetId)
                    }}
                  >
                    <span>
                      <Icon name="check" />
                    </span>
                    <strong>Ya, diperlukan</strong>
                    <small>
                      Menuju halaman Surat Kuasa untuk memilih penerima kuasa.
                    </small>
                  </button>
                  <button
                    onClick={() => {
                      const targetId = modal.id
                      setModal(null)
                      setPowerNeededStatus((current) => ({
                        ...current,
                        [targetId]: "no",
                      }))
                      setActiveScheduleId(null)
                      setActivePowerId(null)
                      setPage("verification")
                      setSection("documents")
                      showToast(
                        "Proses dilanjutkan tanpa surat kuasa ke Penerbitan Dokumen",
                      )
                    }}
                  >
                    <span>
                      <Icon name="close" />
                    </span>
                    <strong>Tidak diperlukan</strong>
                    <small>Lanjut langsung ke halaman Penerbitan Dokumen.</small>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="delegate-heading">
                  <button
                    className="back-button"
                    onClick={() => {
                      setPowerRequired(false)
                      setSelectedDelegates([])
                    }}
                  >
                    ‹
                  </button>
                  <div>
                    <h3>Pilih Pegawai sebagai Kuasa</h3>
                    <p>
                      Centang satu atau lebih pegawai untuk dicantumkan dalam
                      surat kuasa pembukaan wasiat.
                    </p>
                  </div>
                  <span>{selectedDelegates.length} dipilih</span>
                </div>
                <div className="delegate-table-wrap">
                  <table className="delegate-table">
                    <thead>
                      <tr>
                        <th aria-label="Pilih"></th>
                        <th>Nama Pegawai</th>
                        <th>NIP</th>
                        <th>Jabatan</th>
                      </tr>
                    </thead>
                    <tbody>
                      {delegates.map((delegate) => {
                        const selected = selectedDelegates.includes(delegate.id)
                        return (
                          <tr
                            key={delegate.id}
                            className={selected ? "selected" : ""}
                            onClick={() =>
                              setSelectedDelegates((current) =>
                                selected
                                  ? current.filter((id) => id !== delegate.id)
                                  : [...current, delegate.id],
                              )
                            }
                          >
                            <td>
                              <input
                                type="checkbox"
                                checked={selected}
                                onChange={() => undefined}
                                aria-label={`Pilih ${delegate.name}`}
                              />
                            </td>
                            <td>
                              <strong>{delegate.name}</strong>
                            </td>
                            <td>{delegate.id}</td>
                            <td>{delegate.role}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="selection-note">
                  <Icon name="document" />
                  <p>
                    Nama pegawai terpilih akan tercantum sebagai penerima kuasa
                    pada surat yang ditandatangani Kepala Kantor.
                  </p>
                </div>
              </>
            )}
          </div>
          {powerRequired && (
            <div className="modal-actions">
              <button
                className="button ghost"
                onClick={() => {
                  setPowerRequired(false)
                  setSelectedDelegates([])
                }}
              >
                Kembali
              </button>
              <button
                className="button primary"
                disabled={selectedDelegates.length === 0}
                onClick={() => printPowerOfAttorney(modal.id)}
              >
                <Icon name="printer" size={17} /> Print Surat Kuasa
              </button>
            </div>
          )}
        </ModalShell>
      )}

      {modal?.type === "history" &&
        (() => {
          const item = history.find((entry) => entry.id === modal.id)!
          return (
            <ModalShell
              title="Daftar Dokumen Hukum"
              subtitle={`${item.id} · Sesuai kewenangan Fungsional Muda`}
              onClose={() => setModal(null)}
            >
              <div className="modal-body">
                <div className="history-result">
                  <span
                    className={`status ${
                      item.result === "Disetujui" ? "approved" : "rejected"
                    }`}
                  >
                    {item.result}
                  </span>
                  <div>
                    <small>Keputusan akhir</small>
                    <strong>{item.kind}</strong>
                  </div>
                </div>
                <h3 className="subheading">Dokumen dan hasil pemeriksaan</h3>
                <div className="document-list">
                  <div>
                    <span>
                      <Icon name="document" />
                    </span>
                    <div>
                      <strong>Konsep daftar hadir pembukaan wasiat</strong>
                      <small>{item.attendance}</small>
                    </div>
                    <Icon name="check" className="doc-check" />
                  </div>
                  <div>
                    <span>
                      <Icon name="document" />
                    </span>
                    <div>
                      <strong>Surat Kuasa</strong>
                      <small>{item.power}</small>
                    </div>
                    <Icon name="check" className="doc-check" />
                  </div>
                </div>
                <div className="detail-grid">
                  <div>
                    <small>Tanggal masuk</small>
                    <strong>{item.received}</strong>
                  </div>
                  <div>
                    <small>Verifikasi pertama</small>
                    <strong>{item.verified}</strong>
                  </div>
                  <div>
                    <small>Akhir SLA</small>
                    <strong>{item.due}</strong>
                  </div>
                </div>
              </div>
              <div className="modal-actions">
                <button
                  className="button primary"
                  onClick={() => setModal(null)}
                >
                  Selesai
                </button>
              </div>
            </ModalShell>
          )
        })()}

      {toast && (
        <div className="toast">
          <span>
            <Icon name="check" size={16} />
          </span>
          {toast}
        </div>
      )}
    </div>
  )
}
