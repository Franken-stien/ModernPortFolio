import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Briefcase, Award, TrendingUp, Users } from 'lucide-react';

const highlights = [
  {
    icon: Briefcase,
    label: '5+ Years',
    sub: 'Enterprise Frontend',
    color: '#3B82F6',
  },
  {
    icon: TrendingUp,
    label: 'Promoted',
    sub: 'In 3.5 Years',
    color: '#10B981',
  },
  {
    icon: Award,
    label: 'Microsoft',
    sub: 'Recognized',
    color: '#F59E0B',
  },
  {
    icon: Users,
    label: 'Millions',
    sub: 'Users Served',
    color: '#8B5CF6',
  },
];

const pillars = [
  {
    title: 'Enterprise Architecture',
    desc: 'Building micro-frontend architectures that scale to millions of users with zero downtime deployments.',
    color: 'from-blue-500/10 to-blue-600/5',
    border: 'border-blue-500/20',
  },
  {
    title: 'Testing Excellence',
    desc: 'End-to-end Playwright automation and Jest unit testing with 90%+ coverage that prevents regressions at scale.',
    color: 'from-emerald-500/10 to-emerald-600/5',
    border: 'border-emerald-500/20',
  },
  {
    title: 'Accessibility First',
    desc: 'WCAG 2.1 compliance as a core engineering value, not an afterthought — resolving 200+ a11y vulnerabilities.',
    color: 'from-violet-500/10 to-violet-600/5',
    border: 'border-violet-500/20',
  },
  {
    title: 'Performance Engineering',
    desc: 'Code splitting, lazy loading, and memoization strategies that delivered a 35% reduction in load time.',
    color: 'from-amber-500/10 to-amber-600/5',
    border: 'border-amber-500/20',
  },
];

export function About() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section
      id="about"
      className="py-28 relative overflow-hidden"
      aria-label="About Abhijeet Gaurav"
      ref={ref}
    >
      <div className="absolute inset-0 section-glow" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="text-xs font-mono text-accent-blue tracking-widest uppercase mb-4 block">
            01. About
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-6 leading-tight">
            Engineering at the{' '}
            <span className="text-gradient">intersection</span> of scale,
            quality, and craft.
          </h2>
          <div className="space-y-4 text-text-secondary leading-relaxed text-lg">
            <p>
              I'm a <strong className="text-text-primary font-semibold">Lead Frontend Engineer</strong> at HCL Technologies,
              contributing to <strong className="text-text-primary font-semibold">Microsoft Azure Portal</strong> — one of the world's most
              widely used cloud management platforms serving enterprise users globally.
            </p>
            <p>
              Promoted to Lead Engineer within 3.5 years based on consistent technical leadership and measurable
              impact. I specialize in building enterprise-grade React applications that balance developer
              experience, performance, and accessibility at massive scale.
            </p>
            <p>
              Beyond code, I care deeply about engineering culture — mentoring junior engineers,
              driving accessibility-first development, and championing test automation as a core engineering discipline.
            </p>
          </div>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-5 border border-border card-hover"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${item.color}20` }}
                  aria-hidden="true"
                >
                  <Icon size={20} style={{ color: item.color }} />
                </div>
                <div className="font-display font-bold text-xl text-text-primary">{item.label}</div>
                <div className="text-sm text-text-secondary mt-0.5">{item.sub}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Engineering pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className={`p-6 rounded-2xl bg-gradient-to-br ${pillar.color} border ${pillar.border} backdrop-blur-sm`}
            >
              <h3 className="font-display font-semibold text-text-primary text-lg mb-2">
                {pillar.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
