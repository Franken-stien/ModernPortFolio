import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { experiences } from '@/data';
import { ChevronRight, CheckCircle2, Calendar, Building2 } from 'lucide-react';
import { cn } from '@/utils';

export function Experience() {
  const { ref, isVisible } = useScrollReveal(0.05);
  const [activeExp, setActiveExp] = useState(experiences[0].id);
  const [activeProject, setActiveProject] = useState(0);

  const currentExp = experiences.find(e => e.id === activeExp)!;
  const project = currentExp.projects[activeProject];

  return (
    <section
      id="experience"
      className="py-28 relative"
      aria-label="Professional experience"
      ref={ref}
    >
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-accent-blue tracking-widest uppercase mb-4 block">
            02. Experience
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary leading-tight">
            Where I've{' '}
            <span className="text-gradient">built things</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Timeline sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1 space-y-3"
            role="tablist"
            aria-label="Companies"
          >
            {experiences.map((exp, i) => (
              <motion.button
                key={exp.id}
                onClick={() => { setActiveExp(exp.id); setActiveProject(0); }}
                role="tab"
                aria-selected={activeExp === exp.id}
                aria-controls={`panel-${exp.id}`}
                id={`tab-${exp.id}`}
                className={cn(
                  'w-full text-left p-5 rounded-2xl border transition-all duration-300',
                  activeExp === exp.id
                    ? 'glass border-accent-blue/30 shadow-glow-blue/10 shadow-lg'
                    : 'glass border-border hover:border-border-strong'
                )}
                initial={{ opacity: 0, y: 10 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-display font-bold text-text-primary text-sm">{exp.company}</span>
                  {activeExp === exp.id && (
                    <ChevronRight size={14} className="text-accent-blue" aria-hidden="true" />
                  )}
                </div>
                <div className="font-medium text-text-secondary text-xs mb-1">{exp.role}</div>
                <div className="flex items-center gap-1 text-text-muted text-xs">
                  <Calendar size={10} aria-hidden="true" />
                  {exp.period}
                </div>
                {activeExp === exp.id && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {exp.projects.map((p, pi) => (
                      <button
                        key={p.id}
                        onClick={(e) => { e.stopPropagation(); setActiveProject(pi); }}
                        className={cn(
                          'text-xs px-2.5 py-1 rounded-full border transition-all duration-200',
                          activeProject === pi
                            ? 'bg-accent-blue/20 border-accent-blue/40 text-accent-blue'
                            : 'border-border text-text-muted hover:text-text-secondary'
                        )}
                        aria-pressed={activeProject === pi}
                        aria-label={`View ${p.name} project`}
                      >
                        {p.name.split(' ').slice(-1)[0]}
                      </button>
                    ))}
                  </div>
                )}
              </motion.button>
            ))}
          </motion.div>

          {/* Project detail */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2"
            role="tabpanel"
            id={`panel-${activeExp}`}
            aria-labelledby={`tab-${activeExp}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeExp}-${activeProject}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="glass border border-border rounded-2xl p-8"
              >
                {/* Project header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Building2 size={14} className="text-text-muted" aria-hidden="true" />
                      <span className="text-xs text-text-muted font-mono">{currentExp.company}</span>
                      {project.period && (
                        <>
                          <span className="text-text-muted" aria-hidden="true">·</span>
                          <span className="text-xs text-text-muted font-mono">{project.period}</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-2xl text-text-primary">{project.name}</h3>
                    <p className="text-text-secondary mt-1">{project.description}</p>
                  </div>
                  <span
                    className="shrink-0 px-3 py-1 text-xs rounded-full font-medium"
                    style={{
                      background: `${project.color}20`,
                      color: project.color,
                      border: `1px solid ${project.color}30`,
                    }}
                  >
                    {project.category === 'enterprise' ? 'Enterprise' : 'Personal'}
                  </span>
                </div>

                {/* Long description */}
                <p className="text-text-secondary text-sm leading-relaxed mb-6 pb-6 border-b border-border">
                  {project.longDescription}
                </p>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="font-semibold text-text-primary text-sm mb-3">Key Achievements</h4>
                  <ul className="space-y-2.5" role="list">
                    {project.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-text-secondary">
                        <CheckCircle2
                          size={15}
                          className="shrink-0 mt-0.5"
                          style={{ color: project.color || '#3B82F6' }}
                          aria-hidden="true"
                        />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech stack */}
                <div>
                  <h4 className="font-semibold text-text-primary text-sm mb-3">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
                    {project.techStack.map(tech => (
                      <span
                        key={tech}
                        role="listitem"
                        className="px-3 py-1 text-xs font-mono text-text-secondary bg-white/5 border border-border rounded-full hover:border-border-strong transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
