import { useState } from "react";
import { useQuery } from "convex/react";
import { Link as RouterLink, useParams } from "react-router-dom";
import {
  PiArrowLeft,
  PiArrowRight,
  PiArrowUpRight,
  PiCheck,
  PiEnvelopeSimple,
  PiLink,
  PiLinkedinLogo,
  PiWhatsappLogo,
  PiXLogo,
} from "react-icons/pi";
import { api } from "../../convex/_generated/api";
import { BRAND_SHORT, blogPostUrl } from "./siteConfig";
import { BlogListSeo, BlogPostSeo } from "./BlogSeo";
import { formatDate, formatShortDate, readingTime } from "./blogFormat";
import ArticleBlocks from "./ArticleBlocks";
import NotFound from "../pages/NotFound";

function SkeletonRows({ count = 3 }) {
  return (
    <ul className="post-list" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <li key={i} className="post-row post-row--skeleton">
          <span className="skeleton skeleton--date" />
          <span className="post-row__main">
            <span className="skeleton skeleton--title" />
            <span className="skeleton skeleton--line" />
            <span className="skeleton skeleton--line skeleton--short" />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function BlogListPage() {
  const posts = useQuery(api.posts.listPublished);

  return (
    <>
      <BlogListSeo />
      <header className="blog-hero">
        <div className="wrap blog-hero__inner">
          <p className="section-tag">
            <span className="section-tag__label">Insights &amp; Updates</span>
          </p>
          <h1 className="display blog-hero__title">Firm Blog</h1>
          <div className="blog-hero__meta">
            <p className="blog-hero__lead">Updates and insights from {BRAND_SHORT}.</p>
            {posts ? (
              <p className="blog-hero__count micro">
                {posts.length} {posts.length === 1 ? "article" : "articles"}
              </p>
            ) : null}
          </div>
        </div>
      </header>

      <section className="panel panel--white blog-list" aria-label="Articles" aria-busy={posts === undefined}>
        <div className="wrap">
          {posts === undefined ? (
            <>
              <p className="sr-only" role="status">
                Loading articles…
              </p>
              <SkeletonRows />
            </>
          ) : null}

          {posts && posts.length === 0 ? (
            <div className="empty-state">
              <p className="display empty-state__title">No published articles yet.</p>
              <p>New legal insights from the firm will appear here.</p>
              <RouterLink to="/#contact" className="btn btn--ghost">
                Contact the firm
                <PiArrowRight className="btn__icon" aria-hidden="true" />
              </RouterLink>
            </div>
          ) : null}

          {posts && posts.length > 0 ? (
            <ol className="post-list">
              {posts.map((p, i) => {
                const date = p.updatedAt || p.createdAt;
                const short = formatShortDate(date);
                const mins = readingTime(p.excerpt, p.body);
                return (
                  <li key={p.id} className={`post-row${i === 0 ? " post-row--latest" : ""}`}>
                    <RouterLink to={`/blog/${encodeURIComponent(p.slug)}`} className="post-row__link">
                      <span className="post-row__date">
                        <span className="post-row__day display">{short.day}</span>
                        <time dateTime={new Date(date).toISOString()}>{short.rest}</time>
                      </span>
                      <span className="post-row__main">
                        {i === 0 ? <span className="post-row__badge micro">Latest</span> : null}
                        <span className="post-row__title display">{p.title || "Untitled"}</span>
                        {p.excerpt ? <span className="post-row__excerpt">{p.excerpt}</span> : null}
                        <span className="post-row__meta micro">{mins} min read</span>
                      </span>
                      <span className="post-row__arrow" aria-hidden="true">
                        <PiArrowUpRight />
                      </span>
                    </RouterLink>
                  </li>
                );
              })}
            </ol>
          ) : null}
        </div>
      </section>
    </>
  );
}

function ShareBar({ post }) {
  const [copied, setCopied] = useState(false);
  const url = blogPostUrl(post.slug);
  const text = post.title || BRAND_SHORT;
  const enc = encodeURIComponent;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  const links = [
    { label: "LinkedIn", Icon: PiLinkedinLogo, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { label: "X", Icon: PiXLogo, href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(text)}` },
    { label: "WhatsApp", Icon: PiWhatsappLogo, href: `https://wa.me/?text=${enc(`${text} — ${url}`)}` },
    { label: "Email", Icon: PiEnvelopeSimple, href: `mailto:?subject=${enc(text)}&body=${enc(url)}` },
  ];

  return (
    <div className="share" aria-label="Share this article" role="group">
      <span className="micro share__label">Share</span>
      <ul className="share__list">
        {links.map(({ label, Icon, href }) => (
          <li key={label}>
            <a
              className="icon-btn"
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
            >
              <Icon aria-hidden="true" />
              <span className="sr-only">Share on {label}</span>
            </a>
          </li>
        ))}
        <li>
          <button type="button" className="icon-btn" onClick={copy}>
            {copied ? <PiCheck aria-hidden="true" /> : <PiLink aria-hidden="true" />}
            <span className="sr-only">Copy link</span>
          </button>
        </li>
      </ul>
      <span className="share__status micro" role="status" aria-live="polite">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}

function RelatedPosts({ currentId }) {
  const posts = useQuery(api.posts.listPublished);
  const related = (posts || []).filter((p) => p.id !== currentId).slice(0, 3);
  if (related.length === 0) return null;
  return (
    <section className="related" aria-labelledby="related-title">
      <h2 className="rule-heading" id="related-title">
        <span>More from the blog</span>
      </h2>
      <ul className="related__grid">
        {related.map((p) => (
          <li key={p.id}>
            <RouterLink to={`/blog/${encodeURIComponent(p.slug)}`} className="related__card">
              <span className="micro">
                {formatDate(p.updatedAt || p.createdAt)} · {readingTime(p.excerpt, p.body)} min read
              </span>
              <span className="related__title display">{p.title || "Untitled"}</span>
              <span className="related__more">
                Read article <PiArrowRight aria-hidden="true" />
              </span>
            </RouterLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function BlogPostPage() {
  const { slug } = useParams();
  const decoded = slug ? decodeURIComponent(slug) : "";
  const post = useQuery(api.posts.getBySlug, decoded ? { slug: decoded } : "skip");

  if (post === null) {
    return (
      <NotFound
        title="Article not found"
        message="This article may have been unpublished or its address may have changed."
        backTo="/blog"
        backLabel="All articles"
      />
    );
  }

  if (post === undefined) {
    return (
      <div className="article-loading wrap" aria-busy="true">
        <p className="sr-only" role="status">
          Loading article…
        </p>
        <span className="skeleton skeleton--date" />
        <span className="skeleton skeleton--h1" />
        <span className="skeleton skeleton--h1 skeleton--short" />
        <span className="skeleton skeleton--line" />
        <span className="skeleton skeleton--line" />
      </div>
    );
  }

  const date = post.updatedAt || post.createdAt;

  return (
    <>
      <BlogPostSeo post={post} />
      <article className="article">
        <header className="article__head">
          <div className="wrap article__head-inner">
            <RouterLink to="/blog" className="link-arrow link-arrow--sm link-arrow--back">
              <PiArrowLeft aria-hidden="true" />
              All articles
            </RouterLink>
            <p className="article__meta micro">
              <time dateTime={new Date(date).toISOString()}>{formatDate(date)}</time>
              <span aria-hidden="true">·</span>
              <span>{BRAND_SHORT}</span>
              <span aria-hidden="true">·</span>
              <span>{readingTime(post.excerpt, post.body)} min read</span>
            </p>
            <h1 className="display article__title">{post.title}</h1>
            {post.excerpt ? <p className="article__lead">{post.excerpt}</p> : null}
          </div>
        </header>

        <div className="panel panel--white article__panel">
          <div className="wrap article__layout">
            <aside className="article__aside">
              <ShareBar post={post} />
            </aside>
            <div className="article__body prose">
              <ArticleBlocks body={post.body} />
              <p className="article__disclaimer">
                This article is provided for general information only and does not constitute legal advice. For advice
                on your specific circumstances, please contact the firm.
              </p>
              <div className="article__cta">
                <p className="display article__cta-title">Have a question about this topic?</p>
                <RouterLink to="/#contact" className="btn btn--lime">
                  <PiArrowRight className="btn__icon" aria-hidden="true" />
                  Book a Consultation
                </RouterLink>
              </div>
            </div>
          </div>
          <div className="wrap">
            <RelatedPosts currentId={post.id} />
          </div>
        </div>
      </article>
    </>
  );
}
