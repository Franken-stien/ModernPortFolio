import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCounter } from '@/hooks/useCounter';
import { achievements } from '@/data';

interface CounterCardProps {
  value: string;
  label: string;
  suffix?: string;
  icon: string;
  color: string;
  index: number;
  isVisible: boolean;
}

function CounterCard({ value, label, suffix, icon, color, index, isVisible }: CounterCardProps) {
  const numericValue = parseInt(value);
  const { count, ref } = useCounter(numericValue, 2000);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className="relative glass rounded-2xl p-7 border border-border card-hover group overflow-hidden"
      role="article"
      aria-label={`${value}${suffix || ''} ${label}`}
    >
      {/* Glow background */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: `radial-gradient(ellipse at center, ${color}08 0%, transparent 70%)` }}
        aria-hidden="true"
      />

      {/* Top border accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <span className="text-2xl mb-4 block" aria-hidden="true">{icon}</span>

        <div className="flex items-baseline gap-1 mb-2">
          <span
            className="font-display font-bold text-5xl leading-none tabular-nums"
            style={{ color }}
            aria-hidden="true"
          >
            {count}
          </span>
          {suffix && (
            <span className="font-display font-bold text-2xl" style={{ color }} aria-hidden="true">
              {suffix}
            </span>
          )}
        </div>

        <p className="text-text-secondary text-sm font-medium leading-tight">{label}</p>
      </div>
    </motion.div>
  );
}

export function Achievements() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section
      id="achievements"
      className="py-28 relative overflow-hidden"
      aria-label="Key achievements and metrics"
      ref={ref}
    >
      {/* Background decoration */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-0 right-0 h-px glow-line" />
        <div className="absolute bottom-0 left-0 right-0 h-px glow-line" />
        <div className="dot-pattern absolute inset-0 opacity-30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-accent-blue tracking-widest uppercase mb-4 block">
            Impact by numbers
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Engineering{' '}
            <span className="text-gradient">outcomes</span> at scale
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Measurable impact across performance, quality, accessibility, and delivery velocity.
          </p>
        </motion.div>

        {/* Counter grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {achievements.map((achievement, i) => (
            <CounterCard
              key={achievement.label}
              {...achievement}
              index={i}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Recognition badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          {[
            { label: 'Microsoft Client Recognition', color: '#0078D4' },
            { label: 'HCL XtraMiles Award (Multiple)', color: '#10B981' },
            { label: 'Promoted Lead Engineer', color: '#8B5CF6' },
          ].map((badge) => (
            <div
              key={badge.label}
              className="flex items-center gap-2 px-5 py-2.5 glass border border-border rounded-full"
              role="img"
              aria-label={badge.label}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: badge.color }}
                aria-hidden="true"
              />
              <span className="text-sm text-text-secondary font-medium">{badge.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
