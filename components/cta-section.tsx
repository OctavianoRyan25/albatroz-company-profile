"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function CTASection() {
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
      { threshold: 0.3 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="contact"
      className="relative py-20 md:py-32 text-primary-foreground overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/cta.jpg"
          alt="Professional car detailing and polishing"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/90 to-secondary/95"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/50"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Ready to Transform Your Car Care?
            </h2>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8">
              Discover our complete range of premium products available on
              Shopee and Tokopedia. Shop now and experience the Albataroz
              difference.
            </p>
          </div>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <a
              href="https://shopee.co.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-foreground text-primary font-semibold rounded-lg hover:shadow-2xl hover:shadow-primary-foreground/30 transition-all duration-300 transform hover:scale-105"
            >
              <Image
                src="/icons/shopee-seeklogo.svg"
                alt="Shopee Logo"
                width={20}
                height={20}
              />
              Shop on Shopee
            </a>
            <a
              href="https://tokopedia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary-foreground text-primary-foreground font-semibold rounded-lg hover:bg-primary-foreground/10 transition-all duration-300"
            >
              <Image
                src="/icons/tokopedia.png"
                alt="Tokopedia Logo"
                width={30}
                height={30}
              />
              Shop on Tokopedia
            </a>
          </div>

          <p className="text-sm text-primary-foreground/70 max-w-2xl mx-auto">
            Free shipping on orders over Rp500,000. 30-day money-back guarantee
            on all products.
          </p>
        </div>
      </div>
    </section>
  );
}
