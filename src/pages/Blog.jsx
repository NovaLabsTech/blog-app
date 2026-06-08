import Loading from '../components/Loading';
import PostList from '../components/PostList';
import { usePosts } from '../hooks/usePosts';

export default function Blog() {
  const { posts, loading, error } = usePosts();

  return (
    <div className="container page">
      <header className="page-header">
        <h1 className="page-header__title">All posts</h1>
        <p className="page-header__subtitle">
          Writing on code, cooking, life, and everything in between.
        </p>
      </header>

      {loading && <Loading />}
      {error && (
        <p className="empty-state">Could not load posts. Please try again later.</p>
      )}
      {!loading && !error && <PostList posts={posts} />}
    </div>
  );
}
