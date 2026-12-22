import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, Clock, Calendar, User, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import { BLOG_POSTS } from '../data/blogData';
import { useEnquiry } from '../context/EnquiryContext';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const { openEnquiryModal } = useEnquiry();

  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div>
      <Helmet>
        <title>{post.title} | Green Garden Global School Patna</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={`${post.title} | Green Garden Global School`} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
      </Helmet>
      <PageHero
        icon={BookOpen}
        eyebrow={post.category}
        title={post.title}
        subtitle={post.excerpt}
        breadcrumbs={[
          { label: 'Blog', to: '/blog' },
          { label: post.title },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#5B6B62] pb-6 border-b border-stone-200 mb-8">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#1C231F]">
            <User className="w-4 h-4 text-[#0B7A43]" />
            {post.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#0B7A43]" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#0B7A43]" />
            {post.readTime}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10 items-start">
          {/* Table of Contents */}
          <aside className="lg:sticky lg:top-24 rounded-2xl bg-[#F5F1E8] border border-[#0FA958]/15 p-5">
            <h2 className="font-serif text-base font-bold text-[#0B7A43] mb-3">
              In this article
            </h2>
            <ol className="space-y-2 text-xs sm:text-sm text-[#3A453E]">
              {post.sections.map((sec, idx) => (
                <li key={sec.heading}>
                  <a
                    href={`#section-${idx + 1}`}
                    className="hover:text-[#0B7A43] font-medium transition flex items-start gap-2"
                  >
                    <span className="text-[#C97F0F] font-bold">{idx + 1}.</span>
                    <span>{sec.heading}</span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          {/* Article Body */}
          <article className="space-y-8">
            <div className="rounded-3xl overflow-hidden shadow-md border border-[#0FA958]/15 aspect-[16/9]">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>

            {post.sections.map((sec, idx) => (
              <div
                key={sec.heading}
                id={`section-${idx + 1}`}
                className="scroll-mt-24 space-y-2.5"
              >
                <h2 className="font-serif text-2xl font-bold text-[#0B7A43]">
                  {idx + 1}. {sec.heading}
                </h2>
                <p className="text-base text-[#3A453E] leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}

            {/* Inline Admission CTA Box */}
            <div className="rounded-2xl bg-[#0B7A43] text-white p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl font-bold">
                  Thinking about admission?
                </h3>
                <p className="text-sm text-white/85 mt-1">
                  Speak with our Jakariyapur campus team for Play Group to Class X enquiries.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="rounded-full bg-[#F5A623] hover:bg-[#C97F0F] text-white font-semibold text-sm px-6 py-3 shrink-0 transition"
              >
                Admission Enquiry
              </button>
            </div>
          </article>
        </div>

        {/* Related Articles */}
        <div className="mt-16 pt-10 border-t border-stone-200">
          <h2 className="font-serif text-2xl font-bold text-[#0B7A43] mb-6">
            Related articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="group rounded-2xl bg-white border border-[#0FA958]/15 p-5 shadow-sm hover:shadow-md transition"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#C97F0F]">
                  {item.category}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#0B7A43] mt-1 group-hover:underline">
                  {item.title}
                </h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0B7A43]">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
