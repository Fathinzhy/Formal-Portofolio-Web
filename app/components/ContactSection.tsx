"use client";

import { useState, type FormEvent } from "react";
import { PROFILE } from "../data/portfolioData";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-[#F7F4ED] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="border-b border-[#C7D3C0] pb-4">
          <span className="font-mono text-xs font-semibold text-[#8FA28A]">05 / GET IN TOUCH</span>
          <h2 className="font-playfair mt-1 text-3xl font-bold text-[#0B0909]">
            Open for Data Analyst &amp; BI Opportunities
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Direct Contact Links */}
          <div className="space-y-3 md:col-span-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="block rounded-xl border border-[#C7D3C0] bg-white/85 p-4 transition-colors hover:border-[#8FA28A]"
            >
              <div className="text-xs text-[#5C615A]">Email</div>
              <div className="mt-0.5 text-sm font-bold text-[#0B0909]">{PROFILE.email}</div>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="block rounded-xl border border-[#C7D3C0] bg-white/85 p-4 transition-colors hover:border-[#8FA28A]"
            >
              <div className="text-xs text-[#5C615A]">LinkedIn</div>
              <div className="mt-0.5 text-sm font-bold text-[#0B0909]">linkedin.com/in/ghazyfathinfebozsa</div>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="block rounded-xl border border-[#C7D3C0] bg-white/85 p-4 transition-colors hover:border-[#8FA28A]"
            >
              <div className="text-xs text-[#5C615A]">GitHub</div>
              <div className="mt-0.5 text-sm font-bold text-[#0B0909]">github.com/Fathinzhy</div>
            </a>

            <a
              href={PROFILE.cvUrl}
              download="Ghazy_Fathin_Febozsa_CV.pdf"
              className="flex items-center justify-between rounded-xl border border-[#C8A96B] bg-[#0B0909] p-4 text-[#F7F4ED] transition-colors hover:bg-[#1f1c1c]"
            >
              <div>
                <div className="text-xs text-[#C8A96B]">Resume / CV (PDF)</div>
                <div className="mt-0.5 text-sm font-bold">Download Ghazy_Fathin_Febozsa_CV.pdf</div>
              </div>
              <span className="text-sm font-bold">&darr;</span>
            </a>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-[#8FA28A] bg-[#C7D3C0]/30 p-6 md:col-span-7"
          >
            <h3 className="font-playfair text-xl font-bold text-[#0B0909]">
              Send a Direct Message
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Your Name"
                aria-label="Your Name"
                className="w-full rounded-lg border border-[#C7D3C0] bg-[#F7F4ED] px-3.5 py-2.5 text-xs text-[#0B0909] placeholder:text-[#5C615A] focus:border-[#0B0909] focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                aria-label="Your Email"
                className="w-full rounded-lg border border-[#C7D3C0] bg-[#F7F4ED] px-3.5 py-2.5 text-xs text-[#0B0909] placeholder:text-[#5C615A] focus:border-[#0B0909] focus:outline-none"
              />
            </div>

            <textarea
              rows={4}
              required
              placeholder="Message or opportunity details..."
              aria-label="Message"
              className="w-full rounded-lg border border-[#C7D3C0] bg-[#F7F4ED] px-3.5 py-2.5 text-xs text-[#0B0909] placeholder:text-[#5C615A] focus:border-[#0B0909] focus:outline-none"
            />

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="cursor-pointer rounded-lg border border-[#C8A96B]/70 bg-[#0B0909] px-5 py-2.5 text-xs font-semibold text-[#F7F4ED] transition-colors hover:bg-[#1f1c1c]"
              >
                Send Message
              </button>
              {submitted && (
                <span className="text-xs font-medium text-[#0B0909]">
                  Thank you! Your message has been recorded.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
