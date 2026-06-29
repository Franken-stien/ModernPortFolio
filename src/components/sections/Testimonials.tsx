import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { testimonials } from '@/data';
import { Quote } from 'lucide-react';

export function Testimonials() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section
      id="testimonials"
      className="py-28 relative"
      aria-label="Recognition and testimonials"
      ref={ref}
    >
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-accent-blue tracking-widest uppercase mb-4 block">
            Recognition
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
            What people{' '}
            <span className="text-gradient">say</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto">
            Recognition from Microsoft stakeholders and HCL leadership for consistent delivery excellence.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass border border-border rounded-2xl p-7 card-hover relative overflow-hidden group"
              aria-label={`Recognition from ${testimonial.company}`}
            >
              {/* Top accent */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent-blue/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                aria-hidden="true"
              />

              {/* Quote icon */}
              <Quote
                size={28}
                className="text-accent-blue/30 mb-5"
                aria-hidden="true"
              />

              {/* Content */}
              <p className="text-text-secondary text-sm leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-display font-bold text-white"
                  style={{ background: `linear-gradient(135deg, #3B82F6, #8B5CF6)` }}
                  aria-hidden="true"
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-text-primary text-sm">{testimonial.name}</div>
                  <div className="text-text-muted text-xs">{testimonial.role} · {testimonial.company}</div>
                </div>
                <div className="ml-auto">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue">
                    {testimonial.relation}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
