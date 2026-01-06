// src/pages/Home.jsx
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="space-y-16">

      {/* Hero */}
      <section className="bg-green-800 text-white rounded-2xl px-6 py-12 md:py-16 shadow-lg">
        <div className="max-w-4xl space-y-6">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Pondok Pesantren Rancaherang
          </h1>
          <p className="text-lg md:text-xl text-green-100 leading-relaxed">
            Pesantren berbasis manhaj salaf yang memfokuskan pendidikan pada
            kajian kitab kuning, pembinaan adab, serta kehidupan santri yang
            sederhana dan disiplin.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/profil"
              className="bg-white text-green-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Profil Pesantren
            </Link>
            <Link
              to="/program"
              className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-800 transition"
            >
              Sistem Pendidikan
            </Link>
          </div>
        </div>
      </section>

      {/* Ringkasan Identitas */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
        <div className="bg-white p-6 rounded-xl shadow border">
          <h3 className="text-lg font-semibold mb-2 text-green-700">
            Manhaj Salaf
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Pendidikan berlandaskan Al-Qur’an dan As-Sunnah dengan pemahaman
            salafus shalih, tanpa kurikulum umum formal.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border">
          <h3 className="text-lg font-semibold mb-2 text-green-700">
            Kajian Kitab Kuning
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Pembelajaran terfokus pada tauhid, fiqih, dan ilmu alat sebagai
            pondasi memahami kitab-kitab ulama.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border">
          <h3 className="text-lg font-semibold mb-2 text-green-700">
            Kehidupan Santri
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            Hidup sederhana di kobong, memasak bergantian, makan bersama,
            serta pembiasaan disiplin dan kebersamaan.
          </p>
        </div>
      </section>

      {/* Cuplikan Aktivitas */}
      <section className="bg-gray-50 rounded-2xl px-6 py-12">
        <div className="max-w-5xl mx-auto space-y-8">
          <h2 className="text-2xl md:text-3xl font-bold text-center">
            Gambaran Kegiatan Harian
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="font-semibold text-green-700 mb-2">
                Jadwal Ilmu dan Ibadah
              </h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Subuh: setoran dan sorogan</li>
                <li>• Pagi: kajian alat</li>
                <li>• Siang: kajian tauhid</li>
                <li>• Malam: kajian fiqih</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h4 className="font-semibold text-green-700 mb-2">
                Kemandirian dan Kebersamaan
              </h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Santri dibiasakan mengatur kebutuhan sehari-hari secara mandiri,
                mulai dari memasak, menjaga kebersihan, hingga berkegiatan di
                kebun pesantren.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Bawah */}
      <section className="text-center space-y-4 px-4">
        <h2 className="text-2xl font-bold">
          Ingin Mengenal Pesantren Lebih Jauh?
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Informasi lengkap mengenai sistem pendidikan, fasilitas, dan tata
          kehidupan pesantren dapat dilihat pada halaman berikut.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            to="/fasilitas"
            className="px-6 py-3 rounded-lg bg-green-700 text-white hover:bg-green-800 transition"
          >
            Fasilitas
          </Link>
          <Link
            to="/kontak"
            className="px-6 py-3 rounded-lg border border-green-700 text-green-700 hover:bg-green-700 hover:text-white transition"
          >
            Kontak
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;
