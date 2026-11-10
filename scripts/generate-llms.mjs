import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const API_KEY = 'AIzaSyAxgpgXeU1M1OL8Ua6zYSjeJKqXgmPY4aY';
const FIRESTORE_URL = `https://firestore.googleapis.com/v1/projects/bsinnovation-e5aee/databases/(default)/documents:runQuery?key=${API_KEY}`;
const LLMS_PATH = join(process.cwd(), 'public', 'llms.txt');

// Hardcoded built-in posts fallback in case offline or module not loaded
const BUILT_IN_POSTS = [
  {
    title: 'Where AI agents create real value — and where they don’t',
    slug: 'where-ai-agents-create-real-value',
    excerpt: 'AI agents are most useful when they take on a clear, repeated task inside a real workflow. Here is how to tell a strong use case from an expensive experiment.',
  },
  {
    title: 'Choosing a web stack you won’t have to rebuild in two years',
    slug: 'choosing-a-web-stack-you-wont-rebuild',
    excerpt: 'The right technology choice is the one your business can maintain, extend and hire for. A practical way to think about frameworks, content and hosting.',
  },
  {
    title: 'SEO is architecture, not an afterthought',
    slug: 'seo-is-architecture',
    excerpt: 'Search visibility is shaped by how a site is structured, built and written — long before anyone adds keywords. What to get right at the foundation.',
  },
  {
    title: 'Why premium design is a conversion strategy',
    slug: 'premium-design-is-a-conversion-strategy',
    excerpt: 'Good design is not decoration. Clarity, consistency and attention to detail shape whether a visitor trusts you enough to take the next step.',
  },
];

async function fetchFirestorePosts() {
  try {
    const res = await fetch(FIRESTORE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'blog_posts' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'status' },
              op: 'EQUAL',
              value: { stringValue: 'published' },
            },
          },
        },
      }),
    });
    if (!res.ok) {
      console.warn(`[generate-llms] Firestore responded with ${res.status}, continuing with built-in posts`);
      return [];
    }
    const data = await res.json();
    const posts = [];
    for (const item of data) {
      if (item.document && item.document.fields) {
        const f = item.document.fields;
        const title = f.title?.stringValue?.trim();
        const slug = f.slug?.stringValue?.trim() || item.document.name.split('/').pop();
        const excerpt = f.excerpt?.stringValue?.trim() || f.metaDescription?.stringValue?.trim() || '';
        if (title && slug) {
          posts.push({ title, slug, excerpt });
        }
      }
    }
    return posts;
  } catch (err) {
    console.warn('[generate-llms] Failed to fetch Firestore posts:', err.message);
    return [];
  }
}

async function run() {
  const currentContent = readFileSync(LLMS_PATH, 'utf8');
  const firestorePosts = await fetchFirestorePosts();

  // Combine posts, prioritizing Firestore updates if slug matches
  const postMap = new Map();
  for (const p of BUILT_IN_POSTS) {
    postMap.set(p.slug, p);
  }
  for (const p of firestorePosts) {
    postMap.set(p.slug, p);
  }

  const allPosts = Array.from(postMap.values());

  // Format blog section
  const blogLines = [];
  blogLines.push('## Blog');
  blogLines.push('');
  for (const post of allPosts) {
    const cleanTitle = post.title.replace(/[[\]]/g, '').trim();
    const cleanExcerpt = post.excerpt.replace(/[\r\n]+/g, ' ').trim();
    const url = `https://bsinnovation.com/blog/${post.slug}`;
    if (cleanExcerpt) {
      blogLines.push(`- [${cleanTitle}](${url}): ${cleanExcerpt}`);
    } else {
      blogLines.push(`- [${cleanTitle}](${url})`);
    }
  }

  const newBlogSection = blogLines.join('\n');

  // Replace ## Blog section in llms.txt
  const regex = /## Blog\s+[\s\S]*?(?=\n##|$)/;
  let updatedContent = currentContent;
  if (regex.test(currentContent)) {
    updatedContent = currentContent.replace(regex, newBlogSection + '\n');
  } else {
    updatedContent = currentContent + '\n\n' + newBlogSection + '\n';
  }

  writeFileSync(LLMS_PATH, updatedContent, 'utf8');
  console.log(`[generate-llms] Synced ${allPosts.length} blog posts into public/llms.txt`);
}

run();

