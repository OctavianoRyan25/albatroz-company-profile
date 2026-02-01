"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  links: {
    shopee?: string;
    tokopedia?: string;
  };
}

const products: Product[] = [
  {
    id: "tire-polish",
    name: "Car Tire Polish",
    category: "Tire Care",
    description:
      "Premium tire shine and protection formula for a deep, lasting gloss. Enhances tire appearance while protecting rubber from UV damage and oxidation.",
    image: "/products/placeholder.jpg",
    links: {
      shopee: "https://shopee.co.id",
      tokopedia: "https://tokopedia.com",
    },
  },
  {
    id: "wash-shampoo",
    name: "Car Wash Shampoo",
    category: "Cleaning",
    description:
      "Gentle yet powerful cleaning formula that removes dirt and contaminants without harming your car's paint. Perfect for regular maintenance washing.",
    image: "/products/placeholder.jpg",
    links: {
      shopee: "https://shopee.co.id",
      tokopedia: "https://tokopedia.com",
    },
  },
  {
    id: "glass-cleaner",
    name: "Glass Cleaner",
    category: "Glass Care",
    description:
      "Crystal-clear results for windows, mirrors, and glass surfaces. Streak-free formula leaves a protective coating for improved water beading.",
    image: "/products/placeholder.jpg",
    links: {
      shopee: "https://shopee.co.id",
      tokopedia: "https://tokopedia.com",
    },
  },
  {
    id: "air-compressor",
    name: "Air Compressor",
    category: "Tools",
    description:
      "Portable professional-grade air compressor for tire inflation and pneumatic tools. Compact design with powerful performance.",
    image: "/products/placeholder.jpg",
    links: {
      shopee: "https://shopee.co.id",
      tokopedia: "https://tokopedia.com",
    },
  },
  {
    id: "hydraulics",
    name: "Hydraulic Systems",
    category: "Equipment",
    description:
      "Industrial-grade hydraulic lifting equipment for professional workshops. Robust construction built for demanding applications.",
    image: "/products/placeholder.jpg",
    links: {
      shopee: "https://shopee.co.id",
      tokopedia: "https://tokopedia.com",
    },
  },
];

export function ProductsSection() {
  const [selectedPlatform, setSelectedPlatform] = useState<
    "both" | "shopee" | "tokopedia"
  >("both");

  return (
    <section id="products" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="mb-16 space-y-4 text-center">
            <div className="inline-flex items-center gap-2 text-primary font-semibold px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5 2a1 1 0 011 1v1h1V3a1 1 0 011-1h5a1 1 0 011 1v1h1V3a1 1 0 011 1v1h1V3a1 1 0 110-2H4a1 1 0 00-1 1zm0 4a1 1 0 011-1h12a1 1 0 110 2H6a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H6a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H6a1 1 0 01-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              Product Collection
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
              Premium Car Care Products
            </h2>
            <p className="text-lg text-foreground/60 max-w-3xl mx-auto">
              Expertly crafted solutions for every aspect of vehicle care.
              Select your preferred platform to explore and purchase.
            </p>
          </div>

          {/* Platform Filter */}
          <div className="flex justify-center gap-3 mb-16 flex-wrap">
            {[
              { value: "shopee" as const, label: "Shopee", icon: "🛍️" },
              { value: "tokopedia" as const, label: "Tokopedia", icon: "🏪" },
              { value: "both" as const, label: "All Platforms", icon: "📦" },
            ].map((platform) => (
              <button
                key={platform.value}
                onClick={() => setSelectedPlatform(platform.value)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedPlatform === platform.value
                    ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg shadow-primary/30"
                    : "bg-card border border-border text-foreground hover:border-primary/30 hover:shadow-md"
                }`}
              >
                <span>{platform.icon}</span>
                {platform.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {products.map((product, idx) => (
              <div
                key={product.id}
                className="group h-full relative scroll-animation"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Hover background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 blur-xl"></div>

                <div className="relative bg-card border border-border rounded-2xl overflow-hidden h-full flex flex-col hover:border-primary/30 hover:shadow-xl transition-all duration-300 transform group-hover:scale-105">
                  {/* Product Image */}
                  <div className="relative h-64 w-full overflow-hidden bg-muted">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {product.name}
                    </h3>
                    <p className="text-sm font-semibold text-primary mb-4 uppercase tracking-wider">
                      {product.category}
                    </p>
                    <p className="text-foreground/70 mb-8 leading-relaxed flex-grow">
                      {product.description}
                    </p>

                    {/* Platform Links */}
                    <div className="space-y-3 pt-6 border-t border-border">
                      {(selectedPlatform === "shopee" ||
                        selectedPlatform === "both") &&
                        product.links.shopee && (
                          <a
                            href={product.links.shopee}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between w-full px-4 py-3 bg-secondary/10 hover:bg-secondary/20 border border-secondary/30 rounded-lg transition-all duration-300 group/link hover:border-secondary/50"
                          >
                            <span className="font-semibold text-secondary text-sm">
                              Shopee
                            </span>
                            <svg
                              className="w-5 h-5 text-secondary group-hover/link:translate-x-1 transition-transform"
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
                        )}

                      {(selectedPlatform === "tokopedia" ||
                        selectedPlatform === "both") &&
                        product.links.tokopedia && (
                          <a
                            href={product.links.tokopedia}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between w-full px-4 py-3 bg-accent/10 hover:bg-accent/20 border border-accent/30 rounded-lg transition-all duration-300 group/link hover:border-accent/50"
                          >
                            <span className="font-semibold text-accent text-sm">
                              Tokopedia
                            </span>
                            <svg
                              className="w-5 h-5 text-accent group-hover/link:translate-x-1 transition-transform"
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
                        )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
