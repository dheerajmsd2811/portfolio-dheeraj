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

  if (!post) {
    return (
      <div className="subpage case-not-found">
        <div className="container">
          <h1 className="subpage-h1">Article not found</h1>
          <CtaPillButton label="Back to blog" onClick={() => navigate('/blog')} />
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
            <span>{post.date}</span>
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
            <img src={post.coverImage} alt={post.title} />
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

            <p>Need help with your website? See how to hire me as a <a href="/freelance-web-developer-bangalore">freelance web developer in Bangalore</a>.</p>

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
            <CtaPillButton label="All articles" onClick={() => navigate('/blog')} />
          </div>
          <div className="blog-grid blog-grid--3">
            {related.map((item) => (
              <article
                key={item.slug}
                className="blog-card"
                onClick={() => navigate(`/blog/${item.slug}`)}
                role="link"
                tabIndex={0}
              >
                <div className="blog-card__img-wrap">
                  <img src={item.coverImage} alt={item.title} loading="lazy" />
                  <span className="blog-card__badge">{item.category}</span>
                </div>
                <div className="blog-card__body">
                  <div className="blog-card__meta">
                    <span>{item.readingTime}</span>
                  </div>
                  <h3 className="blog-card__title">{item.title}</h3>
                  <span className="blog-card__read">Read article ↗</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
};
