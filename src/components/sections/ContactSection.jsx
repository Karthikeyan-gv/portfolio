import { useEffect, useRef, useState } from 'react';
import { ContactIcon } from '../ui/ContactIcon';
import { GlassCard } from '../ui/GlassCard';
import { SectionHeader } from '../ui/SectionHeader';

/**
 * Fully dynamic Contact section driven by portfolioData.contact.
 * All headings, availability banner, action buttons, social channels, and location
 * come directly from data so adding/editing channels never requires JSX edits.
 */
export function ContactSection({ sectionMeta, contactData }) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!contactData?.email) return;
    let copiedOk = false;

    try {
      await navigator.clipboard.writeText(contactData.email);
      copiedOk = true;
    } catch {
      try {
        const helper = document.createElement('textarea');
        helper.value = contactData.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        copiedOk = document.execCommand('copy');
        document.body.removeChild(helper);
      } catch {
        copiedOk = false;
      }
    }

    if (copiedOk) {
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const channels = [];

  if (contactData?.email) {
    channels.push({
      label: contactData.emailCard?.label || 'Email',
      hint: contactData.emailCard?.hint || '',
      icon: contactData.emailCard?.icon || 'email',
      value: contactData.email,
      href: `mailto:${contactData.email}`,
      external: false,
    });
  }

  for (const item of contactData?.channels || []) {
    if (item?.url) {
      channels.push({
        label: item.label,
        hint: item.hint,
        icon: item.icon || item.label,
        value: item.display || item.url,
        href: item.url,
        external: item.external ?? true,
      });
    }
  }

  const locationValue =
    typeof contactData?.location === 'string'
      ? contactData.location
      : contactData?.location?.value;
  const locationLabel =
    typeof contactData?.location === 'object' ? contactData.location?.label : 'Location';
  const locationHint =
    typeof contactData?.location === 'object' ? contactData.location?.hint : '';

  return (
    <section
      id={sectionMeta?.id || 'contact'}
      className="mx-auto w-full max-w-5xl"
    >
      <SectionHeader index={sectionMeta?.index} title={sectionMeta?.title} />

      {channels.length > 0 || locationValue ? (
        <div className="space-y-4">
          {/* Quick-Action Banner */}
          {contactData?.email && (
            <GlassCard hoverable className="p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  {contactData.availabilityBadge && (
                    <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-emerald-200 uppercase">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>{contactData.availabilityBadge}</span>
                    </div>
                  )}
                  {contactData.bannerTitle && (
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {contactData.bannerTitle}
                    </h3>
                  )}
                  {contactData.bannerSubtitle && (
                    <p className="mt-1 text-sm text-white">
                      {contactData.bannerSubtitle}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
                  {contactData.sendEmailLabel && (
                    <a
                      href={`mailto:${contactData.email}`}
                      className="cta-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-white uppercase transition-[border-color,box-shadow,background] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                    >
                      <span>{contactData.sendEmailLabel}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}

                  {contactData.copyEmailLabel && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="glass-pill cursor-pointer rounded-full px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-violet-200 uppercase transition-colors duration-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      {copied ? contactData.copiedLabel || 'Copied ✓' : contactData.copyEmailLabel}
                    </button>
                  )}
                </div>
              </div>
            </GlassCard>
          )}

          {/* Symmetrical Channel + Location Grid */}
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
                        <ContactIcon label={item.icon} />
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

            {locationValue && (
              <GlassCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15">
                    <ContactIcon label="Location" />
                  </span>
                  <div>
                    <span className="block font-mono text-xs tracking-[0.2em] text-violet-200 uppercase">
                      {locationLabel}
                    </span>
                    {locationHint && (
                      <span className="block text-[11px] text-white/80">
                        {locationHint}
                      </span>
                    )}
                  </div>
                </div>
                <p className="mt-4 truncate text-sm font-medium text-white">
                  {locationValue}
                </p>
              </GlassCard>
            )}
          </div>
        </div>
      ) : (
        <GlassCard className="p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.18em] text-violet-200 uppercase">
            {contactData?.emptyTitle}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-white">
            {contactData?.emptyMessage}
          </p>
        </GlassCard>
      )}
    </section>
  );
}
