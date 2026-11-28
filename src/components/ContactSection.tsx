import { useEffect, useRef, useState, type FormEvent } from 'react';
import confetti from 'canvas-confetti';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  RotateCcw,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { useSound } from '../context/SoundContext';
import {
  buildMailtoHref,
  computeConfettiOrigin,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import {
  SPRING_BUTTON_HOVER,
  SPRING_BUTTON_TAP,
  SPRING_BUTTON_TRANSITION,
  SPRING_LINK_HOVER,
  SPRING_LINK_TAP,
  SPRING_LINK_TRANSITION,
} from '../utils/motionPresets';
import { TapeStrip } from './TactileMotifs';
import { SECTION_SEO } from '../utils/seo';

const CONFETTI_COLORS = ['#FCA311', '#14213D', '#000000', '#E5E5E5', '#FFFFFF'];

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

interface ContactSectionProps {
  prefilledTopic?: string;
}

interface DeliveryReceipt {
  id: string;
  deliveredVia: 'email' | 'inbox';
  timestamp: string;
  mailtoFallback: string;
  senderName: string;
}

export function ContactSection({ prefilledTopic }: ContactSectionProps) {
  const { t } = useLanguage();
  const { playSuccess } = useSound();
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [errorMailto, setErrorMailto] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<DeliveryReceipt | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const formColumnRef = useRef<HTMLDivElement>(null);
  const confettiTimersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      confettiTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      confettiTimersRef.current = [];
    };
  }, []);

  const triggerSuccessConfetti = () => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const rect = formColumnRef.current?.getBoundingClientRect() ?? null;
    const origin = computeConfettiOrigin(rect, {
      width: window.innerWidth,
      height: window.innerHeight,
    });

    confetti({
      particleCount: 75,
      spread: 78,
      startVelocity: 42,
      scalar: 1.05,
      ticks: 220,
      zIndex: 70,
      shapes: ['square'],
      colors: CONFETTI_COLORS,
      origin,
      disableForReducedMotion: true,
    });

    const sideBurstTimer = window.setTimeout(() => {
      confetti({
        particleCount: 38,
        angle: 60,
        spread: 58,
        startVelocity: 36,
        ticks: 200,
        zIndex: 70,
        shapes: ['square'],
        colors: CONFETTI_COLORS,
        origin: { x: Math.max(0.12, origin.x - 0.14), y: origin.y },
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 38,
        angle: 120,
        spread: 58,
        startVelocity: 36,
        ticks: 200,
        zIndex: 70,
        shapes: ['square'],
        colors: CONFETTI_COLORS,
        origin: { x: Math.min(0.88, origin.x + 0.14), y: origin.y },
        disableForReducedMotion: true,
      });
    }, 160);

    confettiTimersRef.current.push(sideBurstTimer);
  };

  useEffect(() => {
    if (!prefilledTopic) return;
    setReceipt(null);
    setServerError(null);
    setErrorMailto(null);
    setValues((prev) => ({
      ...prev,
      subject: prefilledTopic,
    }));
  }, [prefilledTopic]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      playSuccess();
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setServerError(null);
      return;
    }

    setErrors({});
    setServerError(null);
    setErrorMailto(null);
    setIsSubmitting(true);

    const mailtoFallback = buildMailtoHref(PROFILE.email, values);
    const requestPayload = JSON.stringify({
      name: values.name,
      email: values.email,
      subject: values.subject,
      message: values.message,
      website: honeypot,
    });

    type ContactApiResponse = {
      ok?: boolean;
      id?: string;
      deliveredVia?: 'email' | 'inbox';
      timestamp?: string;
      error?: string;
      fieldErrors?: ContactFormErrors;
    };

    const postInquiry = async () => {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: requestPayload,
      });
      const data = (await response
        .json()
        .catch(() => null)) as ContactApiResponse | null;
      return { response, data };
    };

    try {
      let attempt = await postInquiry();
      const isTransientProxyFailure =
        [502, 503, 504].includes(attempt.response.status) ||
        (attempt.data === null && attempt.response.status >= 500);

      if (isTransientProxyFailure) {
        await new Promise((resolve) => window.setTimeout(resolve, 900));
        attempt = await postInquiry();
      }

      const { response, data } = attempt;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setErrorMailto(mailtoFallback);
        setServerError(
          data?.error ||
            'Could not send your message right now. You can use the direct email option on the right.'
        );
        return;
      }

      setReceipt({
        id: data.id || 'AR-SENT',
        deliveredVia: data.deliveredVia === 'email' ? 'email' : 'inbox',
        timestamp: data.timestamp || new Date().toISOString(),
        mailtoFallback,
        senderName: values.name.trim(),
      });
      triggerSuccessConfetti();
      playSuccess();
      setValues(INITIAL_VALUES);
      setHoneypot('');
    } catch {
      setErrorMailto(mailtoFallback);
      setServerError(
        'Network error while sending your message. Please try again or copy my email directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      itemScope
      itemType="https://schema.org/ContactPage"
      className="relative overflow-x-clip scroll-mt-24 bg-white-paper py-16 text-[var(--theme-surface-text)] sm:py-24"
    >
      <meta itemProp="name" content={SECTION_SEO.contact.name} />
      <meta itemProp="description" content={SECTION_SEO.contact.description} />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Signature Kiki giant framed brutalist container */}
        <div className="border-[3px] border-[var(--theme-border)] bg-[var(--theme-surface)] p-6 brutal-shadow-lg sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left column: Hand-drawn icon + bold headline + validated direct contact form */}
            <div ref={formColumnRef} className="lg:col-span-7">
              {/* Hand-drawn minimalist envelope sketch motif */}
              <div className="mb-4 inline-flex items-center gap-3">
                <span className="inline-flex h-12 w-12 -rotate-3 items-center justify-center border-2 border-black bg-[#FCA311] brutal-shadow-sm">
                  <Mail className="h-6 w-6 stroke-[2.2] text-black" />
                </span>
                <span className="font-hand text-2xl font-bold text-[var(--theme-surface-accent)]">
                  {t.contact.eyebrow}
                </span>
              </div>

              <h2 className="font-display text-4xl uppercase leading-[0.98] text-[var(--theme-surface-text)] sm:text-5xl lg:text-[3.4rem]">
                {t.contact.heading}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--theme-surface-muted)] sm:text-base">
                {t.contact.subtitle}
              </p>

              {receipt ? (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="contact-receipt"
                  className="mt-7 border-[2.5px] border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] p-6 brutal-shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border-2 border-black bg-[#FCA311] text-black">
                      <CheckCircle2 className="h-5 w-5 stroke-[2.5]" />
                    </span>
                    <div>
                      <p className="font-display text-2xl uppercase leading-none text-[var(--theme-surface-text)]">
                        {t.contact.deliveredTitle}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--theme-surface-muted)]">
                        {t.contact.deliveredThanks}{' '}
                        <strong className="font-bold text-[var(--theme-surface-text)]">
                          {receipt.senderName}
                        </strong>
                        !{' '}
                        {receipt.deliveredVia === 'email'
                          ? t.contact.deliveredViaEmail
                          : t.contact.deliveredViaInbox}
                        . {t.contact.deliveredOutro}
                      </p>
                      <p
                        dir="ltr"
                        className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--theme-surface-accent)]"
                      >
                        REF: {receipt.id}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t-2 border-dashed border-[var(--theme-divider)] pt-4">
                    <motion.button
                      type="button"
                      onClick={() => setReceipt(null)}
                      whileHover={SPRING_BUTTON_HOVER}
                      whileTap={SPRING_BUTTON_TAP}
                      transition={SPRING_BUTTON_TRANSITION}
                      className="brutal-btn inline-flex items-center gap-2 border-2 border-[var(--theme-border)] bg-[#FCA311] px-5 py-2.5 font-display text-sm uppercase tracking-wider text-black brutal-shadow-sm"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>{t.contact.sendAnother}</span>
                    </motion.button>

                    <motion.a
                      href={receipt.mailtoFallback}
                      whileHover={SPRING_LINK_HOVER}
                      whileTap={SPRING_LINK_TAP}
                      transition={SPRING_LINK_TRANSITION}
                      className="inline-block font-hand text-xl font-bold text-[var(--theme-surface-accent)] underline decoration-[#FCA311] decoration-2 underline-offset-4 hover:text-[var(--theme-surface-text)]"
                    >
                      {t.contact.openMailCopy}
                    </motion.a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-7 space-y-4"
                >
                  {/* Honeypot field hidden from human visitors */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-display text-sm uppercase tracking-wider text-[var(--theme-surface-text)]"
                      >
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }));
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder="Abdul Rahman"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 w-full border-2 border-[var(--theme-border)] bg-[var(--theme-input-bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--theme-input-text)] placeholder:text-[var(--theme-input-placeholder)] focus:border-[#FCA311] focus:bg-[var(--theme-input-focus-bg)] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          role="alert"
                          className="mt-1 text-xs font-semibold text-[var(--theme-surface-accent)]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-display text-sm uppercase tracking-wider text-[var(--theme-surface-text)]"
                      >
                        {t.contact.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        dir="ltr"
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }));
                          if (errors.email) {
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                          }
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 w-full border-2 border-[var(--theme-border)] bg-[var(--theme-input-bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--theme-input-text)] placeholder:text-[var(--theme-input-placeholder)] focus:border-[#FCA311] focus:bg-[var(--theme-input-focus-bg)] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          role="alert"
                          className="mt-1 text-xs font-semibold text-[var(--theme-surface-accent)]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-display text-sm uppercase tracking-wider text-[var(--theme-surface-text)]"
                    >
                      {t.contact.topicLabel}
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          subject: e.target.value,
                        }))
                      }
                      placeholder={t.contact.topicPlaceholder}
                      className="mt-1.5 w-full border-2 border-[var(--theme-border)] bg-[var(--theme-input-bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--theme-input-text)] placeholder:text-[var(--theme-input-placeholder)] focus:border-[#FCA311] focus:bg-[var(--theme-input-focus-bg)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-display text-sm uppercase tracking-wider text-[var(--theme-surface-text)]"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }));
                        if (errors.message) {
                          setErrors((prev) => ({
                            ...prev,
                            message: undefined,
                          }));
                        }
                      }}
                      placeholder={t.contact.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1.5 w-full resize-none border-2 border-[var(--theme-border)] bg-[var(--theme-input-bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--theme-input-text)] placeholder:text-[var(--theme-input-placeholder)] focus:border-[#FCA311] focus:bg-[var(--theme-input-focus-bg)] focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        role="alert"
                        className="mt-1 text-xs font-semibold text-[var(--theme-surface-accent)]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      data-testid="contact-server-error"
                      className="flex flex-col gap-2 border-2 border-[var(--theme-border)] bg-[#FCA311]/20 px-3.5 py-3 text-xs font-semibold text-[var(--theme-surface-text)] sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--theme-surface-accent)]" />
                        <span>{serverError}</span>
                      </div>
                      {errorMailto && (
                        <a
                          href={errorMailto}
                          className="inline-flex shrink-0 items-center gap-1 border-2 border-[var(--theme-border)] bg-[var(--theme-surface-elevated)] px-2.5 py-1 font-display text-[11px] uppercase tracking-wider text-[var(--theme-surface-text)] brutal-shadow-sm hover:bg-[#FCA311] hover:text-black"
                        >
                          <span>{t.contact.openMailCopy}</span>
                        </a>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={isSubmitting ? undefined : SPRING_BUTTON_HOVER}
                      whileTap={isSubmitting ? undefined : SPRING_BUTTON_TAP}
                      transition={SPRING_BUTTON_TRANSITION}
                      className="brutal-btn inline-flex items-center gap-2 border-2 border-[var(--theme-border)] bg-[#FCA311] px-6 py-3 font-display text-base uppercase tracking-wider text-black brutal-shadow-sm disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>{t.contact.sendingButton}</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>{t.contact.sendButton}</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              )}
            </div>

            {/* Right column: Iconic Kiki taped amber sticky-note card */}
            <div className="lg:col-span-5 lg:pt-2">
              <div className="relative border-[2.5px] border-black bg-[#FCA311] p-7 pt-9 text-black brutal-shadow md:rotate-[1.2deg]">
                <TapeStrip
                  color="#000000"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1"
                />

                <p className="font-display text-4xl uppercase leading-none text-black">
                  {t.contact.chatTop}
                </p>
                <p className="mt-0.5 font-hand text-5xl font-bold leading-none text-black">
                  {t.contact.chatBottom}
                </p>
                <div className="mt-2 h-[3px] w-36 bg-black" />

                <p className="mt-5 text-sm font-medium leading-relaxed text-black/90">
                  {t.contact.chatDesc}
                </p>

                {/* Copyable email button */}
                <div className="mt-6">
                  <motion.button
                    type="button"
                    onClick={handleCopyEmail}
                    whileHover={SPRING_BUTTON_HOVER}
                    whileTap={SPRING_BUTTON_TAP}
                    transition={SPRING_BUTTON_TRANSITION}
                    className="brutal-btn flex w-full items-center justify-between gap-2 border-2 border-black bg-[var(--theme-surface-elevated)] px-4 py-3 text-start font-display text-sm uppercase tracking-wider text-[var(--theme-surface-text)] brutal-shadow-sm"
                  >
                    <span dir="ltr" className="truncate">
                      {PROFILE.email}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[var(--theme-surface-accent)]">
                      {copiedEmail ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>{t.contact.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>{t.contact.copy}</span>
                        </>
                      )}
                    </span>
                  </motion.button>
                </div>

                {/* Direct profile links */}
                <div className="mt-7 grid grid-cols-1 gap-2.5 border-t-2 border-dashed border-black/25 pt-5">
                  <motion.a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={SPRING_BUTTON_HOVER}
                    whileTap={SPRING_BUTTON_TAP}
                    transition={SPRING_BUTTON_TRANSITION}
                    className="brutal-btn flex items-center justify-between border-2 border-black bg-[var(--theme-surface-elevated)] px-3.5 py-2.5 text-sm font-bold text-[var(--theme-surface-text)] brutal-shadow-sm"
                  >
                    <span dir="ltr" className="inline-flex items-center gap-2">
                      <Github className="h-4 w-4" />
                      <span>GitHub · @Ar141204</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.a>

                  <motion.a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={SPRING_BUTTON_HOVER}
                    whileTap={SPRING_BUTTON_TAP}
                    transition={SPRING_BUTTON_TRANSITION}
                    className="brutal-btn flex items-center justify-between border-2 border-black bg-[var(--theme-surface-elevated)] px-3.5 py-2.5 text-sm font-bold text-[var(--theme-surface-text)] brutal-shadow-sm"
                  >
                    <span dir="ltr" className="inline-flex items-center gap-2">
                      <Linkedin className="h-4 w-4" />
                      <span>LinkedIn · rahman141204</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.a>

                  <motion.a
                    href={PROFILE.resumeUrl}
                    download="Abdul_Rahman_M_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={SPRING_BUTTON_HOVER}
                    whileTap={SPRING_BUTTON_TAP}
                    transition={SPRING_BUTTON_TRANSITION}
                    className="brutal-btn flex items-center justify-between border-2 border-black bg-[#14213D] px-3.5 py-2.5 text-sm font-bold text-white brutal-shadow-sm"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileText className="h-4 w-4 text-[#FCA311]" />
                      <span>{t.contact.downloadResume}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#FCA311]" />
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
