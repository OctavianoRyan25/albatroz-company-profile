"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function VisionMissionSection() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-20 md:py-32 overflow-hidden bg-slate-950"
    >
      {/* Background Image Layer */}
      <div className="absolute inset-0">
        <Image
          src="/images/cta.jpg"
          alt="Car maintenance workshop background"
          fill
          className="object-cover opacity-60" // Kita gunakan opacity langsung di image agar lebih "keluar" detailnya
          sizes="100vw"
          priority
        />
        {/* Overlay yang lebih transparan agar gambar terlihat */}
        {/* r-from-slate-950 via-slate-950/50: Bagian kiri gelap untuk teks, tengah transparan untuk detail gambar */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-slate-950/60"></div>

        {/* Vignette effect (gelap di atas dan bawah) agar fokus ke konten tengah */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950/80"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Vision */}
            <div
              className={`backdrop-blur-sm bg-slate-950/30 p-8 rounded-2xl border border-white/5 space-y-6 transition-all duration-1000 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Our Vision
                </h3>
                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></div>
              </div>
              <p className="text-lg text-slate-200 leading-relaxed">
                Menjadi penyedia solusi perawatan mobil premium terkemuka,
                memberdayakan pemilik kendaraan dengan produk kelas profesional
                yang memberikan hasil luar biasa.
              </p>
            </div>

            {/* Mission */}
            <div
              className={`backdrop-blur-sm bg-slate-950/30 p-8 rounded-2xl border border-white/5 space-y-6 transition-all duration-1000 delay-200 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
            >
              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Our Mission
                </h3>
                <div className="w-12 h-1 bg-gradient-to-r from-indigo-500 to-blue-400 rounded-full"></div>
              </div>
              <p className="text-lg text-slate-200 leading-relaxed">
                Kami berkomitmen menciptakan produk perawatan mobil inovatif dan
                berkualitas tinggi melalui pengujian ketat dan dedikasi penuh
                untuk menjaga investasi otomotif Anda.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
