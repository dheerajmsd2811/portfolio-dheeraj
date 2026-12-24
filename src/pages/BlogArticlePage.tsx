import React from 'react';
import { BLOG_POSTS } from '../data/blog';
import { CtaPillButton } from '../components/BrandMark';
import { useRouter } from '../components/RouterContext';

interface BlogArticlePageProps {
  slug: string;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({ slug }) => {
  const { navigate, openContact } = useRouter();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  const handleLink = (to: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      navigate(to);
    }
  };

  if (!post) {
    return (
      <div className="subpage case-not-found">
        <div className="container">
          <h1 className="subpage-h1">Article not found</h1>
          <CtaPillButton href="/blog" label="Back to blog" onClick={() => navigate('/blog')} />
        </div>
      </div>
    );
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="subpage blog-article-page">
      <section className="subpage-hero blog-article-hero">
        <div className="container blog-article-hero__inner">
          <div className="blog-article-meta">
            <span className="blog-pill-tag">{post.category}</span>
            <time dateTime={post.date}>{post.date}</time>
            <span>{post.readingTime}</span>
            <span className="blog-pill-tag blog-pill-tag--muted">{post.editorialBadge}</span>
          </div>
          <h1 className="blog-article-h1">{post.title}</h1>
          <p className="subpage-lead">{post.subtitle}</p>
        </div>
      </section>

      <section className="blog-article-body">
        <div className="container blog-article-container">
          <div className="blog-article-cover">
            <img
              src={post.coverImage}
              alt={post.title}
              width={1200}
              height={630}
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div className="blog-prose">
            <p className="blog-prose__lead">{post.excerpt}</p>

            {post.sections.map((section) => (
              <section key={section.id} id={section.id} className="blog-section">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {section.code && (
                  <div className="blog-code-block">
                    <div className="blog-code-block__head">
                      <span>{section.code.filename}</span>
                      <span>{section.code.language}</span>
                    </div>
                    <pre>
                      <code>{section.code.snippet}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}

            <p>
              Need help with your website? Work directly with a{' '}
              <a href="/freelance-web-developer-bangalore" onClick={handleLink('/freelance-web-developer-bangalore')}>
                freelance web developer in Bangalore
              </a>{' '}
              (or remotely across{' '}
              <a href="/freelance-web-developer-india" onClick={handleLink('/freelance-web-developer-india')}>
                India
              </a>
              ). Explore{' '}
              <a href="/services/web-development" onClick={handleLink('/services/web-development')}>
                custom web development
              </a>
              ,{' '}
              <a href="/services/shopify-development" onClick={handleLink('/services/shopify-development')}>
                Shopify stores
              </a>
              , and{' '}
              <a href="/services/cms-development" onClick={handleLink('/services/cms-development')}>
                WordPress CMS builds
              </a>
              .
            </p>

            <div className="blog-tags-row">
              {post.tags.map((t) => (
                <span key={t}>#{t}</span>
              ))}
            </div>
          </div>

          <div className="blog-cta-box">
            <div>
              <div className="about-text">Have a similar build in mind?</div>
              <h3>Let’s make your website look suspiciously good.</h3>
            </div>
            <CtaPillButton label="Let’s Talk" onClick={() => openContact(`Re: ${post.title}`)} />
          </div>
        </div>
      </section>

      <section className="blog-related-section">
        <div className="container">
          <div className="section-heading--row">
            <div>
              <div className="about-text">Keep Reading</div>
              <h2 className="section-heading">MORE ARTICLES</h2>
            </div>
            <CtaPillButton href="/blog" label="All articles" onClick={() => navigate('/blog')} />
          </div>
          <div className="blog-grid blog-grid--3">
            {related.map((item) => {
              const href = `/blog/${item.slug}`;
              return (
                <article key={item.slug} className="blog-card-wrap">
                  <a href={href} className="blog-card" onClick={handleLink(href)}>
                    <div className="blog-card__img-wrap">
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        width={1200}
                        height={630}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="blog-card__badge">{item.category}</span>
                    </div>
                    <div className="blog-card__body">
                      <div className="blog-card__meta">
                        <span>{item.readingTime}</span>
                      </div>
                      <h3 className="blog-card__title">{item.title}</h3>
                      <span className="blog-card__read">Read article ↗</span>
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </article>
  );
};
