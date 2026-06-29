import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { featuredProjects } from '@/data';
import { ExternalLink, Github, ArrowUpRight, CheckCircle2, Tag } from 'lucide-react';
import { cn } from '@/utils';

type Filter = 'all' | 'enterprise' | 'personal';

export function Projects() {
  const { ref, isVisible } = useScrollReveal(0.05);
  const [filter, setFilter] = useState<Filter>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered = filter === 'all'
    ? featuredProjects
    : featuredProjects.filter(p => p.category === filter);

  return (
    <section
      id="projects"
      className="py-28 relative"
      aria-label="Featured projects"
      ref={ref}
    >
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-mono text-accent-blue tracking-widest uppercase mb-4 block">
              03. Projects
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary leading-tight">
              Featured{' '}
              <span className="text-gradient">work</span>
            </h2>
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-2 glass p-1.5 rounded-xl border border-border"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {(['all', 'enterprise', 'personal'] as Filter[]).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                role="tab"
                aria-selected={filter === f}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 capitalize',
                  filter === f
                    ? 'bg-accent-blue text-white shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                {f}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group relative glass border border-border rounded-2xl overflow-hidden card-hover"
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                aria-label={`${project.name} project`}
              >
                {/* Gradient header */}
                <div
                  className="relative h-48 flex items-center justify-center overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${project.color}15 0%, ${project.color}05 100%)` }}
                  aria-hidden="true"
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `radial-gradient(circle at 30% 50%, ${project.color}20 0%, transparent 60%)`
                    }}
                  />
                  {/* Project icon */}
                  <div
                    className="relative w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-display font-bold shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${project.color}30, ${project.color}15)`,
                      border: `1px solid ${project.color}30`,
                      color: project.color,
                    }}
                  >
                    {project.name.charAt(0)}
                  </div>

                  {/* Hover overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4"
                  >
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 glass rounded-full border border-white/20 hover:bg-white/20 transition-colors"
                        aria-label={`View ${project.name} on GitHub`}
                        onClick={e => e.stopPropagation()}
                      >
                        <Github size={18} className="text-white" />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 glass rounded-full border border-white/20 hover:bg-white/20 transition-colors"
                        aria-label={`View ${project.name} live demo`}
                        onClick={e => e.stopPropagation()}
                      >
                        <ExternalLink size={18} className="text-white" />
                      </a>
                    )}
                  </motion.div>

                  {/* Period badge */}
                  {project.period && (
                    <div className="absolute top-4 right-4 px-2.5 py-1 glass rounded-full text-xs text-text-muted border border-border">
                      {project.period}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Tag size={11} className="text-text-muted" aria-hidden="true" />
                        <span className="text-xs text-text-muted capitalize font-mono">{project.category}</span>
                      </div>
                      <h3 className="font-display font-bold text-xl text-text-primary group-hover:text-gradient transition-all">
                        {project.name}
                      </h3>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-text-muted group-hover:text-accent-blue group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-text-secondary text-sm leading-relaxed mb-4">
                    {project.longDescription}
                  </p>

                  {/* Achievements */}
                  <ul className="space-y-1.5 mb-5" role="list" aria-label="Project achievements">
                    {project.achievements.slice(0, 3).map((a, ai) => (
                      <li key={ai} className="flex items-center gap-2 text-xs text-text-secondary">
                        <CheckCircle2 size={12} style={{ color: project.color }} aria-hidden="true" />
                        {a}
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5" role="list" aria-label="Technologies">
                    {project.techStack.slice(0, 5).map(tech => (
                      <span
                        key={tech}
                        role="listitem"
                        className="px-2.5 py-0.5 text-xs font-mono text-text-muted bg-white/5 border border-border rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 5 && (
                      <span className="px-2.5 py-0.5 text-xs font-mono text-text-muted">
                        +{project.techStack.length - 5}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
