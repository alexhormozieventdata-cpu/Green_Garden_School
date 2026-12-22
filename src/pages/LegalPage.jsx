import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Shield } from 'lucide-react';
import PageHero from '../components/PageHero';
import { SCHOOL_INFO } from '../data/schoolData';

export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';

  return (
    <div>
      <Helmet>
        <title>{isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'} | Green Garden Global School Patna</title>
        <meta name="description" content={isPrivacy ? 'Privacy policy for admission enquiries and website use at Green Garden Global School, Patna.' : 'Website terms and conditions for Green Garden Global School, Patna.'} />
      </Helmet>
      <PageHero
        icon={Shield}
        eyebrow="School Information"
        title={isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        subtitle={
          isPrivacy
            ? 'How Green Garden Global School handles enquiry information shared by parents and guardians.'
            : 'Guidelines for using the Green Garden Global School website.'
        }
        breadcrumbs={[
          { label: isPrivacy ? 'Privacy Policy' : 'Terms & Conditions' },
        ]}
      />

      <section className="max-w-4xl mx-auto px-4 py-14 space-y-8">
        {isPrivacy ? (
          <>
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-bold text-[#0B7A43]">
                Information you give us
              </h2>
              <p className="text-base text-[#3A453E] leading-relaxed">
                When you submit an admission enquiry or contact form on this website, the parent name, student name, phone number, email address, and message you enter are formatted into a WhatsApp message so our school team can respond directly to your request.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-bold text-[#0B7A43]">
                Third-party services
              </h2>
              <p className="text-base text-[#3A453E] leading-relaxed">
                Our website links to WhatsApp for direct messaging and embeds Google Maps to help families locate our campus at Hanuman Chowk, Jakariyapur, Patna. Any interaction on those services is governed by their respective privacy policies.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-bold text-[#0B7A43]">
                Contact
              </h2>
              <p className="text-base text-[#3A453E] leading-relaxed">
                For questions regarding school information or enquiries, contact us at{' '}
                <a href={SCHOOL_INFO.telPrimary} className="font-semibold text-[#0B7A43] underline">
                  {SCHOOL_INFO.phonePrimary}
                </a>{' '}
                or{' '}
                <a href={SCHOOL_INFO.telSecondary} className="font-semibold text-[#0B7A43] underline">
                  {SCHOOL_INFO.phoneSecondary}
                </a>
                .
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-bold text-[#0B7A43]">
                Use of this website
              </h2>
              <p className="text-base text-[#3A453E] leading-relaxed">
                This website provides general information about Green Garden Global School, Kids Garden School, and Garden Dance Academy in Jakariyapur, Patna. Admission decisions, schedules, and seat availability are confirmed directly by the school administration.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-bold text-[#0B7A43]">
                Content
              </h2>
              <p className="text-base text-[#3A453E] leading-relaxed">
                All school descriptions, programs, and contact details are provided for prospective parents and guardians and may be updated by the school from time to time.
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
