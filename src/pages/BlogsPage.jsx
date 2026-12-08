import { useState } from 'react';
import JoinCtaSection from '../components/JoinCtaSection';
import PageHeader from '../components/PageHeader';
import { BLOG_POSTS } from '../data/blogsData';
import './BlogsPage.css';

export default function BlogsPage() {
  const [expandedId, setExpandedId] = useState(BLOG_POSTS[0].id);

  const togglePost = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <PageHeader
        eyebrow="Stories & Reflections"
        title="Notes From the Lanes of Vrindavan"
        description="Real reflections from our volunteers, morning kitchens, festival courtyards, and quiet visits with elders across Braj."
      />

      <section className="section-band section-band--warm" aria-labelledby="blogs-list-heading">
        <div className="site-container">
          <h2 id="blogs-list-heading" className="sr-only">
            Trust Articles and Stories
          </h2>

          <div className="blogs-grid">
            {BLOG_POSTS.map((post) => {
              const isExpanded = expandedId === post.id;
              return (
                <article key={post.id} className="blog-card">
                  <div className="blog-card-media">
                    <img
                      src={post.image}
                      alt={post.alt}
                      width="800"
                      height="480"
                      loading="lazy"
                      className="blog-card-img"
                    />
                  </div>
                  <div className="blog-card-body">
                    <div className="blog-card-meta">
                      <span className="blog-card-category">{post.category}</span>
                      <span className="blog-card-date">
                        {post.date} · {post.readTime}
                      </span>
                    </div>
                    <h3 className="blog-card-title">{post.title}</h3>
                    <div className="blog-card-rule" aria-hidden="true" />
                    <p className="blog-card-excerpt">{post.excerpt}</p>

                    {isExpanded && (
                      <div className="blog-card-full">
                        {post.content.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}
                      </div>
                    )}

                    <div className="blog-card-actions">
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        aria-expanded={isExpanded}
                        onClick={() => togglePost(post.id)}
                      >
                        {isExpanded ? 'Close Reflection' : 'Read Full Story'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <JoinCtaSection />
    </>
  );
}
