import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { contactInfo } from '@/data';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-border py-10 relative"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="absolute top-0 left-0 right-0 h-px glow-line" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left */}
          <div className="text-center md:text-left">
            <div className="font-display font-bold text-text-primary mb-1">Abhijeet Gaurav</div>
            <div className="text-sm text-text-muted">Lead Frontend Engineer · Greater Noida, India</div>
          </div>

          {/* Social links */}
          <nav aria-label="Social media links">
            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: contactInfo.github, label: 'GitHub' },
                { icon: Linkedin, href: contactInfo.linkedin, label: 'LinkedIn' },
                { icon: Mail, href: `mailto:${contactInfo.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center glass border border-border rounded-lg text-text-muted hover:text-text-primary hover:border-border-strong transition-all duration-200"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={15} aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </nav>

          {/* Right */}
          <p className="text-xs text-text-muted flex items-center gap-1.5">
            © {year} Built with
            <Heart size={11} className="text-red-400" aria-hidden="true" />
            using React & TypeScript
          </p>
        </div>
      </div>
    </footer>
  );
}
