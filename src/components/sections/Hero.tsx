import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin, Sparkles } from 'lucide-react';

const techBadges = [
  'React.js', 'TypeScript', 'Playwright', 'Azure Portal',
  'Micro-frontends', 'WCAG 2.1', 'CI/CD', 'Jest'
];

const floatingItems = [
  { label: 'React.js', x: '8%', y: '20%', delay: 0 },
  { label: 'TypeScript', x: '85%', y: '15%', delay: 0.5 },
  { label: 'Playwright', x: '12%', y: '70%', delay: 1 },
  { label: 'Azure', x: '80%', y: '65%', delay: 1.5 },
  { label: 'WCAG 2.1', x: '50%', y: '5%', delay: 0.8 },
];

export function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Animated background mesh */}
      <div className="absolute inset-0 bg-gradient-mesh" aria-hidden="true" />
      <div className="absolute inset-0 grid-pattern opacity-40" aria-hidden="true" />

      {/* Animated orbs */}
      <div
        className="orb w-[600px] h-[600px] bg-accent-blue/10 -top-40 -left-40"
        style={{ animationDelay: '0s' }}
        aria-hidden="true"
      />
      <div
        className="orb w-[500px] h-[500px] bg-accent-violet/10 -bottom-40 -right-40"
        style={{ animationDelay: '3s' }}
        aria-hidden="true"
      />
      <div
        className="orb w-[400px] h-[400px] bg-accent-cyan/8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ animationDelay: '1.5s' }}
        aria-hidden="true"
      />

      {/* Floating tech labels */}
      {floatingItems.map((item) => (
        <motion.div
          key={item.label}
          className="absolute hidden lg:flex items-center gap-1.5 px-3 py-1.5 glass rounded-full text-xs font-mono text-text-secondary border border-border"
          style={{ left: item.x, top: item.y }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0, 1, 1, 0.7, 1],
            y: [0, -8, 0, 8, 0],
            scale: [0.8, 1, 1, 1, 1]
          }}
          transition={{
            opacity: { delay: item.delay + 1, duration: 0.5 },
            y: { delay: item.delay + 1, duration: 4, repeat: Infinity, ease: 'easeInOut' },
            scale: { delay: item.delay + 1, duration: 0.5 }
          }}
          aria-hidden="true"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-blue/60 animate-pulse" />
          {item.label}
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-accent-blue/20 mb-8"
        >
          <Sparkles size={14} className="text-accent-blue" aria-hidden="true" />
          <span className="text-xs font-medium text-text-secondary">
            Lead Frontend Engineer at <span className="text-text-primary">HCL Technologies</span>
          </span>
          <span className="flex items-center gap-1 text-xs text-accent-emerald font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald animate-pulse" aria-hidden="true" />
            Available for opportunities
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
        >
          Building{' '}
          <span className="text-gradient">Enterprise-Scale</span>
          <br />
          Frontend Experiences
          <br />
          <span className="text-gradient-subtle">Used By Millions</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed"
        >
          5+ years crafting high-performance web applications for{' '}
          <span className="text-text-primary font-medium">Microsoft Azure Portal</span> at HCL Technologies.
          Expert in <span className="text-accent-blue">React.js</span>,{' '}
          <span className="text-accent-blue">TypeScript</span>,{' '}
          <span className="text-accent-violet">Playwright Automation</span>,{' '}
          <span className="text-accent-cyan">Web Accessibility</span>, and Performance Optimization.
        </motion.p>

        {/* Tech badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
          role="list"
          aria-label="Technologies"
        >
          {techBadges.map((badge) => (
            <motion.span
              key={badge}
              role="listitem"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="px-3 py-1 text-xs font-mono text-text-secondary bg-white/5 border border-border rounded-full hover:border-accent-blue/40 hover:text-text-primary transition-all duration-200"
            >
              {badge}
            </motion.span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <motion.button
            onClick={() => handleScroll('#projects')}
            className="group flex items-center gap-2 px-7 py-3.5 bg-accent-blue text-white font-semibold rounded-xl hover:bg-blue-500 transition-all duration-200 shadow-glow-blue/30 shadow-lg"
            whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(59,130,246,0.4)' }}
            whileTap={{ scale: 0.98 }}
          >
            View Projects
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </motion.button>

          <motion.a
            href="/Abhijeet_Gaurav_Resume.pdf"
            download
            className="flex items-center gap-2 px-7 py-3.5 glass border border-border text-text-primary font-semibold rounded-xl hover:border-accent-blue/40 hover:bg-white/5 transition-all duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Download resume PDF"
          >
            <Download size={16} aria-hidden="true" />
            Download Resume
          </motion.a>

          <motion.button
            onClick={() => handleScroll('#contact')}
            className="flex items-center gap-2 px-7 py-3.5 text-text-secondary hover:text-text-primary font-semibold rounded-xl hover:bg-white/5 transition-all duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Mail size={16} aria-hidden="true" />
            Contact Me
          </motion.button>
        </motion.div>

        {/* Location & Meta */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex items-center justify-center gap-6 text-sm text-text-muted"
        >
          <span className="flex items-center gap-1.5">
            <MapPin size={13} aria-hidden="true" />
            Greater Noida, India
          </span>
          <span className="w-1 h-1 rounded-full bg-text-muted" aria-hidden="true" />
          <span>Open to Remote</span>
          <span className="w-1 h-1 rounded-full bg-text-muted" aria-hidden="true" />
          <span>B.Tech – CSE, KNIT Sultanpur</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-xs text-text-muted font-mono">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-border flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-accent-blue/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
