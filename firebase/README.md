# BSi Innovation dashboard: Firebase setup

The dashboard at `/admin` uses Firebase project `bsinnovation-e5aee`: Authentication for sign-in and
Firestore for everything it saves. The web config in `src/lib/firebaseConfig.ts` is public
configuration, not a secret. **The rules are what protect the data**: until step 3 is done, anyone
can change the website, and enquiries are not stored in the dashboard.

## Setup (Firebase Console)

1. **Authentication > Sign-in method:** enable **Email/Password**. Then under **Users**, add each
   editor's account. There is deliberately no public sign-up.
2. **Copy the user's UID.** In **Firestore Database > Data**, create the document `admins/<UID>`,
   for example with the field `role` = `admin`. Browsers can't create or edit these records. Delete
   the document to take the access away.
3. **Firestore Database > Rules:** replace everything with `firestore.rules` and press Publish.
4. **Authentication > Settings > Authorized domains:** add `bsinnovation.com` and
   `www.bsinnovation.com` if they aren't listed.
5. Open `/admin` and sign in. The Overview warns if the rules are still missing.

## What is stored

| Collection                      | Content                                                          |
| ------------------------------- | ---------------------------------------------------------------- |
| `site_content/<section>`        | Edited website content, only where it differs from `src/content` |
| `site_history`                  | Every saved change, for undo                                     |
| `site_media`, `site_media_data` | Uploaded pictures (list, files), served from `/media/`           |
| `blog_posts`, `blog_settings`   | Articles; categories with their meta titles and descriptions     |
| `enquiries`                     | A copy of what visitors send through the forms                   |
| `admins/<UID>`                  | Who may use the dashboard                                        |

## How content works

`src/content` and `src/config/site.ts` hold the original content, and its structure.
`src/lib/content/registry.ts` lists the sections that can be edited and the rules for their fields;
`editors.ts` arranges them into pages. Anything stored is checked against the original on every
render (`rules.ts`), so a bad or outdated record shows the original instead of breaking a page.

To make a new piece of text editable: add it to a content file, add a key in `registry.ts`, place the
key in `editors.ts`, and read it in the component with `useContent(key, original)`.

## How publishing works

Pages are cached on Vercel. After every save the dashboard calls `/api/revalidate-blog`, which
refreshes all pages, `sitemap.xml` and `llms.txt` at once. If that call fails they catch up within
about 5 minutes. Only posts with `status: "published"` are public.

## Pictures

Uploads are compressed in the browser and kept in Firestore, so no paid plan is needed. If Firebase
Storage is enabled (Blaze plan, with `storage-blog.rules`), pictures in articles use it instead.

## Enquiries

The forms email each enquiry through FormSubmit to the address under Contact details > Enquiry
emails. A new address must first click FormSubmit's activation link. The copy in `enquiries` is
written by `/api/enquiries`.
