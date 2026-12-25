import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, MessageCircle, Navigation, Send, CheckCircle2 } from 'lucide-react';
import PageHero from '../components/PageHero';
import { SCHOOL_INFO } from '../data/schoolData';
import { sendSchoolEmail } from '../lib/email';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');
    try {
      await sendSchoolEmail({
        templateType: 'contact',
        formType: 'Contact Message',
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });
      setStatus('success');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Message could not be sent. Please try again.');
      setStatus('error');
    }
  };

  return (
    <div>
      <Helmet>
        <title>Contact Green Garden Global School, Patna</title>
        <meta name="description" content="Contact Green Garden Global School at Hanuman Chowk, Jakariyapur, Patna for admission and WhatsApp enquiries." />
      </Helmet>
      <PageHero
        icon={Phone}
        eyebrow="Get in Touch"
        title="Contact Green Garden Global School"
        subtitle="Visit our campus at Hanuman Chowk, Jakariyapur, Patna or reach our team directly by phone or WhatsApp."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="max-w-7xl mx-auto px-4 py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Contact Details */}
          <div className="rounded-3xl bg-white border border-[#0FA958]/15 p-8 shadow-sm space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
                Campus Office
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B7A43] mt-1">
                Get in touch
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#3A453E]">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0B7A43] shrink-0 mt-0.5" />
                <span>{SCHOOL_INFO.addressFull}</span>
              </p>
              <div className="space-y-2">
                <a
                  href={SCHOOL_INFO.telPrimary}
                  className="flex items-center gap-3 font-bold text-[#0B7A43] hover:underline"
                >
                  <Phone className="w-5 h-5 text-[#0FA958]" />
                  <span>{SCHOOL_INFO.phonePrimary}</span>
                </a>
              </div>
              <p className="text-xs sm:text-sm text-[#5B6B62]">
                {SCHOOL_INFO.timingsNote}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SCHOOL_INFO.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe57] text-white font-semibold text-sm px-5 py-3 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message us on WhatsApp</span>
              </a>
              <a
                href={SCHOOL_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#0B7A43] text-[#0B7A43] hover:bg-[#0B7A43]/5 font-semibold text-sm px-5 py-3 transition"
              >
                <Navigation className="w-4 h-4" />
                <span>Get directions</span>
              </a>
            </div>
          </div>

          {/* Right: Send Message Form */}
          <div className="rounded-3xl bg-white border border-[#0FA958]/15 p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-[#0B7A43]">
              Send us a message
            </h2>
            <p className="text-sm text-[#3A453E] mt-1">
              Questions about admissions, classes, or transport? Message us directly.
            </p>

            {status === 'success' ? (
              <div className="mt-6 rounded-2xl bg-emerald-50 border border-[#0FA958]/20 p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#0B7A43] mx-auto" />
                <h3 className="font-serif text-xl font-bold text-[#0B7A43]">
                  Message sent successfully!
                </h3>
                <p className="text-sm text-[#3A453E]">
                  Thank you for contacting us. Our school team will get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="rounded-full bg-[#0B7A43] text-white text-sm font-semibold px-5 py-2"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1C231F] mb-1">
                      Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1C231F] mb-1">
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1C231F] mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1C231F] mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Admission / Transport / General"
                      className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C231F] mb-1">
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your question here"
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
                  />
                </div>

                {status === 'error' && (
                  <p role="alert" className="text-sm text-red-700">
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  aria-busy={status === 'sending'}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F5A623] hover:bg-[#C97F0F] text-white font-semibold text-sm py-3 px-6 transition"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Google Maps Embed */}
        <div className="rounded-3xl overflow-hidden shadow-md border border-[#0FA958]/20 h-[380px] bg-stone-200">
          <iframe
            title="Green Garden Global School Location Map"
            src={SCHOOL_INFO.mapsEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}
