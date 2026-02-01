'use client'

import { useEffect, useRef, useState } from 'react';

export function FeaturesSection() {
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
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: '⭐',
      title: 'Premium Quality',
      description: 'Rigorously tested formulations that deliver professional-grade results every time.',
    },
    {
      icon: '🛡️',
      title: 'UV Protection',
      description: 'Advanced protection against UV damage and oxidation for lasting durability.',
    },
    {
      icon: '🌱',
      title: 'Eco-Friendly',
      description: 'Sustainable ingredients and packaging committed to environmental responsibility.',
    },
    {
      icon: '✓',
      title: '100% Satisfaction',
      description: 'Customer satisfaction guaranteed with our comprehensive quality assurance.',
    },
    {
      icon: '⚡',
      title: 'Fast Results',
      description: 'Quick-acting formulas that deliver visible results in minutes, not hours.',
    },
    {
      icon: '🔧',
      title: 'Professional Grade',
      description: 'Trusted by automotive professionals and enthusiasts worldwide for consistency.',
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
                Why Choose Albataroz?
              </h2>
              <p className="text-lg text-foreground/60 mt-4 max-w-2xl mx-auto">
                Experience the difference that professional-grade car care makes
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`group p-8 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-lg transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: isVisible ? `${idx * 80}ms` : '0ms',
                }}
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
