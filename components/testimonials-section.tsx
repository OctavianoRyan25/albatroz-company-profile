'use client'

import { useEffect, useRef, useState } from 'react';

export function TestimonialsSection() {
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

  const testimonials = [
    {
      name: 'Ahmad Rizki',
      role: 'Car Enthusiast',
      content: 'Albataroz products transformed my car\'s appearance. The tire polish delivers a professional shine that lasts weeks!',
      rating: 5,
    },
    {
      name: 'Siti Nurhaliza',
      role: 'Professional Detailer',
      content: 'I use Albataroz for all my clients. The quality is consistent and customers always love the results.',
      rating: 5,
    },
    {
      name: 'Budi Santoso',
      role: 'Fleet Manager',
      content: 'The hydraulic equipment from Albataroz is reliable and durable. Great investment for our workshop.',
      rating: 5,
    },
  ];

  return (
    <section ref={ref} className="py-20 md:py-32 bg-gradient-to-b from-blue-50/30 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
                Loved by Car Enthusiasts
              </h2>
              <p className="text-lg text-foreground/60 mt-4 max-w-2xl mx-auto">
                Join thousands of satisfied customers who trust Albataroz
              </p>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className={`group p-8 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: isVisible ? `${idx * 100}ms` : '0ms',
                }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-xl">
                      ⭐
                    </span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground/80 leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-primary">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className={`mt-16 grid grid-cols-3 gap-8 pt-16 border-t border-border transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">5K+</p>
              <p className="text-foreground/70">Happy Customers</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-secondary mb-2">4.9/5</p>
              <p className="text-foreground/70">Average Rating</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-accent mb-2">100%</p>
              <p className="text-foreground/70">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
