import Navbar from '@/components/Navbar';
import Link from "next/link";


export default function ProfilHewan() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <div className="max-w-md mx-auto p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-lg">Profil Hewan Peliharaan</h2>
          <button className="bg-[#00B451] text-white text-xs px-3 py-1 rounded-full">+ Tambah Hewan</button>
        </div>

        {/* Card Hewan */}
        <div className="border rounded-2xl p-4 mb-4 bg-gray-50">
          <div className="flex gap-4 mb-4">
            <div className="w-16 h-16 bg-yellow-100 rounded-full"></div>
            <div>
              <h3 className="font-bold">Milo</h3>
              <p className="text-xs text-gray-500">Kucing Persia • 2 Tahun</p>
              <p className="text-[10px] text-[#00B451] mt-1">Status: Sehat</p>
            </div>
          </div>
          <Link href="/profileHewan/detailHewan">
  <button className="w-full border border-[#00B451] text-[#00B451] py-2 rounded-lg text-sm font-medium">
    Lihat Detail
  </button>
</Link>
        </div>

        {/* Notifikasi Reminder */}
        <div className="bg-blue-50 border-2 border-blue-400 rounded-xl p-4">
          <h4 className="font-bold text-blue-800 text-sm mb-2 flex items-center gap-2">🔔 Pengingat Kesehatan</h4>
          <div className="bg-white p-3 rounded-lg border border-blue-100 mb-2">
            <p className="text-xs font-bold">Vaksin Rabies - Milo</p>
            <p className="text-[10px] text-gray-500">Dalam 3 hari</p>
          </div>
          <div className="bg-white p-3 rounded-lg border border-blue-100">
            <p className="text-xs font-bold">Obat Cacing - Luna</p>
            <p className="text-[10px] text-gray-500">Besok</p>
          </div>
        </div>
      </div>
    </div>
    
  );
}
