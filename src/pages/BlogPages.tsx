import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { useJsonLd } from '../hooks/useJsonLd';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { FinalCta } from '../components/home/HomeSections';
import { BLOG_AUTHOR, BLOG_POSTS, getPostBySlug, type BlogBlock } from '../data/blog';
import { SITE } from '../data/site';
import { NotFoundPage } from './NotFoundPage';

const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const BlogIndexPage: React.FC = () => {
  usePageMetadata({
    title: 'Blog — AI Agents, Automation & Ecommerce Guides | AIAUTOMY',
    description: 'Practical guides on AI agents, chatbots, automation and ecommerce growth, written from building and running these systems in our own business.',
  });
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'Blog',
    url: `${SITE.url}/blog`,
    name: 'AIAUTOMY Blog',
    publisher: { '@id': `${SITE.url}/#org` },
    blogPost: BLOG_POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.datePublished })),
  });

  return (
    <>
      <PageHero
        video={{ name: 'page-blog', label: 'A woman writing notes on a sofa in a bright living room' }}
        eyebrow="Blog"
        crumbs={[{ label: 'Blog' }]}
        title={<>Notes from <span className="serif-accent text-orange-400">the studio.</span></>}
        intro="Practical guides on AI agents, automation and ecommerce — written from building and running these systems in our own business."
      />
      <section aria-label="Articles" className="py-20 border-t border-white/[0.06]">
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {BLOG_POSTS.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <Link to={`/blog/${p.slug}`} className="group h-full flex flex-col rounded-[24px] surface p-6 md:p-7 hover:border-white/20 transition">
                <p className="eyebrow">{p.topic}</p>
                <h2 className="mt-4 text-xl leading-snug text-[var(--color-ivory)] group-hover:text-white">{p.title}</h2>
                <p className="mt-3 text-[var(--color-ivory-dim)] leading-relaxed flex-1">{p.description}</p>
                <div className="mt-6 flex items-center justify-between text-xs font-mono text-[var(--color-ivory-dim)]">
                  <span><time dateTime={p.datePublished}>{formatDate(p.datePublished)}</time> · {p.readMinutes} min read</span>
                  <ArrowRight className="w-4 h-4 text-orange-300 transition group-hover:translate-x-1" aria-hidden />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <FinalCta />
    </>
  );
};

const Block: React.FC<{ block: BlogBlock }> = ({ block }) => {
  switch (block.type) {
    case 'h2':
      return <h2>{block.text}</h2>;
    case 'list':
      return <ul>{block.items.map((t) => <li key={t}>{t}</li>)}</ul>;
    case 'cta':
      return (
        <div className="my-10 rounded-[24px] surface p-6 md:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[var(--color-ivory)] text-lg">{block.text}</p>
          <Link to={block.href} className="btn-primary whitespace-nowrap">{block.label} <ArrowRight className="w-4 h-4" aria-hidden /></Link>
        </div>
      );
    default:
      return <p>{block.text}</p>;
  }
};

export const BlogPostPage: React.FC = () => {
  const { slug = '' } = useParams();
  const post = getPostBySlug(slug);

  usePageMetadata({
    title: post ? `${post.title} | AIAUTOMY` : 'Page not found | AIAUTOMY',
    description: post?.description ?? 'This page does not exist.',
    noIndex: !post,
  });
  useJsonLd(
    post
      ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          datePublished: post.datePublished,
          dateModified: post.datePublished,
          mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
          author: { '@type': 'Person', name: BLOG_AUTHOR, url: `${SITE.url}/about` },
          publisher: { '@id': `${SITE.url}/#org` },
        }
      : null,
  );

  if (!post) return <NotFoundPage />;
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <>
      <PageHero
        eyebrow={post.topic}
        crumbs={[{ label: 'Blog', href: '/blog' }, { label: post.title }]}
        title={post.title}
        intro={post.description}
      >
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-mono text-[var(--color-ivory-dim)]">
          <span>By <Link to="/about" className="text-[var(--color-ivory)] hover:text-white">{BLOG_AUTHOR}</Link></span>
          <span aria-hidden>·</span>
          <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" aria-hidden /> {post.readMinutes} min read</span>
        </p>
      </PageHero>

      <article className="py-16 border-t border-white/[0.06]">
        <div className="container-x">
          <div className="max-w-3xl space-y-5 text-[17px] text-[var(--color-ivory-dim)] leading-relaxed [&_h2]:font-display [&_h2]:text-2xl md:[&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:text-[var(--color-ivory)] [&_h2]:pt-6 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
            {post.body.map((b, i) => <Block key={i} block={b} />)}
          </div>
        </div>
      </article>

      <section aria-labelledby="more-title" className="py-16 border-t border-white/[0.06]">
        <div className="container-x">
          <h2 id="more-title" className="text-2xl text-[var(--color-ivory)] mb-8">More from the blog</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {others.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="group rounded-[24px] surface p-6 hover:border-white/20 transition">
                <p className="eyebrow">{p.topic}</p>
                <p className="mt-3 text-lg text-[var(--color-ivory)] group-hover:text-white">{p.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
};
