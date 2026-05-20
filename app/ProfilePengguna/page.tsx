import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer/indext";

export default function ProfileUser() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col">
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">

          {/* LEFT PROFILE */}
          <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center text-center md:col-span-1">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-gray-300 mb-4"></div>

            <h2 className="font-bold text-base md:text-lg">
              Jejee PawLover
            </h2>

            <p className="text-xs md:text-sm text-gray-500 mb-4">
              Pecinta Anjing & Kucing
            </p>

            <div className="text-[11px] md:text-xs text-gray-500 space-y-1">
              <p>📍 Indonesia</p>
              <p>📅 Bergabung Januari 2025</p>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="md:col-span-2 space-y-4 md:space-y-6">

            {/* Tentang Saya */}
            <div className="bg-white rounded-xl shadow p-4 md:p-6">
              <h3 className="font-semibold mb-2 text-sm md:text-base">
                Tentang Saya
              </h3>
              <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                Halo! Saya Jejee, seorang pecinta hewan yang suka berbagi
                pengalaman merawat kucing dan anjing. Saya memiliki 2 kucing
                Persia dan 1 anjing Shiba Inu. Senang bertemu dengan para
                pecinta hewan lain!
              </p>
            </div>

            {/* Hewan */}
            <div className="bg-white rounded-xl shadow p-4 md:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">

                <div className="flex items-center gap-3 border rounded-lg p-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-300 rounded-full"></div>
                  <div>
                    <p className="text-xs md:text-sm font-semibold">Milo</p>
                    <p className="text-[10px] md:text-xs text-gray-500">
                      Kucing Persia
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 border rounded-lg p-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-300 rounded-full"></div>
                  <div>
                    <p className="text-xs md:text-sm font-semibold">Luna</p>
                    <p className="text-[10px] md:text-xs text-gray-500">
                      Kucing Persia
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 border rounded-lg p-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-300 rounded-full"></div>
                  <div>
                    <p className="text-xs md:text-sm font-semibold">Kuro</p>
                    <p className="text-[10px] md:text-xs text-gray-500">
                      Anjing Shiba Inu
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Aktivitas */}
            <div className="bg-white rounded-xl shadow p-4 md:p-6">
              <h3 className="font-semibold mb-3 text-sm md:text-base">
                Aktivitas Terakhir
              </h3>

              <ul className="text-xs md:text-sm text-gray-500 space-y-2 list-disc pl-5">
                <li>
                  Mengomentari: "Tips melatih kucing agar tidak mencakar sofa"
                  (2 jam lalu)
                </li>
                <li>
                  Menyukai postingan: "Cara memandikan anjing dengan benar"
                  (1 hari lalu)
                </li>
                <li>
                  Membuat postingan baru: "Makanan kucing yang bagus untuk bulu"
                  (3 hari lalu)
                </li>
              </ul>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}