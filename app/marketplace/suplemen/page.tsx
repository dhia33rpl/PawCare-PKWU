import Navbar from "@/components/Navbar";
import CategoryTabs from "@/components/CategoryTabs";
import Footer from "@/components/Footer/indext";

export default function SuplemenPage() {
  const items = [
    {
      nama: "Dog Multi-vitamin",
      harga: "Rp 75.000",
      kategori: "Suplemen",
      desc: "Vitamin lengkap untuk menjaga kesehatan anjing",
    },
    {
      nama: "Vitamin Kucing",
      harga: "Rp 85.000",
      kategori: "Suplemen",
      desc: "Membantu menjaga daya tahan tubuh kucing",
    },
    {
      nama: "Jumbo",
      harga: "Rp 60.000",
      kategori: "Suplemen",
      desc: "Suplemen penambah nafsu makan hewan",
    },
  ];

  return (
    <div className="bg-[#f5f5f5] min-h-screen">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-6">
        {/* Title */}
        <h2 className="font-bold text-xl mb-4">
          Marketplace - Suplemen
        </h2>

        {/* Category Tabs */}
        <CategoryTabs />

        {/* List Produk */}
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

                {/* Deskripsi */}
                <p className="text-xs text-gray-500 mt-1">
                  {item.desc}
                </p>

                {/* Harga */}
                <p className="text-sm font-bold text-[#00B451] mt-2">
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