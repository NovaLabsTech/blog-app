import { createClient } from '@sanity/client';

export const sanityConfig = {
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'al9s48yf',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2024-01-01',
  useCdn: true,
};

export const isSanityConfigured = () =>
  Boolean(sanityConfig.projectId && sanityConfig.dataset);

const client = isSanityConfigured() ? createClient(sanityConfig) : null;

const postFields = `
  "id": _id,
  "slug": slug.current,
  title,
  excerpt,
  body,
  author,
  publishedAt,
  tags
`;

const POSTS_QUERY = `*[_type == "post"] | order(publishedAt desc) { ${postFields} }`;

const POST_BY_SLUG_QUERY = `*[_type == "post" && slug.current == $slug][0] { ${postFields} }`;

function mapPost(doc) {
  if (!doc) return null;

  return {
    id: doc.id,
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt || '',
    body: doc.body,
    author: doc.author || 'Chris',
    publishedAt: doc.publishedAt,
    tags: doc.tags || [],
  };
}

export async function fetchPosts() {
  if (!client) return [];

  const docs = await client.fetch(POSTS_QUERY);
  return docs.map(mapPost);
}

export async function fetchPostBySlug(slug) {
  if (!client) return null;

  const doc = await client.fetch(POST_BY_SLUG_QUERY, { slug });
  return mapPost(doc);
}
