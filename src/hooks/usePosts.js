import { useEffect, useState } from 'react';
import { getAllPosts } from '../utils/posts';

export function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refreshPosts = async () => {
    try {
      const data = await getAllPosts();
      setPosts(data);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const loadPosts = async () => {
      if (cancelled) return;
      setLoading(true);
      await refreshPosts();
    };

    loadPosts();

    const handleUpdate = () => {
      if (!cancelled) {
        loadPosts();
      }
    };

    window.addEventListener('chrisblog-posts-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      cancelled = true;
      window.removeEventListener('chrisblog-posts-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return { posts, loading, error, refreshPosts };
}
