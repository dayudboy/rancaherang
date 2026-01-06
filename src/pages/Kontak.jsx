import { useState } from "react";

const Kontak = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    subject: "",
    message: "",
  });

  // Nomor WhatsApp resmi pesantren
  // Format internasional (tanpa +)
  const whatsappNumber = "62895351427700";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
*PESAN DARI WEBSITE PONDOK PESANTREN RANCAHERANG*

Nama: ${formData.name}
Nomor WhatsApp: ${formData.phone}
Subjek: ${formData.subject}

Pesan:
${formData.message}
    `.trim();

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");

    setFormData({
      name: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">

      {/* Header */}
      <header className="space-y-4 border-b pb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-green-800">
          Kontak Pesantren
        </h1>
        <p className="text-gray-600 max-w-3xl leading-relaxed">
          Informasi dan komunikasi resmi Pondok Pesantren Rancaherang
          disampaikan melalui kontak di bawah ini.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Informasi Kontak */}
        <section className="space-y-6">
          <div className="bg-white rounded-xl shadow p-6 space-y-3">
            <h2 className="text-xl font-semibold text-green-700">
              Alamat Pesantren
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Jalan Cibogo Atas<br />
              Kelurahan Sukawarna<br />
              Kecamatan Sukajadi<br />
              Kota Bandung
            </p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 space-y-3">
            <h2 className="text-xl font-semibold text-green-700">
              Kontak WhatsApp
            </h2>
            <p className="text-gray-700">
              Admin Pesantren:{" "}
              <strong>0895-3514-27700</strong>
            </p>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 text-white px-5 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Hubungi via WhatsApp
            </a>
            <p className="text-sm text-gray-500">
              Balasan menyesuaikan waktu dan aktivitas pesantren.
            </p>
          </div>
        </section>

        {/* Form WhatsApp */}
        <section className="bg-white rounded-xl shadow p-6">
          <h2 className="text-2xl font-semibold text-green-700 mb-6">
            Kirim Pesan
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                Nama Lengkap
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                Nomor WhatsApp
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
                placeholder="08xxxxxxxxxx"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                Subjek
              </label>
              <select
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
              >
                <option value="">Pilih subjek</option>
                <option value="Informasi Pesantren">Informasi Pesantren</option>
                <option value="Pendaftaran Santri">Pendaftaran Santri</option>
                <option value="Permohonan Kunjungan">Permohonan Kunjungan</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-1 font-medium">
                Pesan
              </label>
              <textarea
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Kirim ke WhatsApp
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Kontak;
