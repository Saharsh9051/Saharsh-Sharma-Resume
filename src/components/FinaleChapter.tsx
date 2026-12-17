import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Loader2, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { downloadResumePdf } from '../utils/resumeDownload';

type CopiedField = 'email' | 'phone' | null;
type DownloadState = 'idle' | 'downloading' | 'downloaded' | 'error';

export function FinaleChapter() {
  const [copiedField, setCopiedField] = useState<CopiedField>(null);
  const [downloadState, setDownloadState] = useState<DownloadState>('idle');

  const handleResumeDownload = async () => {
    if (downloadState === 'downloading') {
      return;
    }
    setDownloadState('downloading');
    const result = await downloadResumePdf();
    setDownloadState(result.ok ? 'downloaded' : 'error');
    window.setTimeout(() => {
      setDownloadState('idle');
    }, 2600);
  };

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
    } catch {
      // Fallback for restricted clipboard permissions
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedField(field);
    }

    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2400);
  };

  return (
    <section id="contact" className="relative z-10 border-t border-white/[0.08] pt-24 pb-12 sm:pt-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left Closing Statement */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#60A5FA] tabular-nums">
              Chapter 06 · The Finale
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Let&apos;s build something dependable and ambitious.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#D1D5DB]">
              Based in {PROFILE.location} and experienced in remote international delivery across
              AI engineering, full-stack web applications, and cloud automation. Reach out directly
              via email, phone, or LinkedIn.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.emailHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send an Email</span>
              </a>

              <button
                type="button"
                onClick={handleResumeDownload}
                disabled={downloadState === 'downloading'}
                aria-label="Download Full Resume PDF"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.15] px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/[0.04] disabled:opacity-75 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                {downloadState === 'downloading' ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : downloadState === 'downloaded' ? (
                  <Check className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                ) : (
                  <Download className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {downloadState === 'downloading'
                    ? 'Downloading PDF...'
                    : downloadState === 'downloaded'
                      ? 'Resume PDF Downloaded'
                      : downloadState === 'error'
                        ? 'Retry Resume Download'
                        : 'Download Full Resume PDF'}
                </span>
              </button>
            </div>
          </div>

          {/* Right Direct Contact Directory */}
          <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.09] bg-[#0B0E14] px-6 py-2 lg:col-span-6">
            {/* Email Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-5">
              <div>
                <p className="text-xs text-[#9CA3AF]">Email</p>
                <a
                  href={PROFILE.emailHref}
                  className="mt-1 block font-mono text-sm text-white transition-colors hover:text-[#60A5FA] sm:text-base"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] px-3.5 py-2 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-5">
              <div>
                <p className="text-xs text-[#9CA3AF]">Phone</p>
                <a
                  href={PROFILE.phoneHref}
                  className="mt-1 inline-flex items-center gap-2 font-mono text-sm text-white transition-colors hover:text-[#60A5FA] sm:text-base tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phone)}
                aria-label="Copy phone number"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] px-3.5 py-2 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Phone</span>
                  </>
                )}
              </button>
            </div>

            {/* LinkedIn Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-5">
              <div className="min-w-0">
                <p className="text-xs text-[#9CA3AF]">LinkedIn</p>
                <a
                  href={PROFILE.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block truncate font-mono text-sm text-white transition-colors hover:text-[#60A5FA]"
                >
                  {PROFILE.linkedinLabel}
                </a>
              </div>
              <a
                href={PROFILE.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] px-3.5 py-2 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
              >
                <span>Open Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Location Row */}
            <div className="py-5">
              <p className="text-xs text-[#9CA3AF]">Location</p>
              <p className="mt-1 text-sm font-medium text-white">
                {PROFILE.location}
                <span className="mx-2 text-white/30" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#9CA3AF]">{PROFILE.remoteContext}</span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Quiet Editorial Footer */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}
            <span className="mx-2 text-white/25" aria-hidden="true">
              ·
            </span>
            {PROFILE.title}
          </p>

          <a
            href="#opening"
            className="inline-flex items-center gap-1.5 font-medium text-[#D1D5DB] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </section>
  );
}
