import { Link, useParams } from 'react-router-dom'
import { usePortfolio } from '@/context/PortfolioContext'

export default function BlogDetailPage() {
  const { slug } = useParams()
  const { data } = usePortfolio()
  const post = data.blogPosts.find((item) => item.slug === slug)

  if (!post) {
    return (
      <main className="section page-pad page-hero page-blog">
        <div className="container">
          <h1>Article not found</h1>
          <Link className="btn btn-primary" to="/blog">
            Back to Blog
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="section page-pad page-hero page-blog">
      <div className="container blog-detail-wrap">
        <Link to="/blog" className="btn btn-secondary">
          Back to Blog
        </Link>
        <p className="eyebrow">{post.tags.join(' • ')}</p>
        <h1>{post.title}</h1>
        <p className="lead">
          {post.date} • {post.readTime}
        </p>

        <img src={post.image} alt={post.title} className="detail-image" />

        <article className="blog-article card">
          <div className="card-body blog-article-body">
            {post.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      </div>
    </main>
  )
}