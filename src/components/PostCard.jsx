import { Link } from 'react-router-dom';
import { formatDate } from '../utils/formatDate';

export default function PostCard({ post }) {
  return (
    <article className="post-card">
      <time className="post-card__meta" dateTime={post.publishedAt}>
        {formatDate(post.publishedAt)}
      </time>
      <h2 className="post-card__title">
        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <p className="post-card__excerpt">{post.excerpt}</p>
      <div className="post-card__footer">
        {post.tags?.[0] && (
          <span className="post-card__tag">{post.tags[0]}</span>
        )}
        <Link to={`/blog/${post.slug}`} className="post-card__link">
          Read &rarr;
        </Link>
      </div>
    </article>
  );
}
