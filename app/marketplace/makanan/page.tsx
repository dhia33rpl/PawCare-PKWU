import Navbar from "@/components/Navbar";
import CategoryTabs from "@/components/CategoryTabs";
import Footer from "@/components/Footer/indext";

export default function MakananPage() {
  const items = [
    {
      nama: "Royal Canin",
      harga: "Rp 150.000",
      kategori: "Makanan",
      desc: "Makanan kucing premium berkualitas tinggi",
    },
    {
      nama: "Me-O Creamy Treats",
      harga: "Rp 25.000",
      kategori: "Makanan",
      desc: "Snack creamy favorit kucing",
    },
    {
      nama: "Whiskas",
      harga: "Rp 50.000",
      kategori: "Makanan",
      desc: "Makanan kucing untuk kebutuhan sehari-hari",
    },
  ];

  return (
    <div className="bg-[#f5f5f5] min-h-screen">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-6">
        {/* Title */}
        <h2 className="font-bold text-xl mb-4">Marketplace - Makanan</h2>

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
                <h3 className="font-semibold text-sm mt-2">{item.nama}</h3>

                {/* Deskripsi */}
                <p className="text-xs text-gray-500 mt-1">{item.desc}</p>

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
