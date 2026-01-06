// src/components/Footer.jsx
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Tentang Pesantren */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-white">
              Pondok Pesantren Rancaherang
            </h3>
            <p className="text-sm leading-relaxed text-gray-300">
              Pesantren berbasis manhaj salaf yang memfokuskan pendidikan pada
              kajian kitab kuning, pembinaan adab, dan kehidupan santri yang
              sederhana serta disiplin.
            </p>
          </div>

          {/* Alamat */}
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">
              Alamat
            </h4>
            <address className="not-italic text-sm text-gray-300 leading-relaxed">
              Jalan Cibogo Atas<br />
              Kelurahan Sukawarna<br />
              Kecamatan Sukajadi<br />
              Kota Bandung
            </address>
          </div>

          {/* Informasi */}
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-white">
              Informasi
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">
              Kunjungan dan komunikasi dengan pihak pesantren dilakukan
              sesuai ketentuan dan adab yang berlaku.
            </p>
            <p className="text-sm text-gray-400">
              Informasi kontak resmi dapat dilihat pada halaman Kontak.
            </p>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Pondok Pesantren Rancaherang.  
          <span className="block mt-1">
            Seluruh aktivitas pendidikan berlandaskan Al-Qur’an dan As-Sunnah.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
