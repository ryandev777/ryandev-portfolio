"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

const EMAIL = "joaoryanoliveira2005@gmail.com";

export function Contact() {
  const { translations } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (insecure context, permissions): fall back to the mail client.
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contact" className="contact-section relative overflow-hidden py-24 sm:py-0 lg:py-28">
      <div className="contact-background" aria-hidden="true">
        <span className="contact-background-word">CONTACT</span>
      </div>

      <div className="contact-orb contact-orb--purple" aria-hidden="true" />
      <div className="contact-orb contact-orb--blue" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8">
        <header className="contact-header max-w-4xl">
          <div className="contact-label flex items-center gap-4">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">
              {translations.contact.label}
            </span>
            <span className="contact-header-line h-px w-12" aria-hidden="true" />
          </div>

          <h2 className="contact-title mt-6 text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-[5.5rem]">
            <span className="contact-word">{translations.contact.titleLine1}</span>
            <span className="contact-word">{translations.contact.titleLine2}</span>
            <br className="hidden sm:block" />
            <span className="contact-word">{translations.contact.titleLine3}</span>
            <span className="contact-word contact-gradient-text">{translations.contact.titleGradient}</span>
          </h2>

          <p className="contact-intro mt-7 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
            {translations.contact.intro}
          </p>
        </header>

        <div className="contact-links contact-reveal mt-14 grid gap-4 sm:mt-16 md:grid-cols-3 lg:mt-20">
          <a
            href="https://github.com/ryandev777"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link group"
            aria-label={translations.contact.github.ariaLabel}
          >
            <div className="contact-link-top">
              <span className="contact-link-icon contact-link-icon--dark">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.419 2.865 8.166 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.866-.014-1.7-2.782.604-3.369-1.342-3.369-1.342-.455-1.157-1.11-1.466-1.11-1.466-.908-.62.069-.607.069-.607 1.004.071 1.532 1.031 1.532 1.031.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.339-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844a9.56 9.56 0 0 1 2.504.337c1.909-1.294 2.748-1.025 2.748-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48A10.002 10.002 0 0 0 22 12C22 6.477 17.523 2 12 2Z" />
                </svg>
              </span>
              <span className="contact-link-arrow" aria-hidden="true">↗</span>
            </div>

            <div className="contact-link-content">
              <span className="contact-link-label">{translations.contact.github.label}</span>
              <span className="contact-link-title">GitHub</span>
              <p className="contact-link-description">{translations.contact.github.description}</p>
            </div>
          </a>

          <a
            href="https://www.linkedin.com/in/joãoryan"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link group"
            aria-label={translations.contact.linkedin.ariaLabel}
          >
            <div className="contact-link-top">
              <span className="contact-link-icon contact-link-icon--blue">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.476-.9 1.637-1.85 3.37-1.85 3.605 0 4.267 2.372 4.267 5.461v6.28ZM5.337 7.433a2.062 2.062 0 1 1 0-4.123 2.062 2.062 0 0 1 0 4.123ZM3.555 9h3.564v11.452H3.555V9ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0Z" />
                </svg>
              </span>
              <span className="contact-link-arrow" aria-hidden="true">↗</span>
            </div>

            <div className="contact-link-content">
              <span className="contact-link-label">{translations.contact.linkedin.label}</span>
              <span className="contact-link-title">LinkedIn</span>
              <p className="contact-link-description">{translations.contact.linkedin.description}</p>
            </div>
          </a>

          <div className="contact-link contact-link--email group">
            <div className="contact-link-top">
              <span className="contact-link-icon contact-link-icon--purple">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
            </div>

            <div className="contact-link-content">
              <span className="contact-link-label">{translations.contact.email.label}</span>
              <span className="contact-link-title">Email</span>
              <p className="contact-link-description">{translations.contact.email.description}</p>
              <span className="contact-email-address">{EMAIL}</span>
            </div>

            <div className="contact-email-actions">
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(translations.contact.email.subject)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-email-action contact-email-action--primary"
              >
                {translations.contact.email.openGmail}
                <span aria-hidden="true">↗</span>
              </a>
              <button type="button" onClick={copyEmail} className="contact-email-action">
                {copied ? translations.contact.email.copied : translations.contact.email.copy}
              </button>
              <span className="sr-only" role="status">
                {copied ? translations.contact.email.copied : ""}
              </span>
            </div>
          </div>
        </div>

        <div className="contact-availability contact-reveal mt-10 flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="contact-availability-dot" aria-hidden="true" />
          <span className="contact-availability-text">{translations.contact.availability}</span>
          <span className="contact-availability-divider hidden sm:inline" aria-hidden="true"> · </span>
          <span className="contact-availability-text contact-availability-text--muted">
            {translations.contact.specialization}
          </span>
        </div>

        <div className="contact-bottom contact-reveal">
          <span className="contact-bottom-line" aria-hidden="true" />
          <span className="contact-bottom-text">{translations.contact.bottom}</span>
          <span className="contact-bottom-line" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
