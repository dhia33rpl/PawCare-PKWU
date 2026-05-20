import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer/indext";

export default function ProfilHewan() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      
      {/* Navbar */}
      <Navbar />

      {/* Content */}
      <main className="flex-1 max-w-6xl mx-auto px-6 py-8 p-5 space-y-6 w-full">
        
        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="w-20 h-20 rounded-full bg-yellow-200"></div>

          <div className="flex-1">
            <h1 className="text-2xl font-bold">Milo</h1>
            <p className="text-sm text-gray-500">
              Kucing Persia • 2 tahun
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
              <div>
                <p className="text-gray-500">Jenis kelamin</p>
                <p className="font-semibold">Jantan</p>
              </div>

              <div>
                <p className="text-gray-500">Berat</p>
                <p className="font-semibold">4.2 kg</p>
              </div>

              <div>
                <p className="text-gray-500">Vaksin Terakhir</p>
                <p className="font-semibold">15 Okt 2025</p>
              </div>

              <div>
                <p className="text-gray-500">Status</p>
                <p className="text-green-600 font-semibold">
                  Sehat
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2 kolom */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Catatan Medis */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-bold mb-4">
              Catatan Medis
            </h2>

            <div className="space-y-3">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="font-semibold">Vaksin Rabies</p>
                <p className="text-sm text-gray-500">
                  Dilakukan pada 15 Okt 2024
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="font-semibold">
                  Vaksin Feline Leukemia
                </p>
                <p className="text-sm text-gray-500">
                  Dilakukan pada 02 Juli 2024
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <p className="font-semibold">
                  Pemeriksaan Tahunan
                </p>
                <p className="text-sm text-gray-500">
                  Hasil: Sehat, tidak ditemukan masalah serius
                </p>
              </div>
            </div>
          </div>

          {/* Jadwal Vaksin */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-bold mb-4">
              Jadwal Vaksin Berikutnya
            </h2>

            <div className="space-y-3">
              <div className="bg-green-200 rounded-xl p-4">
                <p className="font-semibold">Vaksin Rabies</p>
                <p className="text-sm text-gray-700">
                  Dalam 3 hari
                </p>
              </div>

              <div className="bg-yellow-200 rounded-xl p-4">
                <p className="font-semibold">Booster Flu</p>
                <p className="text-sm text-gray-700">
                  1 Februari 2025
                </p>
              </div>
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}