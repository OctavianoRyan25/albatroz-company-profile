export function ContactSection() {
  return (
    <section className="relative py-24 px-6 overflow-hidden bg-slate-950">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]"></div>
        <div
          className="absolute right-[-5%] top-[-10%] w-[400px] h-[400px] bg-cover opacity-10 blur-sm grayscale"
          style={{
            backgroundImage: "url('/images/cta.jpg')",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <p className="text-blue-400 font-medium tracking-widest uppercase text-sm">
            Custom Request
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Looking for something specific?
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            We are constantly adding new products to our lineup. Jika Anda
            membutuhkan alat spesifik, kami siap membantu mencarikannya.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-full hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all duration-300 transform hover:scale-105"
          >
            Get in Touch
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
    </section>
  );
}
