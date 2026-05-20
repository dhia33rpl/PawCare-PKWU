"use client";

import { useState } from "react";
import Footer from "@/components/Footer/indext";
import Navbar from "@/components/Navbar";

type PostType = {
  nama: string;
  waktu: string;
  isi: string;
  like: number;
  komentar: number;
};

export default function Komunitas() {
  const [input, setInput] = useState("");

  const [posts, setPosts] = useState<PostType[]>([
    {
      nama: "Rina Kusuma",
      waktu: "2 jam yang lalu",
      isi: "Ada yang punya tips untuk melatih kucing agar tidak mencakar sofa? 🐱",
      like: 24,
      komentar: 8,
    },
    {
      nama: "Budi Pratama",
      waktu: "5 jam yang lalu",
      isi: "Luna baru saja selesai vaksinasi di klinik hewan terdekat. Prosesnya cepat dan dokternya ramah! 🐶✨",
      like: 45,
      komentar: 12,
    },
    {
      nama: "Lina Susan",
      waktu: "3 jam yang lalu",
      isi: "Dokter Sarah sangatlah ramah, saya suka konsultasi dengan dokter Sarah",
      like: 14,
      komentar: 6,
    },
    {
      nama: "Adi",
      waktu: "1 hari yang lalu",
      isi: "adi adi adi adi adi adi adi adi adi adi adi adi adi adi adi adi adi adi adi adi",
      like: 24379873428323098465728436572035815981439687835467,
      komentar: 123485703827408174087230847828340975029873489528,
    },
  ]);

  // POST
  const handlePost = () => {
    if (!input.trim()) return;

    const newPost: PostType = {
      nama: "Kamu",
      waktu: "Baru saja",
      isi: input,
      like: 0,
      komentar: 0,
    };

    setPosts([newPost, ...posts]);
    setInput("");
  };

  // LIKE
  const handleLike = (index: number) => {
    const updatedPosts = [...posts];
    updatedPosts[index].like += 1;
    setPosts(updatedPosts);
  };

  return (
    <div className="bg-[#f5f5f5] min-h-screen">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-6">
        {/* Title */}
        <h2 className="font-bold text-xl mb-5">
          Komunitas Pecinta Hewan
        </h2>

        {/* Input */}
        <div className="bg-white border rounded-xl p-4 shadow mb-6">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Bagikan pengalaman atau tanya sesuatu tentang hewan peliharaanmu..."
            className="w-full border rounded-lg p-3 text-sm outline-none resize-none h-24 focus:ring-1 focus:ring-green-400"
          />

          <div className="flex justify-end mt-3">
            <button
              onClick={handlePost}
              className="bg-[#00B451] text-white text-xs px-4 py-1.5 rounded-md hover:bg-green-600 transition"
            >
              Posting
            </button>
          </div>
        </div>

        {/* Posts */}
        <div className="space-y-4">
          {posts.map((post, i) => (
            <div
              key={i}
              className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-sm">
                  👤
                </div>

                <div>
                  <p className="font-semibold text-sm">{post.nama}</p>
                  <p className="text-xs text-gray-400">{post.waktu}</p>
                </div>
              </div>

              {/* Isi */}
              <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                {post.isi}
              </p>

              {/* Footer */}
              <div className="flex gap-6 text-xs text-gray-500">
                <button
                  onClick={() => handleLike(i)}
                  className="hover:text-red-500 transition"
                >
                  ❤️ {post.like}
                </button>

                <span>💬 {post.komentar} komentar</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}