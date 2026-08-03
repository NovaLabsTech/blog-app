import { fetchPosts, fetchPostBySlug, isSanityConfigured } from './sanity';
import { getStoredPosts } from './adminData';

const fallbackPosts = [
  {
    id: '1',
    slug: 'why-i-started-writing',
    title: 'Why I Started Writing',
    excerpt:
      "Putting thoughts into words changed how I think. Here's why I finally started a blog.",
    content: `
      <p>I've been meaning to write for years. Not for an audience, really — just to think more clearly.</p>
      <p>There's something about turning a vague idea into a sentence that forces you to actually understand it. Writing is thinking, just slower and more honest.</p>
      <h2>What this blog is</h2>
      <p>A place for notes on things I'm learning — code, design, habits, random curiosities. No niche, no hustle. Just writing.</p>
    `,
    author: 'Chris',
    publishedAt: '2025-06-01',
    tags: ['personal', 'writing'],
  },
  {
    id: '2',
    slug: 'building-this-blog-with-react',
    title: 'Building This Blog with React',
    excerpt:
      'A quick look at the stack behind chrisblog — React, Vite, and a structure ready for Sanity CMS.',
    content: `
      <p>I wanted something fast, simple, and easy to extend. React and Vite felt like the right foundation — instant dev server, clean builds, and a component model I already know well.</p>
      <p>The folder structure keeps things organized: components for UI, pages for routes, utils for data. When I'm ready to hook up Sanity CMS, I only need to swap the data layer.</p>
      <h2>Keeping it minimal</h2>
      <p>No heavy UI framework for now. Just clean CSS, good typography, and room to breathe. Sometimes the best design decision is what you leave out.</p>
    `,
    author: 'Chris',
    publishedAt: '2025-05-28',
    tags: ['react', 'dev'],
  },
  {
    id: '3',
    slug: 'on-slow-mornings',
    title: 'On Slow Mornings',
    excerpt: 'Coffee, quiet, and the case for not rushing into the day.',
    content: `
      <p>The first hour of the day sets the tone for everything after. I've learned that rushing it — checking email, scrolling, jumping straight into tasks — leaves me scattered by noon.</p>
      <p>Now I try to protect that first hour. Coffee, a walk if I can, maybe some reading. Nothing productive in the traditional sense. Everything productive in the way that actually matters.</p>
      <h2>Small rituals</h2>
      <p>They don't need to be elaborate. Just consistent enough to signal to your brain: we're starting, but on our terms.</p>
    `,
    author: 'Chris',
    publishedAt: '2025-05-20',
    tags: ['life', 'habits'],
  },
  {
    id: '4',
    slug: 'lessons-from-side-projects',
    title: 'Lessons from Side Projects',
    excerpt:
      'What years of unfinished (and a few finished) projects taught me about momentum.',
    content: `
      <p>Most of my side projects die quietly. Not because the idea was bad, but because I lost interest once the novelty wore off.</p>
      <p>The ones that survive share a pattern: they solve a problem I actually have, right now. Not a problem I might have someday, or one that sounds impressive to explain at a party.</p>
      <h2>Start smaller than you think</h2>
      <p>The best side project is the one you actually ship. Even if it's embarrassingly small. Especially then.</p>
    `,
    author: 'Chris',
    publishedAt: '2025-05-12',
    tags: ['projects', 'learning'],
  },
];

export async function getAllPosts() {
  const storedPosts = getStoredPosts();
  const combinedPosts = [...storedPosts, ...fallbackPosts].filter(Boolean);

  if (storedPosts.length > 0) {
    return [...combinedPosts].sort(
      (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
    );
  }

  try {
    if (isSanityConfigured()) {
      const posts = await fetchPosts();
      if (posts.length > 0) {
        return [...posts, ...fallbackPosts].filter(Boolean).sort(
          (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
        );
      }
    }
  } catch (error) {
    console.warn('Falling back to local posts because Sanity could not be reached', error);
  }

  return [...combinedPosts].sort(
    (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
  );
}

export async function getPostBySlug(slug) {
  const storedPosts = getStoredPosts();
  const combinedPosts = [...storedPosts, ...fallbackPosts].filter(Boolean);

  const localMatch = combinedPosts.find((post) => post.slug === slug);
  if (localMatch) return localMatch;

  try {
    if (isSanityConfigured()) {
      const post = await fetchPostBySlug(slug);
      if (post) return post;
    }
  } catch (error) {
    console.warn('Falling back to local content because Sanity could not be reached', error);
  }

  return null;
}
