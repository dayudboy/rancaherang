// src/pages/Program.jsx
const Program = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-14">

      {/* Header */}
      <header className="space-y-4 border-b pb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-green-800">
          Program Pendidikan
        </h1>
        <p className="text-gray-600 max-w-3xl leading-relaxed">
          Program pendidikan Pondok Pesantren Rancaherang difokuskan pada
          penguasaan ilmu-ilmu syar’i melalui kajian kitab kuning, pembiasaan
          ibadah, serta pembinaan adab dan kedisiplinan santri.
        </p>
      </header>

      {/* Fokus Kajian */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Bidang Kajian Utama
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
          <li>• Tauhid dan aqidah Ahlus Sunnah wal Jama’ah</li>
          <li>• Fiqih ibadah dan muamalah</li>
          <li>• Ilmu alat (nahwu dan sharaf)</li>
          <li>• Kajian kitab kuning bertahap</li>
          <li>• Adab dan akhlak santri</li>
        </ul>
      </section>

      {/* Sistem Pembelajaran */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Sistem Pembelajaran
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Pembelajaran dilakukan secara halaqah dan sorogan dengan penekanan
          pada ketekunan membaca kitab, pemahaman makna, serta bimbingan langsung
          dari pengajar.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Tidak diberlakukan sistem kelas formal atau jenjang waktu tertentu.
          Kemajuan santri ditentukan oleh kesungguhan, kedisiplinan, dan kemampuan
          dalam memahami pelajaran.
        </p>
      </section>

      {/* Jadwal Kajian */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Jadwal Kajian Harian
        </h2>
        <ul className="space-y-2 text-gray-700">
          <li>• Subuh: setoran dan sorogan</li>
          <li>• Pukul 08.00: kajian alat (nahwu dan sharaf)</li>
          <li>• Pukul 13.30: kajian tauhid</li>
          <li>• Ba’da maghrib: kajian fiqih</li>
        </ul>
        <p className="text-sm text-gray-500">
          Jadwal dapat menyesuaikan kondisi dan kebijakan pesantren.
        </p>
      </section>

      {/* Pembinaan Santri */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Pembinaan dan Kemandirian
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Selain kegiatan belajar, santri dibina untuk hidup mandiri dan
          bertanggung jawab melalui kegiatan harian seperti memasak bergantian,
          menjaga kebersihan, serta berkegiatan di kebun pesantren.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Seluruh aktivitas diarahkan untuk membentuk pribadi yang disiplin,
          sederhana, dan beradab.
        </p>
      </section>

    </div>
  );
};

export default Program;
