import Footer from "@/components/Footer/indext";
import Navbar from "@/components/Navbar";

export default function ChatPage() {
  return (
    <div className="bg-[#f5f5f5] min-h-screen">
      <Navbar />

      <div className="max-w-5xl mx-auto p-6">
        
        {/* Title */}
        <h2 className="font-bold text-lg mb-4">
          Konsultasi dengan Dokter Hewan
        </h2>

        {/* Dokter */}
        <div className="bg-gray-100 border rounded-xl p-4 flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            👤
          </div>
          <div>
            <p className="font-semibold text-sm">drh. Sarah Ahmad</p>
            <p className="text-xs text-gray-500">Spesialis Kucing</p>
            <p className="text-xs">⭐ 4.9 • 8 tahun</p>
          </div>
        </div>

        {/* Video Call */}
        <div className="bg-blue-500 text-white p-5 rounded-xl flex items-center gap-4 mb-3">
          <span className="text-3xl">📹</span>
          <div>
            <p className="font-semibold">Video Call</p>
            <p className="text-sm opacity-90">
              Konsultasi langsung via video dengan dokter hewan
            </p>
          </div>
        </div>

        {/* Chat */}
        <div className="bg-[#00B451] text-white p-5 rounded-xl flex items-center gap-4 mb-6">
          <span className="text-3xl">💬</span>
          <div>
            <p className="font-semibold">Chat</p>
            <p className="text-sm opacity-90">
              Chat dengan dokter hewan kapan saja
            </p>
          </div>
        </div>

        {/* Detail Layanan + Harga */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          
          {/* Detail */}
          <div className="bg-white border rounded-xl p-4">
            <h3 className="font-semibold text-sm mb-2">
              Detail Layanan
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Durasi video call 30 menit, untuk konsultasi lanjutan,
              pemeriksaan umum, serta konsultasi kesehatan hewan.
              Konsultasi dapat dilakukan secara online.
            </p>
          </div>

          {/* Harga */}
          <div className="bg-white border rounded-xl p-4 flex flex-col justify-between">
            <div>
              <h3 className="font-semibold text-sm mb-2">
                Detail Layanan
              </h3>
              <p className="text-lg font-bold">Rp 75.000</p>
            </div>

            <button className="mt-4 bg-blue-500 text-white text-sm py-2 rounded-lg">
              Bayar & Mulai Konsultasi
            </button>
          </div>

        </div>

        {/* Riwayat */}
        <h3 className="font-semibold text-sm mb-3">
          Riwayat Konsultasi
        </h3>

        <div className="space-y-3">
          <div className="bg-white border rounded-xl p-3 flex justify-between text-xs">
            <div>
              <p className="font-semibold">
                Konsultasi Chat - Flu pada kucing
              </p>
              <p className="text-gray-500">5 November 2025</p>
            </div>
            <span className="text-gray-400">Selesai</span>
          </div>

          <div className="bg-white border rounded-xl p-3 flex justify-between text-xs">
            <div>
              <p className="font-semibold">
                Video Call - Pemeriksaan umum
              </p>
              <p className="text-gray-500">5 November 2025</p>
            </div>
            <span className="text-gray-400">Selesai</span>
          </div>
        </div>

      </div>

      <Footer/>
    </div>
  );
}