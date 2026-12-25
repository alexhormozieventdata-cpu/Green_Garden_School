import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { GraduationCap, Phone, MessageCircle, Send, HelpCircle, CheckCircle2, FileText } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { SCHOOL_INFO } from '../data/schoolData';
import { sendSchoolEmail } from '../lib/email';

const CLASS_OPTIONS = [
  'Play Group',
  'Nursery',
  'LKG',
  'UKG',
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
  'Class IX',
  'Class X',
];

const STEPS = [
  {
    step: '01',
    title: 'Submit Your Enquiry',
    desc: 'Fill in the admission enquiry form below or call our office to share your child’s class and age.',
  },
  {
    step: '02',
    title: 'Campus Visit & Interaction',
    desc: 'Visit Hanuman Chowk, Jakariyapur on any working day to see our classrooms and meet our teachers.',
  },
  {
    step: '03',
    title: 'Complete Admission Formalities',
    desc: 'Our admission desk guides you through document verification and class placement smoothly.',
  },
];

const DOCS_CHECKLIST = [
  'Birth Certificate (for Play Group to Class I)',
  'Passport-size photographs of the student & parents',
  'Transfer Certificate / Report Card from previous school (Class II onwards)',
  'Aadhaar Card copy (if available for school records)',
];

export default function AdmissionsPage() {
  const [formData, setFormData] = useState({
    parentName: '',
    studentName: '',
    phone: '',
    email: '',
    classApplying: '',
    previousSchool: '',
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
        templateType: 'admission',
        formType: 'Admission Enquiry',
        name: formData.parentName,
        phone: formData.phone,
        email: formData.email,
        message: formData.message,
        studentName: formData.studentName,
        classApplying: formData.classApplying,
        previousSchool: formData.previousSchool,
      });
      setStatus('success');
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Enquiry could not be sent. Please try again.');
      setStatus('error');
    }
  };

  return (
    <div>
      <Helmet>
        <title>School Admission in Jakariyapur, Patna | Green Garden Global School</title>
        <meta name="description" content="Admission open for Play Group, Nursery, LKG, UKG, Primary, Middle and Secondary classes in Patna." />
      </Helmet>
      <PageHero
        icon={GraduationCap}
        eyebrow="Admissions Open"
        title="School Admission in Jakariyapur, Patna"
        subtitle="Simple, parent-friendly admission guidance from Play Group to Class X."
        breadcrumbs={[{ label: 'Admissions' }]}
        theme="amber"
      />

      <section className="max-w-7xl mx-auto px-4 py-14 space-y-14">
        {/* 3-Step How to enquire */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
            How to enquire
          </p>
          <h2 className="font-serif text-3xl font-bold text-[#0B7A43] mt-2">
            Three easy steps to get started
          </h2>
          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 70}>
                <div className="h-full rounded-2xl bg-white border border-[#0FA958]/15 hover:border-[#F5A623] p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <span className="inline-block rounded-xl bg-[#FFD84D] text-[#3A2A0A] text-xs font-extrabold px-3 py-1">
                    Step {item.step}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#0B7A43] mt-3">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#3A453E] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/school-admission-faq-patna"
              className="inline-flex items-center gap-2 rounded-full border border-[#0B7A43] text-[#0B7A43] font-semibold text-sm px-5 py-2.5 hover:bg-[#0B7A43]/5 transition"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Read Admission FAQs</span>
            </Link>
            <a
              href={SCHOOL_INFO.telPrimary}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B7A43] text-white font-semibold text-sm px-5 py-2.5 hover:bg-[#0B3B2A] transition"
            >
              <Phone className="w-4 h-4" />
              <span>Call {SCHOOL_INFO.phonePrimary}</span>
            </a>
            <a
              href={SCHOOL_INFO.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white font-semibold text-sm px-5 py-2.5 hover:bg-[#1ebe57] transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Split Form + Helpful Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.45fr] gap-8 items-start">
          <Reveal direction="left">
            <div className="rounded-3xl bg-[#F5F1E8] border border-[#0FA958]/20 p-7 space-y-5">
              <div className="w-11 h-11 rounded-xl bg-white text-[#0B7A43] flex items-center justify-center shadow-sm">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#0B7A43]">
                Helpful documents to keep ready
              </h3>
              <ul className="space-y-3">
                {DOCS_CHECKLIST.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 text-sm text-[#1C231F]">
                    <CheckCircle2 className="w-4 h-4 text-[#0B7A43] shrink-0 mt-1" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#5B6B62] pt-2 border-t border-stone-200">
                Missing a document right now? You can still submit your enquiry and bring documents later during campus confirmation.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right" delay={100}>
            <div className="rounded-3xl bg-white border border-[#0FA958]/20 shadow-md p-6 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C97F0F]">
                Online Form
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B7A43] mt-1">
                Admission enquiry form
              </h2>
              <p className="mt-1.5 text-sm text-[#3A453E]">
                Fill this in and we&apos;ll reach out by email.
              </p>

              {status === 'success' ? (
                <div className="mt-6 rounded-2xl bg-emerald-50 border border-[#0FA958]/20 p-6 text-center space-y-3 animate-scale-in">
                  <CheckCircle2 className="w-10 h-10 text-[#0B7A43] mx-auto" />
                  <h3 className="font-serif text-xl font-bold text-[#0B7A43]">
                    Enquiry sent successfully!
                  </h3>
                  <p className="text-sm text-[#3A453E]">
                    Thank you for reaching out regarding <strong>{formData.studentName}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="rounded-full bg-[#0B7A43] text-white text-sm font-semibold px-5 py-2"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1C231F] mb-1">
                        Parent/Guardian Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        name="parentName"
                        required
                        value={formData.parentName}
                        onChange={handleChange}
                        placeholder="e.g. Ramesh Kumar"
                        className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1C231F] mb-1">
                        Student Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        name="studentName"
                        required
                        value={formData.studentName}
                        onChange={handleChange}
                        placeholder="Student's full name"
                        className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1C231F] mb-1">
                        Contact Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1C231F] mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1C231F] mb-1">
                        Class Applying For <span className="text-red-600">*</span>
                      </label>
                      <select
                        name="classApplying"
                        required
                        value={formData.classApplying}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm bg-white focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
                      >
                        <option value="">Select a class</option>
                        {CLASS_OPTIONS.map((cls) => (
                          <option key={cls} value={cls}>
                            {cls}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#1C231F] mb-1">
                        Previous School (optional)
                      </label>
                      <input
                        type="text"
                        name="previousSchool"
                        value={formData.previousSchool}
                        onChange={handleChange}
                        placeholder="If applicable"
                        className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1C231F] mb-1">
                      Message
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Anything else you'd like us to know"
                      className="w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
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
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F5A623] hover:bg-[#C97F0F] hover:-translate-y-0.5 text-white font-semibold text-sm py-3.5 px-6 shadow-sm hover:shadow-md transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>{status === 'sending' ? 'Sending Enquiry...' : 'Send Enquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
