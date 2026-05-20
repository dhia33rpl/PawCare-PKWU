import Navbar from "@/components/Navbar";
import CategoryTabs from "@/components/CategoryTabs";
import Footer from "@/components/Footer/indext";

export default function GroomingPage() {
  const items = [
    {
      nama: "Shampoo Kucing Anti Kutu",
      harga: "Rp 45.000",
      kategori: "Grooming",
      desc: "Membersihkan dan menghilangkan kutu pada kucing",
    },
    {
      nama: "Sisir Bulu Hewan",
      harga: "Rp 25.000",
      kategori: "Grooming",
      desc: "Membantu merapikan dan mengurangi bulu rontok",
    },
    {
      nama: "Gunting Kuku Hewan",
      harga: "Rp 30.000",
      kategori: "Grooming",
      desc: "Alat potong kuku khusus hewan peliharaan",
    },
  ];

  return (
    <div className="bg-[#f5f5f5] min-h-screen">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-6">
        <h2 className="font-bold text-xl mb-4">
          Marketplace - Grooming
        </h2>

        <CategoryTabs />

        <div className="space-y-6">
          {items.map((item, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden border">
              <div className="w-full h-40 bg-green-200 flex items-center justify-center text-4xl">
                ✂️
              </div>

              <div className="p-4">
                <span className="text-[10px] bg-green-100 text-[#00B451] px-2 py-0.5 rounded-full">
                  {item.kategori}
                </span>

                <h3 className="font-semibold text-sm mt-2">{item.nama}</h3>

                <p className="text-xs text-gray-500 mt-1">{item.desc}</p>

                <p className="text-sm font-bold text-[#00B451] mt-2">
                  {item.harga}
                </p>

                <button className="w-full bg-[#00B451] text-white py-2 rounded-lg mt-3 text-sm font-semibold">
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