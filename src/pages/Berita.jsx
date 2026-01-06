// src/pages/Berita.jsx
const Berita = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">

      {/* Header */}
      <header className="space-y-4 border-b pb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-green-800">
          Berita & Kegiatan
        </h1>
        <p className="text-gray-600 max-w-3xl leading-relaxed">
          Halaman ini memuat informasi kegiatan dan pengumuman resmi Pondok
          Pesantren Rancaherang.
        </p>
      </header>

      {/* Empty State */}
      <section className="bg-white rounded-xl shadow p-10 text-center space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Belum Ada Berita yang Dipublikasikan
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto leading-relaxed">
          Saat ini belum terdapat berita atau kegiatan yang dipublikasikan
          melalui website. Informasi akan ditampilkan apabila telah tersedia
          dan ditetapkan secara resmi oleh pihak pesantren.
        </p>
        <p className="text-sm text-gray-500">
          Untuk informasi terbaru, silakan menghubungi pihak pesantren melalui
          halaman Kontak.
        </p>
      </section>

    </div>
  );
};

export default Berita;
