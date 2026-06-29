import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { skillGroups } from '@/data';

export function Skills() {
  const { ref, isVisible } = useScrollReveal(0.05);

  return (
    <section
      id="skills"
      className="py-28 relative overflow-hidden"
      aria-label="Technical skills"
      ref={ref}
    >
      <div className="absolute inset-0 section-glow" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-accent-blue tracking-widest uppercase mb-4 block">
            04. Skills
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary leading-tight">
            My technical{' '}
            <span className="text-gradient">toolkit</span>
          </h2>
        </motion.div>

        {/* Skill groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillGroups.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: groupIdx * 0.1 }}
              className="glass border border-border rounded-2xl p-6 card-hover group"
              role="region"
              aria-label={`${group.category} skills`}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ background: group.color, boxShadow: `0 0 8px ${group.color}60` }}
                  aria-hidden="true"
                />
                <h3 className="font-display font-semibold text-text-primary">{group.category}</h3>
              </div>

              {/* Skills list */}
              <div className="flex flex-wrap gap-2" role="list">
                {group.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    role="listitem"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: groupIdx * 0.1 + skillIdx * 0.04 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 py-1.5 text-xs font-mono rounded-lg border transition-all duration-200 cursor-default"
                    style={{
                      background: `${group.color}0D`,
                      borderColor: `${group.color}25`,
                      color: group.color,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = `${group.color}60`;
                      (e.currentTarget as HTMLElement).style.background = `${group.color}20`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = `${group.color}25`;
                      (e.currentTarget as HTMLElement).style.background = `${group.color}0D`;
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Engineering excellence strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 p-8 glass border border-border rounded-2xl"
          role="region"
          aria-label="Engineering excellence areas"
        >
          <h3 className="font-display font-semibold text-text-primary mb-6 text-center">
            Engineering Excellence
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '♿', title: 'WCAG 2.1 Accessibility', desc: 'Compliance & audit passing' },
              { icon: '⚡', title: 'Performance Engineering', desc: 'Load time & Core Web Vitals' },
              { icon: '🧪', title: 'Testing Strategy', desc: 'Unit, E2E, TDD' },
              { icon: '🚢', title: 'CI/CD Automation', desc: 'Zero-downtime releases' },
              { icon: '🔄', title: 'SDK Upgrades', desc: 'Breaking change management' },
              { icon: '🏗️', title: 'Code Reviews', desc: 'Quality & best practices' },
              { icon: '👥', title: 'Team Mentoring', desc: 'Junior engineer growth' },
              { icon: '🤖', title: 'AI-Augmented Dev', desc: 'Copilot & Claude usage' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0 }}
                animate={isVisible ? { opacity: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.05 }}
                className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                <span className="text-xl shrink-0" aria-hidden="true">{item.icon}</span>
                <div>
                  <div className="text-xs font-semibold text-text-primary leading-tight">{item.title}</div>
                  <div className="text-xs text-text-muted mt-0.5">{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
