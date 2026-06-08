import { Link, useParams } from 'react-router-dom';
import { getPostBySlug } from '../utils/posts';
import { formatDate } from '../utils/formatDate';

export default function PostPage() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div className="container page">
        <div className="not-found">
          <h1>Post not found</h1>
          <p>This one doesn&apos;t exist — maybe it&apos;s still a draft.</p>
          <Link to="/blog" className="link-button">
            Back to blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="container page post">
      <Link to="/blog" className="post__back">
        &larr; Back
      </Link>

      <header className="post__header">
        <div className="post__meta">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </div>
        <h1 className="post__title">{post.title}</h1>
        {post.tags?.length > 0 && (
          <ul className="post__tags">
            {post.tags.map((tag) => (
              <li key={tag} className="post__tag">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </header>

      <div
        className="post__content"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}
