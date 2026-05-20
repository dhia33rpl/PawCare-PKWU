import Footer from "@/components/Footer/indext";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Marketplace() {
  const items = [
    { nama: "Royal Canin Cat Food", harga: "Rp 150.000", kategori: "Makanan" },
    { nama: "Vitamin Kucing", harga: "Rp 85.000", kategori: "Suplemen" },
    { nama: "Kalung Custom Nama", harga: "Rp 20.000", kategori: "Aksesoris" },
  ];

  const categories = [
    { name: "Semua", path: "/marketplace" },
    { name: "Makanan", path: "/marketplace/makanan" },
    { name: "Suplemen", path: "/marketplace/suplemen" },
    { name: "Grooming", path: "/marketplace/grooming" },
    { name: "Aksesoris", path: "/marketplace/aksesoris" },
  ];

  return (
    <div className="bg-[#f5f5f5] min-h-screen">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-6">
        {/* Title */}
        <h2 className="font-bold text-xl mb-4">Marketplace</h2>

        {/* Kategori */}
        <div className="flex gap-3 mb-6 flex-wrap">
          {categories.map((cat, i) => (
            <Link key={i} href={cat.path}>
              <button
                className={`px-4 py-1.5 rounded-full text-sm border transition ${
                  i === 0
                    ? "bg-[#00B451] text-white border-[#00B451]"
                    : "bg-white text-gray-600 hover:bg-[#00B451] hover:text-white"
                }`}
              >
                {cat.name}
              </button>
            </Link>
          ))}
        </div>

        {/* LIST PRODUK */}
        <div className="space-y-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-sm overflow-hidden border"
            >
              {/* Gambar */}
              <div className="w-full h-40 bg-green-200 flex items-center justify-center text-4xl">
                🛍️
              </div>

              {/* Content */}
              <div className="p-4">
                {/* Badge */}
                <span className="text-[10px] bg-green-100 text-[#00B451] px-2 py-0.5 rounded-full">
                  {item.kategori}
                </span>

                {/* Nama */}
                <h3 className="font-semibold text-sm mt-2">
                  {item.nama}
                </h3>

                {/* Harga */}
                <p className="text-sm font-bold text-[#00B451] mt-1">
                  {item.harga}
                </p>

                {/* Button */}
                <button className="w-full bg-[#00B451] text-white py-2 rounded-lg mt-3 text-sm font-semibold hover:bg-green-700 transition">
                  Beli Sekarang
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}