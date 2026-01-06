// src/pages/Profil.jsx
const Profil = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-12">
      {/* Header */}
      <header className="space-y-4 border-b pb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-green-800">
          Profil Pondok Pesantren Rancaherang
        </h1>
        <p className="text-gray-600 leading-relaxed max-w-3xl">
          Pondok Pesantren Rancaherang adalah pesantren berbasis manhaj salaf
          yang memfokuskan pendidikan pada penguasaan ilmu syar’i melalui
          kajian kitab kuning, pembinaan adab, serta pembiasaan hidup sederhana
          dan disiplin.
        </p>
      </header>

      {/* Manhaj & Fokus Pendidikan */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Manhaj dan Fokus Pendidikan
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Pesantren ini berpegang pada Al-Qur’an dan As-Sunnah dengan pemahaman
          salafus shalih. Pendidikan difokuskan pada ilmu-ilmu dasar agama
          seperti aqidah, fiqih, tauhid, dan alat (nahwu–sharaf) sebagai pondasi
          utama dalam memahami kitab-kitab ulama.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Tidak diselenggarakan pendidikan umum formal. Seluruh waktu dan
          aktivitas santri diarahkan untuk menuntut ilmu syar’i, ibadah, dan
          pembinaan akhlak.
        </p>
      </section>

      {/* Sistem Pembelajaran */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Sistem Pembelajaran
        </h2>
        <ul className="space-y-3 text-gray-700">
          <li>• Subuh: setoran dan sorogan kitab</li>
          <li>• Pukul 08.00: kajian alat (nahwu dan sharaf)</li>
          <li>• Pukul 13.30: kajian tauhid</li>
          <li>• Ba’da maghrib: kajian fiqih</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Metode pembelajaran menekankan kedisiplinan, ketekunan, dan keterlibatan
          aktif santri dalam membaca serta memahami kitab secara bertahap.
        </p>
      </section>

      {/* Kehidupan Santri */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Kehidupan Santri
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Santri tinggal di kobong berukuran rata-rata 3 x 4 meter yang diisi
          oleh 1 hingga 3 orang. Kehidupan dijalani secara sederhana dan
          kolektif, termasuk memasak secara bergantian serta makan bersama
          dalam satu nampan.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Pesantren menyediakan dapur bersama, area jemuran di lantai dua,
          serta kebun pesantren yang digunakan untuk belajar menanam dan
          memanen sebagai bagian dari pendidikan kemandirian.
        </p>
      </section>

      {/* Lingkungan & Ketertiban */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Lingkungan dan Ketertiban
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Lingkungan pesantren dijaga dengan aturan yang jelas, termasuk
          pemisahan santri dan santriyah dalam satu majelis menggunakan hijab
          atau pembatas. Keamanan didukung dengan sistem CCTV 24 jam.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Tersedia masjid yang luas, madrasah besar di pinggir masjid, madrasah
          kecil di rumah guru, serta ruang madrasah di lantai dua untuk menunjang
          kegiatan belajar.
        </p>
      </section>
    </div>
  );
};

export default Profil;
