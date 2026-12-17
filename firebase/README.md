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

The website runs as a Next.js server on Vercel and renders posts there. Pages are cached, and
`/admin` refreshes them (through `/api/revalidate-blog`) after every save or delete, so the blog, the
article, its category page, `sitemap.xml` and `llms.txt` update at once. If that call fails they catch
up within about 5 minutes. No redeploy is needed for posts or categories.

Categories and their meta titles and descriptions are stored in `blog_settings/categories`. Images
embedded in a post are served to visitors as normal files from `/blog/images/`.


Only posts with `status: "published"` are public.
