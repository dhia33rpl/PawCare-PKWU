import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white">
      <div className="bg-[#00B451] px-6 py-4 flex justify-between items-center text-white">
        <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <span className="text-3xl">🤍</span> PawCare
        </div>
        <div className="flex gap-5 items-center">
          <Link href="/notif"className="text-sm font-medium hover:text-gray-200">
          <button className="text-xl">🔔</button>
          </Link>
          <Link href="/ProfilePengguna">
          <button className="text-xl">👤</button>
          </Link>
        </div>
      </div>
      <div className="flex justify-center gap-6 py-3 border-b text-sm font-medium text-gray-500 overflow-x-auto">
        <Link href="/" className="hover:text-[#00B451]">Beranda</Link>
        <Link href="/konsultasi" className="hover:text-[#00B451]">Konsultasi</Link>
        <Link href="/profileHewan" className="hover:text-[#00B451]">Profil Hewan</Link>
        <Link href="/marketplace" className="hover:text-[#00B451]">MarketPlace</Link>
        <Link href="/komunitas" className="hover:text-[#00B451]">Komunitas</Link>
      </div>
    </nav>
  );
}