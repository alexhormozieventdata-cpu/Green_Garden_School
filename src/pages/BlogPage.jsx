import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import BottomCtaCard from '../components/BottomCtaCard';
import Reveal from '../components/Reveal';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogData';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  const getCount = (cat) =>
    cat === 'All'
      ? BLOG_POSTS.length
      : BLOG_POSTS.filter((p) => p.category === cat).length;

  const featuredPost = selectedCategory === 'All' ? filteredPosts[0] : null;
  const gridPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div>
      <Helmet>
        <title>School Blog for Patna Parents | Green Garden Global School</title>
        <meta name="description" content="Education guides, admission information and parenting articles from Green Garden Global School, Patna." />
      </Helmet>
      <PageHero
        icon={BookOpen}
        eyebrow="Parent Resources"
        title="School Blog & Guides"
        subtitle="Helpful articles on CBSE academics, early childhood learning, and parenting tips."
        breadcrumbs={[{ label: 'Blog' }]}
        theme="forest"
      />

      <section className="max-w-7xl mx-auto px-4 py-14 space-y-10">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          {BLOG_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-[#0B7A43] text-white shadow-md'
                    : 'bg-white border border-[#0FA958]/20 text-[#3A453E] hover:border-[#0B7A43] hover:text-[#0B7A43]'
                }`}
              >
                {cat} <span className="opacity-75">({getCount(cat)})</span>
              </button>
            );
          })}
        </div>

        {/* Featured Spotlight Post when showing All */}
        {featuredPost && (
          <Reveal>
            <article className="group rounded-3xl bg-white border border-[#0FA958]/20 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-[16/10] lg:aspect-auto overflow-hidden bg-emerald-50">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-7 sm:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 text-xs">
                  <span className="rounded-full bg-[#FFD84D] text-[#3A2A0A] font-bold px-3 py-0.5">
                    Featured Guide
                  </span>
                  <span className="font-bold text-[#C97F0F] uppercase tracking-wider">
                    {featuredPost.category}
                  </span>
                  <span className="text-[#5B6B62]">{featuredPost.readTime}</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B7A43] mt-3 leading-snug">
                  <Link to={`/blog/${featuredPost.slug}`} className="hover:underline">
                    {featuredPost.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#3A453E] leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="mt-6">
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-[#0B7A43] hover:bg-[#0B3B2A] text-white font-semibold text-sm px-6 py-2.5 transition-all"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridPosts.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 60}>
              <article className="group h-full rounded-2xl bg-white border border-[#0FA958]/15 hover:border-[#0B7A43]/35 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
                <div className="aspect-[16/10] overflow-hidden bg-emerald-50">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-[#5B6B62]">
                    <span className="font-bold text-[#C97F0F] uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="font-serif text-xl font-bold text-[#0B7A43] mt-2 leading-snug">
                    <Link to={`/blog/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm text-[#3A453E] flex-1 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <span className="text-xs text-[#5B6B62]">{post.date}</span>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-[#0B7A43] group-hover:text-[#C97F0F] transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <BottomCtaCard />
    </div>
  );
}
