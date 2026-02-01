import Image from "next/image";

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-foreground/95 to-foreground text-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -mr-48 -mt-48 opacity-50"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -mb-48 opacity-30"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 max-w-7xl mx-auto mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-background to-background bg-clip-text">
                Albataroz
              </h3>
              <p className="text-sm mt-2 text-background/80">
                Premium car care since 2015
              </p>
            </div>
            <p className="text-background/80 text-sm leading-relaxed">
              Delivering professional-grade car care solutions to thousands of
              satisfied customers worldwide. Your vehicle deserves the best.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="#"
                className="w-10 h-10 bg-background/20 hover:bg-background/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-background/20 hover:bg-background/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 2h-3a6 6 0 00-6 6v3H7v4h2v8h4v-8h3l1-4h-4V8a2 2 0 012-2h3z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-background/20 hover:bg-background/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="6"
                    fill="currentColor"
                    opacity="0.5"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Products */}
          <div className="space-y-6">
            <h4 className="font-bold text-lg">Products</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#products"
                  className="text-background/80 hover:text-background transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                  <span>Tire Polish</span>
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="text-background/80 hover:text-background transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                  <span>Wash Shampoo</span>
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="text-background/80 hover:text-background transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                  <span>Glass Cleaner</span>
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="text-background/80 hover:text-background transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                  <span>Compressors</span>
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="text-background/80 hover:text-background transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                  <span>Hydraulics</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-6">
            <h4 className="font-bold text-lg">Company</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#about"
                  className="text-background/80 hover:text-background transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                  <span>About Us</span>
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-background/80 hover:text-background transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                  <span>Our Story</span>
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-background/80 hover:text-background transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                  <span>Vision & Mission</span>
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-background/80 hover:text-background transition-colors duration-300 inline-flex items-center gap-2"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                  <span>Contact</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Shopping Platforms */}
          <div className="space-y-6">
            <h4 className="font-bold text-lg">Shop Now</h4>
            <div className="space-y-3">
              <a
                href="https://shopee.co.id"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-3 bg-background/10 hover:bg-background/20 border border-background/30 rounded-lg text-center text-sm font-semibold transition-all duration-300 hover:scale-105"
              >
                <Image
                  src="/icons/shopee-seeklogo.svg"
                  alt="Shopee Logo"
                  width={20}
                  height={20}
                  className="inline-block mr-2"
                />
                Shopee
              </a>
              <a
                href="https://tokopedia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 py-3 bg-background/10 hover:bg-background/20 border border-background/30 rounded-lg text-center text-sm font-semibold transition-all duration-300 hover:scale-105"
              >
                <Image
                  src="/icons/tokopedia.png"
                  alt="Tokopedia Logo"
                  width={30}
                  height={30}
                  className="inline-block mr-2"
                />
                Tokopedia
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-background/70">
            <p>
              &copy; {currentYear} Albataroz. All rights reserved. Premium car
              care solutions since 2015.
            </p>
            <div className="flex gap-8">
              <a
                href="#"
                className="hover:text-background transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="hover:text-background transition-colors duration-300"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
