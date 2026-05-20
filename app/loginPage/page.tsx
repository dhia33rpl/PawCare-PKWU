"use client";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-6 rounded-lg w-80 shadow-xl">
        <h1 className="text-center  text-2xl font-bold text-green-600 mb-4">
          Masuk Ke PawCare
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded px-3 py-2 mb-3 text-sm text-gray-600"
        />

        <input
          type="password"
          placeholder="Kata Sandi"
          className="w-full border rounded px-3 py-2 mb-2 text-sm text-gray-600"
        />

        <Link
          href="/forgetpw"
          className="text-right text-xs text-green-600 mb-3 cursor-pointer"
        >
          Lupa Kata Sandi
        </Link>

        <Link href="/">
          <button className="w-full bg-green-600 text-white py-2 rounded text-sm">
            Masuk
          </button>
        </Link>

        <p className="text-xs text-center text-gray-600 mt-3">
          Belum punya akun?
          <a href="/register" className="text-blue-500 underline p-2">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
