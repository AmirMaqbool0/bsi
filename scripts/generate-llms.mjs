import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const API_KEY = 'AIzaSyAxgpgXeU1M1OL8Ua6zYSjeJKqXgmPY4aY';
const FIRESTORE_URL = `https://firestore.googleapis.com/v1/projects/bsinnovation-e5aee/databases/(default)/documents:runQuery?key=${API_KEY}`;
const LLMS_PATH = join(process.cwd(), 'public', 'llms.txt');

// Hardcoded built-in posts fallback in case offline or module not loaded
const BUILT_IN_POSTS = [];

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

