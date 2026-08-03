const POST_STORAGE_KEY = 'chrisblog_posts';
const USER_STORAGE_KEY = 'chrisblog_users';

function getStorage() {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }

  return null;
}

function readStorage(key, fallbackValue) {
  const storage = getStorage();
  if (!storage) {
    return fallbackValue;
  }

  try {
    const rawValue = storage.getItem(key);
    return rawValue ? JSON.parse(rawValue) : fallbackValue;
  } catch (error) {
    console.error('Unable to read storage', error);
    return fallbackValue;
  }
}

function writeStorage(key, value) {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  storage.setItem(key, JSON.stringify(value));
}

export function getStoredPosts() {
  const posts = readStorage(POST_STORAGE_KEY, []);
  return Array.isArray(posts) ? posts : [];
}

export function saveStoredPosts(posts) {
  writeStorage(POST_STORAGE_KEY, posts);
}

export function getStoredUsers() {
  const users = readStorage(USER_STORAGE_KEY, []);
  if (Array.isArray(users) && users.length > 0) {
    return users;
  }

  const defaultUsers = [{ username: 'admin', password: 'admin123', role: 'admin' }];
  writeStorage(USER_STORAGE_KEY, defaultUsers);
  return defaultUsers;
}

export function saveStoredUsers(users) {
  writeStorage(USER_STORAGE_KEY, users);
}

export function createSlug(title) {
  return (title || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'post';
}

export function createPostPayload({
  title,
  content,
  excerpt,
  tags,
  author,
  slug,
  id,
  publishedAt,
  imageUrl,
}) {
  const cleanTags = (tags || '')
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean);

  return {
    id: id || `post-${Date.now()}`,
    slug: slug || createSlug(title),
    title: title || 'Untitled post',
    excerpt: excerpt || (content ? content.replace(/<[^>]+>/g, '').slice(0, 140) : ''),
    content: content || '<p>Write your post content here.</p>',
    author: author || 'Admin',
    publishedAt: publishedAt || new Date().toISOString().slice(0, 10),
    tags: cleanTags,
    imageUrl: imageUrl || '',
  };
}

export function notifyPostsUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('chrisblog-posts-updated'));
  }
}
