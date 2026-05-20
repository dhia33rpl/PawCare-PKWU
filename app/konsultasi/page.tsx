import Footer from "@/components/Footer/indext";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Konsultasi() {
  const dokters = [
    {
      nama: "drh. Sarah Ahmad",
      spesialis: "Spesialis Kucing",
      rating: "4.9",
      exp: "8 tahun",
      status: "Tersedia",
    },
    {
      nama: "drh. Budi Santoso",
      spesialis: "Spesialis Anjing",
      rating: "4.8",
      exp: "10 tahun",
      status: "Tersedia",
    },
    {
      nama: "drh. Maya Putri",
      spesialis: "Hewan Eksotis",
      rating: "4.9",
      exp: "6 tahun",
      status: "Tidak Tersedia",
    },
  ];

  return (
    <div className="bg-[#f5f5f5] min-h-screen">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-6">
        {/* Title */}
        <h2 className="font-bold text-xl mb-6">
          Konsultasi dengan Dokter Hewan
        </h2>

        {/* Video Call */}
        <div className="bg-[#3b82f6] text-white p-5 rounded-xl flex items-center gap-4 mb-4 shadow">
          <div className="text-3xl">📹</div>
          <div>
            <p className="font-semibold">Video Call</p>
            <p className="text-sm opacity-90">
              Konsultasi langsung via video dengan dokter hewan
            </p>
          </div>
        </div>

        {/* Chat */}
        <div className="bg-[#00B451] text-white p-5 rounded-xl flex items-center gap-4 mb-8 shadow">
          <div className="text-3xl">💬</div>
          <div>
            <p className="font-semibold">Chat</p>
            <p className="text-sm opacity-90">
              Chat dengan dokter hewan kapan saja
            </p>
          </div>
        </div>

        {/* Dokter */}
        <h3 className="font-bold text-lg mb-4">Dokter Hewan Tersedia</h3>

        <div className="space-y-4">
          {dokters.map((doc, i) => (
            <div
              key={i}
              className="flex items-center justify-between bg-gray-100 border rounded-xl p-4"
            >
              {/* Kiri */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-xl">
                  👤
                </div>

                <div>
                  <p className="font-semibold text-sm">{doc.nama}</p>
                  <p className="text-xs text-gray-500">{doc.spesialis}</p>
                  <p className="text-xs mt-1">
                    ⭐ {doc.rating} • {doc.exp}
                  </p>
                </div>
              </div>

              {/* Kanan */}
              <div className="text-right">
                {doc.status === "Tersedia" ? (
                  <>
                    <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                      Tersedia
                    </span>
                    <br />
                    <Link href="/konsultasi/chat">
                      <button className="mt-1 bg-[#00B451] text-white text-xs px-3 py-1 rounded-md">
                        Chat Sekarang
                      </button>
                    </Link>
                  </>
                ) : (
                  <span className="text-[10px] bg-gray-200 text-gray-500 px-2 py-0.5 rounded-full">
                    Tidak Tersedia
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
