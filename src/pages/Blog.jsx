import PostList from '../components/PostList';
import { getAllPosts } from '../utils/posts';

export default function Blog() {
  const posts = getAllPosts();

  return (
    <div className="container page">
      <header className="page-header">
        <h1 className="page-header__title">All posts</h1>
        <p className="page-header__subtitle">
          Writing on code, cooking, life, and everything in between.
        </p>
      </header>
      <PostList posts={posts} />
    </div>
  );
}
