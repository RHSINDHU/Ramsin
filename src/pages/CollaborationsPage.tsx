import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';

const PARTNERSHIP_FORMATS = [
  {
    index: '01',
    title: 'Editorial Lookbooks & Stills',
    description:
      'High-resolution fashion and lifestyle photography tailored to minimal luxury aesthetics, delivered for web, social, and campaign usage.',
  },
  {
    index: '02',
    title: 'Short-Form Styling Video',
    description:
      'Cohesive Instagram Reels and TikTok storytelling highlighting fit, fabrication, movement, and everyday styling versatility.',
  },
  {
    index: '03',
    title: 'Skincare & Ritual Integration',
    description:
      'Thoughtful, routine-led product storytelling centered on texture, formulation, and authentic morning or evening use.',
  },
  {
    index: '04',
    title: 'Curated Affiliate Capsules',
    description:
      'Dedicated Shop My Looks edits and seasonal capsule guides linking audiences directly to featured brand collections.',
  },
];

export function CollaborationsPage() {
  const { settings, submitInquiry } = useCatalog();

  const [brandName, setBrandName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [partnershipType, setPartnershipType] = useState('Editorial Campaign & Social');
  const [budgetRange, setBudgetRange] = useState('');
  const [message, setMessage] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    brandName: string;
    mailtoHref: string;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!brandName.trim() || !contactName.trim() || !email.trim() || !message.trim()) {
      setErrorMessage('Please complete all required fields before submitting.');
      return;
    }

    submitInquiry({
      brandName: brandName.trim(),
      contactName: contactName.trim(),
      email: email.trim(),
      partnershipType,
      budgetRange: budgetRange.trim(),
      message: message.trim(),
    });

    const subject = encodeURIComponent(
      `Brand Partnership Inquiry: ${brandName.trim()} — ${partnershipType}`
    );
    const body = encodeURIComponent(
      `Brand: ${brandName.trim()}\nContact: ${contactName.trim()} (${email.trim()})\nPartnership Format: ${partnershipType}\nTimeline / Budget: ${budgetRange.trim() || 'To be discussed'}\n\nBrief:\n${message.trim()}`
    );
    const mailtoHref = `mailto:${settings.contactEmail}?subject=${subject}&body=${body}`;

    setSubmittedRecord({
      brandName: brandName.trim(),
      mailtoHref,
    });

    setBrandName('');
    setContactName('');
    setEmail('');
    setBudgetRange('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      {/* Header */}
      <div className="max-w-3xl border-b border-[#E5DDD2] pb-8">
        <p className="text-xs tracking-[0.18em] text-[#8D7B6E] uppercase">Brand Partnerships</p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-[#2C221E] text-balance sm:text-5xl">
          Editorial Collaborations With Ramsha Sindhu
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5E4B3E]">
          Ramsha partners selectively with fashion houses, leather ateliers, clean skincare labels,
          and minimalist home brands aligned with timeless design and honest storytelling.
        </p>
      </div>

      {/* Partnership Formats */}
      <section aria-label="Partnership formats" className="mt-12">
        <h2 className="font-serif text-2xl font-normal text-[#2C221E]">
          Collaboration Formats
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {PARTNERSHIP_FORMATS.map((item) => (
            <div key={item.index} className="border border-[#E5DDD2] bg-white p-6">
              <p className="text-xs tracking-wide text-[#8D7B6E]">{item.index}</p>
              <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#2C221E]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5E4B3E]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Inquiry Form + Direct Channels */}
      <section className="mt-14 grid gap-10 border-t border-[#E5DDD2] pt-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs tracking-[0.16em] text-[#8D7B6E] uppercase">Press &amp; Inquiries</p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-[#2C221E]">
            Start a Conversation
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5E4B3E]">
            Share your campaign timeline, creative brief, and deliverables. Direct press requests
            and lookbook proposals may also be sent directly via email.
          </p>

          <div className="mt-8 space-y-4 border-t border-[#E5DDD2] pt-6 text-sm text-[#2C221E]">
            <div>
              <p className="text-xs text-[#8D7B6E]">Direct Email</p>
              <a
                href={`mailto:${settings.contactEmail}`}
                className="mt-1 inline-flex items-center gap-2 font-medium underline decoration-[#C8B9A6] underline-offset-4 hover:decoration-[#2C221E]"
              >
                <Mail className="h-4 w-4 text-[#8D7B6E]" aria-hidden="true" />
                <span>{settings.contactEmail}</span>
              </a>
            </div>
            <div>
              <p className="text-xs text-[#8D7B6E]">Social Channels</p>
              <div className="mt-1.5 flex items-center gap-5">
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-[#C8B9A6] underline-offset-4 hover:decoration-[#2C221E]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={settings.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-[#C8B9A6] underline-offset-4 hover:decoration-[#2C221E]"
                >
                  <span>TikTok</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submittedRecord ? (
            <div className="border border-[#E5DDD2] bg-white p-8">
              <div className="flex items-center gap-2.5 text-[#2C221E]">
                <CheckCircle2 className="h-5 w-5 text-[#5E4B3E]" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-medium">
                  Inquiry Recorded for {submittedRecord.brandName}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#5E4B3E]">
                Your brief has been saved. To send a copy straight to Ramsha&apos;s inbox via your
                email client, click below.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={submittedRecord.mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#2C221E] px-5 py-2.5 text-xs font-medium tracking-wider text-white hover:bg-[#4A3B32]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="inline-flex min-h-[44px] items-center border border-[#E5DDD2] px-4 py-2 text-xs font-medium text-[#2C221E] hover:bg-[#F3EDE4]"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-5 border border-[#E5DDD2] bg-white p-6 sm:p-8"
            >
              {errorMessage && (
                <div role="alert" className="border border-[#5E4B3E] bg-[#F3EDE4] px-4 py-3 text-xs text-[#2C221E]">
                  {errorMessage}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="collab-brand" className="block text-xs font-medium text-[#5E4B3E]">
                    Brand / Agency Name *
                  </label>
                  <input
                    id="collab-brand"
                    type="text"
                    required
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="Your brand name"
                    className="mt-1.5 min-h-[44px] w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#2C221E]"
                  />
                </div>
                <div>
                  <label htmlFor="collab-contact" className="block text-xs font-medium text-[#5E4B3E]">
                    Contact Name *
                  </label>
                  <input
                    id="collab-contact"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 min-h-[44px] w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#2C221E]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="collab-email" className="block text-xs font-medium text-[#5E4B3E]">
                    Work Email *
                  </label>
                  <input
                    id="collab-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1.5 min-h-[44px] w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#2C221E]"
                  />
                </div>
                <div>
                  <label htmlFor="collab-type" className="block text-xs font-medium text-[#5E4B3E]">
                    Partnership Scope
                  </label>
                  <select
                    id="collab-type"
                    value={partnershipType}
                    onChange={(e) => setPartnershipType(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#2C221E]"
                  >
                    <option value="Editorial Campaign & Social">Editorial Campaign &amp; Social</option>
                    <option value="Short-Form Video (Instagram / TikTok)">
                      Short-Form Video (Instagram / TikTok)
                    </option>
                    <option value="Skincare & Beauty Integration">
                      Skincare &amp; Beauty Integration
                    </option>
                    <option value="Curated Affiliate Capsule">Curated Affiliate Capsule</option>
                    <option value="Gifting & Press Preview">Gifting &amp; Press Preview</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="collab-budget" className="block text-xs font-medium text-[#5E4B3E]">
                  Target Timeline &amp; Budget Range (Optional)
                </label>
                <input
                  id="collab-budget"
                  type="text"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  placeholder="e.g. Spring launch · Q1"
                  className="mt-1.5 min-h-[44px] w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#2C221E]"
                />
              </div>

              <div>
                <label htmlFor="collab-message" className="block text-xs font-medium text-[#5E4B3E]">
                  Campaign Brief &amp; Deliverables *
                </label>
                <textarea
                  id="collab-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell Ramsha about your collection, launch goals, and deliverables."
                  className="mt-1.5 w-full border border-[#E5DDD2] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#2C221E]"
                />
              </div>

              <button
                type="submit"
                className="min-h-[46px] w-full bg-[#2C221E] px-6 py-3 text-xs font-medium tracking-wider text-white transition-colors hover:bg-[#4A3B32]"
              >
                Send Partnership Inquiry
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
