/** Only substantiated project notes belong here; unknown details are deliberately omitted. */
export type ProjectDetails = { context: string; contribution?: string; notes?: string };

export const projectDetails: Record<string, ProjectDetails> = {
  'payung-saat-cerah': {
    context: 'Karya film pendek untuk Finvoice 2026 dengan subtema Antisipasi yang tak terprediksi. Konflik laptop rusak menghubungkan kesiapan finansial dan kebiasaan menabung dengan metafora payung.',
    contribution: 'Mengembangkan konsep cerita dan skenario, menyiapkan produksi, merekam gambar, serta menyunting film dan audio untuk publikasi digital.',
    notes: 'Film telah dipublikasikan dan disubmit untuk kompetisi. Belum ada klaim penghargaan. Ilustrasi judul dibuat sebagai kartu portofolio, bukan poster resmi.',
  },
  'marketwatch-id-lite': {
    context: 'Proyek independen untuk memantau anomali harga dan volume pada data saham sintetis, bukan sinyal investasi aktual.',
    contribution: 'Mengembangkan dashboard dan API FastAPI, deteksi berbasis baseline historis, kategorisasi alert, serta evaluasi berdasarkan label ground truth sintetis.',
  },
  'citi-bike-nyc': {
    context: 'Proyek akademik tim mengenai pola mobilitas bike-sharing di New York City.',
    contribution: 'Menganalisis pola perjalanan weekday dan weekend dan menyajikan temuan melalui visualisasi interaktif.',
  },
  'dompet': {
    context: 'Dompet dirancang untuk pengelolaan keuangan pribadi dengan pemisahan yang jelas antara pemasukan, pengeluaran, transfer antar-rekening, dan rencana alokasi bulanan.',
    contribution: 'Merancang antarmuka dan alur produk, mengembangkan fitur multi-rekening, pencatatan transaksi, laporan, penyimpanan IndexedDB, backup JSON, ekspor CSV, serta opsi autentikasi dan penyimpanan cloud berbasis Firebase.',
    notes: 'Dokumentasi proyek mencatat 9/9 uji domain dan 18/18 uji Security Rules lulus pada 23 November 2026. Verifikasi end-to-end login dan sinkronisasi lintas perangkat di produksi masih tertunda. Ilustrasi yang ditampilkan merupakan konsep UI, bukan tangkapan layar produksi.',
  },
  'pollusafe-app': {
    context: 'Pollusafe membantu pengguna memantau indeks kualitas udara dan informasi lingkungan melalui aplikasi mobile.',
    contribution: 'Kontribusiku berfokus pada pengembangan frontend aplikasi. Pekerjaan tim di luar frontend tidak diklaim sebagai kontribusi pribadiku.',
    notes: 'Repository kolaborasi mencakup antarmuka mobile, peta kualitas udara, dan fitur terkait informasi AQI.',
  },
  'wave-education': {
    context: 'Wave Education adalah platform pembelajaran pemrograman dengan kursus, kuis, dan sistem poin.',
    contribution: 'Aku berkontribusi pada pengembangan frontend web, bukan backend layanan.',
    notes: 'Repository tim menyertakan proyek frontend Flutter Web dan backend secara terpisah.',
  },
  'money-mate': {
    context: 'Money Mate mendukung pencatatan pengeluaran pribadi melalui aplikasi mobile dan website.',
    contribution: 'Kontribusi pribadiku mencakup frontend aplikasi mobile dan frontend website. Pengembangan backend merupakan bagian terpisah dari pekerjaan tim.',
    notes: 'Repository berisi direktori proyek mobile dan website.',
  },
  'badminton-pose-ai': {
    context: 'Riset klasifikasi gerakan bulu tangkis menggunakan pose landmarks dari rangkaian frame video.',
    contribution: 'Mengembangkan dan mengevaluasi pendekatan CNN-LSTM untuk klasifikasi pose dinamis sebagai proyek penelitian.',
    notes: 'Model enam kelas berbasis MediaPipe dan CNN-LSTM mencapai sekitar 76% accuracy dan macro F1-score 0,77. Penelitian bersama Bedy Purnama dipresentasikan pada IEEE ICICyTA 2025.',
  },
  'xauusd-forecasting': {
    context: 'Penelitian tesis tentang prediksi harga emas XAU/USD pada horizon satu dan tiga hari perdagangan dengan data harga dan sentimen berita keuangan.',
    contribution: 'Merancang metodologi penelitian, persiapan data multimodal, dan eksperimen model TCN dengan fitur sentimen FinBERT.',
    notes: 'Status: penelitian masih berlangsung. Hasil final belum ditampilkan karena belum tersedia.',
  },
};
