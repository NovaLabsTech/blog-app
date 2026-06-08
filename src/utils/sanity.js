/**
 * Sanity CMS integration placeholder.
 *
 * When ready to connect:
 * 1. npm install @sanity/client
 * 2. Set environment variables (see .env.example)
 * 3. Implement fetchPosts() and fetchPostBySlug() below
 * 4. Update utils/posts.js to delegate to these functions
 */

export const sanityConfig = {
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || '',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2024-01-01',
  useCdn: true,
};

export const isSanityConfigured = () =>
  Boolean(sanityConfig.projectId && sanityConfig.dataset);

/**
 * @example GROQ query for all posts:
 * *[_type == "post"] | order(publishedAt desc) {
 *   "id": _id,
 *   slug,
 *   title,
 *   excerpt,
 *   "content": body,
 *   author,
 *   publishedAt,
 *   tags,
 *   coverImage
 * }
 */
export async function fetchPosts() {
  if (!isSanityConfigured()) {
    throw new Error('Sanity is not configured. Set VITE_SANITY_PROJECT_ID in .env');
  }
  // const client = createClient(sanityConfig);
  // return client.fetch(POSTS_QUERY);
  return [];
}

export async function fetchPostBySlug(slug) {
  if (!isSanityConfigured()) {
    throw new Error('Sanity is not configured. Set VITE_SANITY_PROJECT_ID in .env');
  }
  // const client = createClient(sanityConfig);
  // return client.fetch(POST_BY_SLUG_QUERY, { slug });
  return null;
}
