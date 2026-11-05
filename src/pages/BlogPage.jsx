import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '@/context/PortfolioContext'

export default function BlogPage() {
  const [search, setSearch] = useState('')
  const { data } = usePortfolio()

  const filteredPosts = useMemo(() => {
    const normalized = search.toLowerCase().trim()
    if (!normalized) return data.blogPosts

    return data.blogPosts.filter((post) => {
      const haystack =
        `${post.title} ${post.excerpt} ${post.tags.join(' ')}`.toLowerCase()
      return haystack.includes(normalized)
    })
  }, [data.blogPosts, search])

  return (
    <main className="section page-pad page-hero page-blog">
      <div className="container">
        <h1>Developer Blog</h1>
        <p className="lead">Insights on engineering, design, and product delivery.</p>

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          type="text"
          placeholder="Search articles"
          className="search-input"
        />

        <div className="card-grid">
          {filteredPosts.map((post) => (
            <article className="card" key={post.id}>
              <img src={post.image} alt={post.title} className="card-image" />
              <div className="card-body">
                <p className="card-tag">{post.tags[0]}</p>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <p className="muted">
                  {post.date} • {post.readTime}
                </p>
                <Link className="text-link" to={`/blog/${post.slug}`}>
                  Read Article
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
