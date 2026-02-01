export function HistorySection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-b from-background to-blue-50/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 text-primary font-semibold">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Our Journey
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
              From Vision to Reality
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl">
              Since 2015, we've been committed to revolutionizing car care with premium-quality products and exceptional service.
            </p>
          </div>

          {/* Story Content */}
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-foreground/80">
                <span className="font-semibold text-primary">Albataroz</span> was born from a passion for excellence in vehicle care. We started with a simple belief: every car owner deserves access to premium-quality products that deliver professional results.
              </p>

              <p className="text-foreground/80">
                What began as a focused operation has evolved into a comprehensive brand. We've built our reputation on three pillars: <span className="font-semibold">Quality</span>, <span className="font-semibold">Innovation</span>, and <span className="font-semibold">Customer-First Values</span>.
              </p>

              <p className="text-foreground/80">
                Today, Albataroz stands as a trusted partner for car enthusiasts and professionals alike, offering everything from tire polishes to industrial hydraulic systems. Our commitment to rigorous testing and continuous improvement remains unwavering.
              </p>
            </div>

            {/* Stats Card */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="relative bg-gradient-to-br from-white to-blue-50 border border-primary/10 rounded-2xl p-8 space-y-8">
                <div>
                  <p className="text-4xl font-bold text-primary mb-1">9+</p>
                  <p className="text-foreground/70">Years of Excellence</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-secondary mb-1">5K+</p>
                  <p className="text-foreground/70">Happy Customers</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-accent mb-1">100%</p>
                  <p className="text-foreground/70">Quality Guarantee</p>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-12">Key Milestones</h3>
            <div className="space-y-8">
              {[
                { year: "2015", title: "Founded with Purpose", desc: "Albataroz established to revolutionize car care with premium-quality solutions accessible to all enthusiasts." },
                { year: "2017", title: "Product Expansion", desc: "Successfully launched comprehensive product line including professional-grade glass cleaners and specialized formulations." },
                { year: "2019", title: "Tools & Equipment", desc: "Expanded into professional tools with air compressors and industrial-grade hydraulic solutions for advanced needs." },
                { year: "2024", title: "Digital Marketplace", desc: "Now proudly available on Shopee and Tokopedia, bringing Albataroz to car enthusiasts everywhere." },
              ].map((milestone, idx) => (
                <div key={idx} className="relative flex gap-6 pb-8">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-gradient-to-br from-primary to-secondary rounded-full relative z-10 ring-4 ring-background"></div>
                    {idx < 3 && <div className="w-1 h-24 bg-gradient-to-b from-primary/40 to-primary/10 mt-4"></div>}
                  </div>
                  <div className="pb-6 pt-1">
                    <p className="text-sm font-bold text-primary uppercase tracking-wide mb-1">{milestone.year}</p>
                    <h4 className="text-lg font-bold text-foreground mb-2">{milestone.title}</h4>
                    <p className="text-foreground/70">{milestone.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
