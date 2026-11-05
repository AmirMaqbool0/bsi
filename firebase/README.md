# BSi Innovation blog: Firebase setup

The admin at `/admin` uses Firebase project `bsinnovation-e5aee`: Authentication for sign-in, the
Firestore collection `blog_posts` for articles, and (optionally) Storage folder `blog/` for images.
The web config in `src/lib/firebaseConfig.ts` is public configuration, not a secret. The rules are
what protect the data, so step 3 is required.

## Setup (Firebase Console)

1. **Authentication > Sign-in method:** enable **Email/Password**. Then under **Users**, add the
   editor's account. There is deliberately no public sign-up.
2. **Copy that user's UID.** In **Firestore Database > Data**, create the document `admins/<UID>`,
   for example with the field `role` = `blog_admin`. Browsers can't create or edit these records.
3. **Firestore Database > Rules:** paste `firestore-blog.rules` and publish.
4. **Authentication > Settings > Authorized domains:** add `bsinnovation.com` and
   `www.bsinnovation.com` if they aren't listed.
5. Open `/admin`, sign in, and publish a test article.

## Images

Uploads go to Firebase Storage when it is enabled. A new Storage bucket requires the Blaze plan, so
without one the admin compresses each image and embeds it in the article instead. That works with
no extra setup, but an article is limited to about 1 MB in total; the admin says so when a save
would go over.

To use Storage: enable it in the console, paste `storage-blog.rules`, and allow Storage-to-Firestore
access when prompted. New uploads then use it automatically.

## How publishing works

The site is a static export with no server, so articles reach visitors in two ways:

- **Immediately:** `/blog` loads published posts from Firestore in the browser. A new post's URL is
  served by the page at `/blog/view`, through the rewrite in `vercel.json` (or `public/.htaccess` on
  Apache/LiteSpeed).
- **At the next build:** `next build` reads Firestore and writes each published post as a static page
  with its SEO tags in the HTML, and adds it to `sitemap.xml`. Redeploy after publishing so search
  engines and link previews get the complete page. Edits and deletions still show immediately,
  because a built page re-checks Firestore when it loads.

Only posts with `status: "published"` are public.
