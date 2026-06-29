import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { contactInfo } from '@/data';
import { Mail, Linkedin, Github, MapPin, Phone, Send, CheckCircle, ArrowUpRight } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = { name: '', email: '', subject: '', message: '' };

export function Contact() {
  const { ref, isVisible } = useScrollReveal(0.1);
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate form submission
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
    setForm(initialForm);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const links = [
    {
      icon: Mail,
      label: 'Email',
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      color: '#3B82F6',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'abhijeet-gaurav-520835169',
      href: contactInfo.linkedin,
      color: '#0A66C2',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'abhijeetgaurav',
      href: contactInfo.github,
      color: '#6E40C9',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: contactInfo.location,
      href: null,
      color: '#10B981',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone}`,
      color: '#F59E0B',
    },
  ];

  return (
    <section
      id="contact"
      className="py-28 relative overflow-hidden"
      aria-label="Contact Abhijeet Gaurav"
      ref={ref}
    >
      <div className="absolute inset-0 section-glow" aria-hidden="true" />
      <div className="absolute inset-0 dot-pattern opacity-20" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-accent-blue tracking-widest uppercase mb-4 block">
            05. Contact
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Let's build something{' '}
            <span className="text-gradient">great</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto">
            Open to senior frontend, lead, or SDET roles. Let's talk about how I can contribute to your team.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="glass border border-border rounded-2xl p-7 mb-6">
              <h3 className="font-display font-semibold text-text-primary text-lg mb-2">
                Abhijeet Gaurav
              </h3>
              <p className="text-text-secondary text-sm mb-5">
                Lead Frontend Engineer · 5+ years building enterprise-grade web applications for Microsoft Azure Portal.
              </p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" aria-hidden="true" />
                <span className="text-xs text-accent-emerald font-medium">Available for new opportunities</span>
              </div>
            </div>

            <div className="space-y-3" role="list" aria-label="Contact methods">
              {links.map((link, i) => {
                const Icon = link.icon;
                const content = (
                  <motion.div
                    key={link.label}
                    role="listitem"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="flex items-center gap-4 p-4 glass border border-border rounded-xl hover:border-border-strong transition-all duration-200 group"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `${link.color}15`, border: `1px solid ${link.color}25` }}
                      aria-hidden="true"
                    >
                      <Icon size={16} style={{ color: link.color }} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-text-muted">{link.label}</div>
                      <div className="text-sm text-text-primary font-medium truncate">{link.value}</div>
                    </div>
                    {link.href && (
                      <ArrowUpRight
                        size={14}
                        className="ml-auto text-text-muted group-hover:text-text-secondary shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </motion.div>
                );

                return link.href ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={`Contact via ${link.label}`}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={link.label}>{content}</div>
                );
              })}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="glass border border-border rounded-2xl p-8">
              <h3 className="font-display font-semibold text-text-primary text-lg mb-6">
                Send a message
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 gap-4"
                  role="alert"
                  aria-live="polite"
                >
                  <CheckCircle size={48} className="text-accent-emerald" />
                  <h4 className="font-display font-semibold text-text-primary text-xl">
                    Message sent!
                  </h4>
                  <p className="text-text-secondary text-center">
                    Thanks for reaching out. I'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="name" className="text-xs font-medium text-text-secondary mb-1.5 block">
                        Your Name <span className="text-red-400" aria-label="required">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-white/5 border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50 focus:bg-white/8 transition-all duration-200"
                        aria-required="true"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="text-xs font-medium text-text-secondary mb-1.5 block">
                        Email Address <span className="text-red-400" aria-label="required">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 bg-white/5 border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50 focus:bg-white/8 transition-all duration-200"
                        aria-required="true"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="subject" className="text-xs font-medium text-text-secondary mb-1.5 block">
                      Subject <span className="text-red-400" aria-label="required">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Opportunity discussion / Collaboration"
                      className="w-full px-4 py-3 bg-white/5 border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50 focus:bg-white/8 transition-all duration-200"
                      aria-required="true"
                    />
                  </div>

                  <div className="mb-6">
                    <label htmlFor="message" className="text-xs font-medium text-text-secondary mb-1.5 block">
                      Message <span className="text-red-400" aria-label="required">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about the role, project, or how I can help..."
                      className="w-full px-4 py-3 bg-white/5 border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50 focus:bg-white/8 transition-all duration-200 resize-none"
                      aria-required="true"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={loading || !form.name || !form.email || !form.message}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-accent-blue text-white font-semibold rounded-xl hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    whileHover={{ scale: loading ? 1 : 1.01 }}
                    whileTap={{ scale: loading ? 1 : 0.99 }}
                    aria-busy={loading}
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} aria-hidden="true" />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
