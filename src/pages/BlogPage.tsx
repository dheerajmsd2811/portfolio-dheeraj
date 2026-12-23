import React, { useMemo, useState } from 'react';
import { BLOG_POSTS } from '../data/blog';
import { CtaPillButton } from '../components/BrandMark';
import { useRouter } from '../components/RouterContext';

export const BlogPage: React.FC = () => {
  const { navigate, openContact } = useRouter();
  const [selectedCat, setSelectedCat] = useState<string>('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))],
    []
  );

  const filtered = useMemo(
    () =>
      selectedCat === 'All'
        ? BLOG_POSTS
        : BLOG_POSTS.filter((p) => p.category === selectedCat),
    [selectedCat]
  );

  return (
    <div className="subpage blog-page">
      <section className="subpage-hero">
        <div className="container">
          <div className="about-text">Journal · {BLOG_POSTS.length} Articles</div>
          <h1 className="subpage-h1">
            <span className="hero-kw">Website and SEO advice for Bangalore businesses</span>
            <span className="block">NOTES, GUIDES</span>
            <span className="block subpage-h1--orange">&amp; NERDY THINGS</span>
          </h1>
          <p className="subpage-lead">
            Plain guides on hiring a developer, choosing a platform, site speed and local SEO.
          </p>

          <div className="filter-bar">
            <div className="filter-group" role="group" aria-label="Filter articles by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${selectedCat === cat ? 'is-active' : ''}`}
                  onClick={() => setSelectedCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="blog-grid-section">
        <div className="container">
          <div className="blog-grid">
            {filtered.map((post, idx) => (
              <article
                key={post.slug}
                className={`blog-card ${idx === 0 && selectedCat === 'All' ? 'blog-card--featured' : ''}`}
                onClick={() => navigate(`/blog/${post.slug}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/blog/${post.slug}`);
                  }
                }}
                role="link"
                tabIndex={0}
              >
                <div className="blog-card__img-wrap">
                  <img src={post.coverImage} alt={post.title} loading="lazy" />
                  <span className="blog-card__badge">{post.category}</span>
                </div>
                <div className="blog-card__body">
                  <div className="blog-card__meta">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h2 className="blog-card__title">{post.title}</h2>
                  <p className="blog-card__excerpt">{post.excerpt}</p>
                  <span className="blog-card__read">Read article ↗</span>
                </div>
              </article>
            ))}
          </div>

          <div className="projects-end">
            <div className="projects-end-inner-wrapper">
              <p className="projects-end-para">Need help shipping something like this?</p>
              <CtaPillButton label="Let’s Talk" onClick={() => openContact('Inquiry from Blog')} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
