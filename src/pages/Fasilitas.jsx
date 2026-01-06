// src/pages/Fasilitas.jsx
const Fasilitas = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-14">

      {/* Header */}
      <header className="space-y-4 border-b pb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-green-800">
          Fasilitas Pesantren
        </h1>
        <p className="text-gray-600 max-w-3xl leading-relaxed">
          Fasilitas Pondok Pesantren Rancaherang disediakan secara sederhana
          untuk menunjang kegiatan belajar, ibadah, dan kehidupan santri
          sehari-hari.
        </p>
      </header>

      {/* Masjid */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Masjid Pesantren
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Masjid menjadi pusat kegiatan utama pesantren, digunakan untuk shalat
          berjamaah, kajian ilmu, dan berbagai aktivitas ibadah santri.
        </p>
      </section>

      {/* Madrasah */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Madrasah dan Ruang Belajar
        </h2>
        <ul className="space-y-2 text-gray-700">
          <li>• Madrasah besar yang berada di pinggir masjid</li>
          <li>• Madrasah kecil di rumah guru</li>
          <li>• Ruang madrasah di lantai dua</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Ruang-ruang ini digunakan untuk kajian kitab, sorogan, dan kegiatan
          belajar santri sesuai jadwal pesantren.
        </p>
      </section>

      {/* Asrama */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Asrama (Kobong) Santri
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Santri tinggal di kobong dengan ukuran rata-rata 3 x 4 meter yang
          diisi oleh 1 hingga 3 orang. Kehidupan di asrama dijalani secara
          sederhana dan mandiri.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Area jemuran tersedia di lantai dua bagian belakang kobong.
        </p>
      </section>

      {/* Dapur */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Dapur Bersama
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Tersedia dapur bersama yang digunakan oleh santri untuk memasak secara
          bergantian. Untuk santriyah, dapur berada di area kobong santriyah.
        </p>
      </section>

      {/* Kebun */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Kebun Pesantren
        </h2>
        <p className="text-gray-700 leading-relaxed">
          Pesantren memiliki area kebun yang dilengkapi saung. Kebun ini
          digunakan sebagai sarana belajar menanam dan memanen, sekaligus
          melatih kemandirian santri.
        </p>
      </section>

      {/* Keamanan dan Penunjang */}
      <section className="bg-white rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-green-700">
          Fasilitas Penunjang
        </h2>
        <ul className="space-y-2 text-gray-700">
          <li>• Sistem keamanan CCTV 24 jam</li>
          <li>• Area parkir pesantren</li>
          <li>• Empat kamar mandi bersama</li>
          <li>• Masjid dan lingkungan pesantren yang luas</li>
          <li>• Akses WiFi berbayar dengan jadwal penggunaan tertentu</li>
          <li>• Listrik dengan iuran bulanan santri</li>
        </ul>
      </section>

    </div>
  );
};

export default Fasilitas;
