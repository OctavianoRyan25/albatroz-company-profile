"use client";

import { useEffect, useRef } from "react";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const scrollProgress = window.scrollY / (window.innerHeight * 0.5);
      const elements = ref.current.querySelectorAll("[data-scroll]");
      elements.forEach((el) => {
        const offset = parseFloat(el.getAttribute("data-scroll") || "0");
        (el as HTMLElement).style.transform =
          `translateY(${scrollProgress * offset}px)`;
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen w-full overflow-hidden bg-slate-950" // Gelapkan bg dasar agar gambar samar lebih masuk
    >
      {/* BACKGROUND IMAGE LAYER */}
      <div
        className="absolute inset-0 z-0 overflow-hidden"
        data-scroll="-50" // Memberikan efek parallax berlawanan arah
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 scale-110"
          style={{
            backgroundImage: "url('/images/hero.jpg')", // Public images di Next.js diakses tanpa /public
            filter: "blur(4px) grayscale(30%)", // Membuat gambar samar/blur
          }}
        ></div>
        {/* Overlay Gradient untuk memastikan teks terbaca */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950"></div>
      </div>

      {/* Animated gradient blobs (Z-index disesuaikan) */}
      <div
        data-scroll="30"
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-blue-600/20 to-purple-600/10 blur-3xl opacity-40 animate-pulse z-10"
      ></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.05)_1px,transparent_1px)] bg-[size:50px_50px] opacity-20 z-10"></div>

      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 h-screen flex items-center">
        <div className="max-w-5xl mx-auto w-full">
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 px-4 py-2 rounded-full border border-blue-500/20 w-fit backdrop-blur-md">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
              <span className="text-sm font-medium tracking-wide uppercase">
                Premium Car Care Specialist
              </span>
            </div>

            {/* Main heading */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight tracking-tight text-balance">
                The Ultimate <br />
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Auto Detailing
                </span>{" "}
                Experience
              </h1>

              <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed text-balance">
                Kami menyediakan solusi perawatan kendaraan terlengkap, dari
                formula cairan pembersih premium hingga peralatan bengkel
                hidrolik standar industri.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#products"
                className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1"
              >
                Jelajahi Produk
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold rounded-lg backdrop-blur-md hover:bg-white/10 transition-all duration-300"
              >
                Konsultasi Alat Berat
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-12 md:pt-16 border-t border-white/10">
              <div className="space-y-1">
                <p className="text-3xl md:text-4xl font-bold text-white">9+</p>
                <p className="text-xs md:text-sm text-slate-400 uppercase tracking-widest">
                  Years Experience
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl md:text-4xl font-bold text-white">5K+</p>
                <p className="text-xs md:text-sm text-slate-400 uppercase tracking-widest">
                  Happy Clients
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-3xl md:text-4xl font-bold text-white">
                  100%
                </p>
                <p className="text-xs md:text-sm text-slate-400 uppercase tracking-widest">
                  Original Quality
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] text-white uppercase tracking-[0.2em]">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-blue-500 to-transparent"></div>
      </div>
    </section>
  );
}
