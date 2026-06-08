import { Link, useParams } from 'react-router-dom';
import Loading from '../components/Loading';
import PostContent from '../components/PostContent';
import { usePost } from '../hooks/usePost';
import { formatDate } from '../utils/formatDate';

export default function PostPage() {
  const { slug } = useParams();
  const { post, loading, error } = usePost(slug);

  if (loading) {
    return (
      <div className="container page">
        <Loading />
      </div>
    );
  }

  if (error || !post) {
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
          {post.author && <span> · {post.author}</span>}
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

      <PostContent body={post.body} content={post.content} />
    </article>
  );
}
