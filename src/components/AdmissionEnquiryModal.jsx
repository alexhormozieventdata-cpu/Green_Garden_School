import React, { useEffect, useState } from 'react';
import { X, Send, Phone, CheckCircle2 } from 'lucide-react';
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

export default function AdmissionEnquiryModal({ isOpen, onClose, defaultClass = '' }) {
  const [formData, setFormData] = useState({
    parentName: '',
    studentName: '',
    phone: '',
    email: '',
    classApplying: defaultClass || '',
    previousSchool: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setErrorMessage('');
      setFormData((prev) => ({
        ...prev,
        classApplying: defaultClass || prev.classApplying,
      }));
    }
  }, [isOpen, defaultClass]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
    <div
      className="animate-fade-in fixed inset-0 z-[80] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admission-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-scale-in relative w-full max-w-lg rounded-2xl bg-[#FFFCF4] shadow-2xl border border-[#0FA958]/20 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0B7A43] text-white px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <h2 id="admission-modal-title" className="font-serif text-xl font-bold">
              Admission enquiry
            </h2>
            <p className="text-xs sm:text-sm text-white/85 mt-0.5">
              Fill this in and we&apos;ll reach out by email.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admission enquiry dialog"
            className="rounded-lg p-1.5 text-white/80 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[82vh] overflow-y-auto">
          {status === 'success' ? (
            <div className="text-center py-6 space-y-4">
              <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 text-[#0B7A43] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#0B7A43]">
                Enquiry sent successfully!
              </h3>
              <p className="text-sm text-[#3A453E] max-w-sm mx-auto">
                Thank you. We&apos;ve received your enquiry for <strong>{formData.studentName}</strong> ({formData.classApplying}) and will contact you soon.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="px-4 py-2 rounded-full border border-[#0B7A43] text-[#0B7A43] text-sm font-semibold hover:bg-[#0B7A43]/5"
                >
                  Send Another Enquiry
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2 rounded-full bg-[#0B7A43] text-white text-sm font-semibold hover:bg-[#0B3B2A]"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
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
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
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
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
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
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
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
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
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
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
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
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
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
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B7A43] focus:outline-none focus:ring-2 focus:ring-[#0B7A43]/20"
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
                className="w-full flex items-center justify-center gap-2 rounded-full bg-[#F5A623] hover:bg-[#C97F0F] text-white font-semibold py-3 px-6 text-sm shadow-md transition"
              >
                <Send className="w-4 h-4" />
                {status === 'sending' ? 'Sending Enquiry...' : 'Send Enquiry'}
              </button>

              <p className="text-center text-xs text-[#5B6B62] flex items-center justify-center gap-1.5 pt-1">
                <Phone className="w-3.5 h-3.5 text-[#0B7A43]" />
                Prefer to talk? Call{' '}
                <a href={SCHOOL_INFO.telPrimary} className="font-semibold text-[#0B7A43] hover:underline">
                  {SCHOOL_INFO.phonePrimary}
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
