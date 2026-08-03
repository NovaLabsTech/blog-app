import { useEffect, useMemo, useState } from 'react';
import useAuth from '../hooks/useAuth';
import { createPostPayload, getStoredPosts, notifyPostsUpdated, saveStoredPosts } from '../utils/adminData';

const DRAFT_STORAGE_KEY = 'chrisblog_draft';

export default function Dashboard() {
  const { user, addUser, logout } = useAuth();
  const [draftTitle, setDraftTitle] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [savedAt, setSavedAt] = useState('');
  const [focusNote, setFocusNote] = useState('');
  const [focusSavedAt, setFocusSavedAt] = useState('');
  const [posts, setPosts] = useState([]);
  const [formTitle, setFormTitle] = useState('');
  const [formExcerpt, setFormExcerpt] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formTags, setFormTags] = useState('');
  const [formAuthor, setFormAuthor] = useState('Admin');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [editingId, setEditingId] = useState('');
  const [userName, setUserName] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [userRole, setUserRole] = useState('user');
  const [userMessage, setUserMessage] = useState('');
  const [postMessage, setPostMessage] = useState('');
  const [draftMessage, setDraftMessage] = useState('');

  const storedPosts = useMemo(() => posts, [posts]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setDraftTitle(parsed.title || '');
        setDraftBody(parsed.body || '');
        setSavedAt(parsed.savedAt || '');
        setFocusNote(parsed.focusNote || '');
        setFocusSavedAt(parsed.focusSavedAt || '');
      }
    } catch (e) {
      console.error('Failed to load draft', e);
    }

    setPosts(getStoredPosts());
  }, []);

  function handleSave(e) {
    e.preventDefault();
    const payload = {
      title: draftTitle,
      body: draftBody,
      savedAt: new Date().toLocaleString(),
      focusNote,
      focusSavedAt: new Date().toLocaleString()
    };

    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
    setSavedAt(payload.savedAt);
    setFocusSavedAt(payload.focusSavedAt);
    setDraftMessage('Draft saved successfully');
  }

  function handleSubmitPost(e) {
    e.preventDefault();

    const payload = createPostPayload({
      title: formTitle,
      content: formContent,
      excerpt: formExcerpt,
      tags: formTags,
      author: formAuthor,
      slug: editingId ? undefined : undefined,
      id: editingId || undefined,
      publishedAt: new Date().toISOString().slice(0, 10),
      imageUrl: formImageUrl,
    });

    const nextPosts = editingId
      ? storedPosts.map((post) => (post.id === editingId ? { ...post, ...payload, id: editingId } : post))
      : [payload, ...storedPosts];

    saveStoredPosts(nextPosts);
    setPosts(nextPosts);
    notifyPostsUpdated();
    window.dispatchEvent(new Event('storage'));

    setFormTitle('');
    setFormExcerpt('');
    setFormContent('');
    setFormTags('');
    setFormAuthor('Admin');
    setFormImageUrl('');
    setEditingId('');
    setPostMessage(editingId ? 'Post updated successfully' : 'Post published successfully');
  }

  function startEdit(post) {
    setEditingId(post.id);
    setFormTitle(post.title || '');
    setFormExcerpt(post.excerpt || '');
    setFormContent(post.content || '');
    setFormTags((post.tags || []).join(', '));
    setFormAuthor(post.author || 'Admin');
    setFormImageUrl(post.imageUrl || '');
  }

  function deletePost(postId) {
    const target = storedPosts.find((post) => post.id === postId);
    if (!target) return;

    const confirmed = window.confirm(`Delete “${target.title}”?`);
    if (!confirmed) return;

    const nextPosts = storedPosts.filter((post) => post.id !== postId);
    saveStoredPosts(nextPosts);
    setPosts(nextPosts);
    notifyPostsUpdated();
    window.dispatchEvent(new Event('storage'));
    setPostMessage('Post deleted successfully');
  }

  function handleAddUser(e) {
    e.preventDefault();
    const result = addUser({ username: userName, password: userPassword, role: userRole });
    setUserMessage(result.error || 'User added successfully');
    if (result.ok) {
      setUserName('');
      setUserPassword('');
      setUserRole('user');
    }
  }

  return (
    <main className="container dashboard-page">
      <button type="button" className="dashboard-logout" onClick={logout}>
        Log out
      </button>
      <h1>Admin dashboard</h1>
      <p>Welcome back{user?.username ? `, ${user.username}` : ''} — this is your admin area.</p>

      <section className="dashboard-cards">
        <article className="card">
          <h3>Posts</h3>
          <p>Create, edit, and remove blog posts from here.</p>
        </article>
        <article className="card">
          <h3>Users</h3>
          <p>Add another admin or editor account with a username and password.</p>
        </article>
      </section>

      <div className="dashboard-grid">
        <div className="dashboard-grid__column">
          <section className="dashboard-feature">
            <div className="dashboard-feature__header">
              <h2>Draft post</h2>
              <p>Keep a quick note or idea for the next article.</p>
            </div>

            <form className="dashboard-form" onSubmit={handleSave}>
              <input
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder="Post title"
              />
              <textarea
                value={draftBody}
                onChange={(e) => setDraftBody(e.target.value)}
                placeholder="Write your draft here..."
              />
              <input
                value={focusNote}
                onChange={(e) => setFocusNote(e.target.value)}
                placeholder="Focus note for the day"
              />

              <div className="dashboard-actions">
                <button type="submit" className="btn">Save draft</button>
                <span className="dashboard-hint">
                  {savedAt ? `Draft saved ${savedAt}` : 'Not saved yet'}
                </span>
              </div>

              {draftMessage && <p className="dashboard-success">{draftMessage}</p>}
              {focusSavedAt && (
                <p className="dashboard-hint">Focus note saved {focusSavedAt}</p>
              )}
            </form>
          </section>

          <section className="dashboard-feature">
            <div className="dashboard-feature__header">
              <h2>{editingId ? 'Edit post' : 'Create post'}</h2>
              <p>Publish content that will appear on the main blog.</p>
            </div>

            <form className="dashboard-form" onSubmit={handleSubmitPost}>
              <input value={formTitle} onChange={(e) => setFormTitle(e.target.value)} placeholder="Post title" />
              <input value={formExcerpt} onChange={(e) => setFormExcerpt(e.target.value)} placeholder="Short excerpt" />
              <textarea value={formContent} onChange={(e) => setFormContent(e.target.value)} placeholder="Post content" />
              <input value={formTags} onChange={(e) => setFormTags(e.target.value)} placeholder="Tags (comma separated)" />
              <input value={formAuthor} onChange={(e) => setFormAuthor(e.target.value)} placeholder="Author" />
              <input value={formImageUrl} onChange={(e) => setFormImageUrl(e.target.value)} placeholder="Image URL (optional)" />

              <div className="dashboard-actions">
                <button type="submit" className="btn">{editingId ? 'Update post' : 'Publish post'}</button>
                {editingId && (
                  <button type="button" className="btn btn--secondary" onClick={() => {
                    setEditingId('');
                    setFormTitle('');
                    setFormExcerpt('');
                    setFormContent('');
                    setFormTags('');
                    setFormAuthor('Admin');
                    setFormImageUrl('');
                  }}>
                    Cancel
                  </button>
                )}
              </div>
              {postMessage && <p className="dashboard-success">{postMessage}</p>}
            </form>
          </section>
        </div>

        <div className="dashboard-grid__column">
          <section className="dashboard-feature">
            <div className="dashboard-feature__header">
              <h2>Manage posts</h2>
              <p>Update or remove entries from the public blog.</p>
            </div>

            <div className="dashboard-list">
              {storedPosts.map((post) => (
                <article key={post.id} className="dashboard-list-item">
                  <div>
                    <strong>{post.title}</strong>
                    <p>{post.excerpt || 'No excerpt'}</p>
                  </div>
                  <div className="dashboard-actions">
                    <button type="button" className="btn btn--small" onClick={() => startEdit(post)}>Edit</button>
                    <button type="button" className="btn btn--small btn--danger" onClick={() => deletePost(post.id)}>Delete</button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="dashboard-feature">
            <div className="dashboard-feature__header">
              <h2>Create user</h2>
              <p>Register another account for the admin area.</p>
            </div>

            <form className="dashboard-form" onSubmit={handleAddUser}>
              <input value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Username" />
              <input type="password" value={userPassword} onChange={(e) => setUserPassword(e.target.value)} placeholder="Password" />
              <select value={userRole} onChange={(e) => setUserRole(e.target.value)}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>

              <div className="dashboard-actions">
                <button type="submit" className="btn">Add user</button>
                {userMessage && <span className="dashboard-hint">{userMessage}</span>}
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
