import { useEffect, useRef, useState } from 'react';
import { ContactIcon } from '../ui/ContactIcon';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Recruiter-ready Contact section featuring direct mailto + one-click Copy Email,
 * availability banner, functional profile cards, and location.
 */
export function ContactSection({ contact, onBackHome }) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!contact?.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: ignore if clipboard access is blocked
    }
  };

  const channels = [];

  if (contact?.email) {
    channels.push({
      label: 'Email',
      hint: 'Direct inbox',
      value: contact.email,
      href: `mailto:${contact.email}`,
      external: false,
    });
  }
  if (contact?.linkedin) {
    channels.push({
      label: 'LinkedIn',
      hint: 'Professional network',
      value: 'linkedin.com/in/karthikeyangv',
      href: contact.linkedin,
      external: true,
    });
  }
  if (contact?.github) {
    channels.push({
      label: 'GitHub',
      hint: 'Code & repositories',
      value: 'github.com/Karthikeyan-gv',
      href: contact.github,
      external: true,
    });
  }
  if (contact?.otherLinks?.length > 0) {
    for (const link of contact.otherLinks) {
      if (link?.url) {
        channels.push({
          label: link.label || 'Link',
          hint: link.hint || 'Developer profile',
          value: link.display || link.url,
          href: link.url,
          external: true,
        });
      }
    }
  }

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-5xl"
    >
      <SectionHeader index="09" title="Contact" onBackHome={onBackHome} />

      {channels.length > 0 || contact?.location ? (
        <div className="space-y-4">
          {/* Recruiter Quick-Action Banner */}
          {contact?.email && (
            <GlassCard hoverable className="p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-emerald-200 uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <span>Open to Internship Opportunities</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    Let&apos;s Connect
                  </h3>
                  <p className="mt-1 text-sm text-white">
                    Software Engineering &amp; Full-Stack Development roles.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-violet-400/60 bg-violet-500/28 px-5 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors duration-200 hover:border-violet-300 hover:bg-violet-500/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <span>Send Email</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="glass-pill cursor-pointer rounded-full px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-violet-200 uppercase transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    {copied ? 'Copied ✓' : 'Copy Email'}
                  </button>
                </div>
              </div>
            </GlassCard>
          )}

          {/* 2x2 Symmetrical Channel + Location Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {channels.map((item) => (
              <a
                key={`${item.label}-${item.href}`}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <GlassCard hoverable className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15">
                        <ContactIcon label={item.label} />
                      </span>
                      <div>
                        <span className="block font-mono text-xs tracking-[0.2em] text-violet-200 uppercase">
                          {item.label}
                        </span>
                        {item.hint && (
                          <span className="block text-[11px] text-white/80">
                            {item.hint}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-violet-200 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </div>
                  <p className="mt-4 truncate text-sm font-medium text-white">
                    {item.value}
                  </p>
                </GlassCard>
              </a>
            ))}

            {contact?.location && (
              <GlassCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15">
                    <ContactIcon label="Location" />
                  </span>
                  <div>
                    <span className="block font-mono text-xs tracking-[0.2em] text-violet-200 uppercase">
                      Location
                    </span>
                    <span className="block text-[11px] text-white/80">
                      Based in India
                    </span>
                  </div>
                </div>
                <p className="mt-4 truncate text-sm font-medium text-white">
                  {contact.location}
                </p>
              </GlassCard>
            )}
          </div>
        </div>
      ) : (
        <GlassCard className="p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.18em] text-violet-200 uppercase">
            Section Ready · Contact
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-white">
            Share your email address, LinkedIn, GitHub, and any other professional links to activate functional direct links here.
          </p>
        </GlassCard>
      )}
    </section>
  );
}
