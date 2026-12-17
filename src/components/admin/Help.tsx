import { card, PageHead } from './ui';

const TOPICS: { title: string; text: string[] }[] = [
  {
    title: 'Changing text or pictures',
    text: [
      'Choose a page in the menu and open the section you want. Sections are in the same order as on the page.',
      'Press “Preview” to see your changes on the real page before anyone else does. Nothing is public until you press “Save and publish”.',
      'After saving, the website is updated straight away. If your browser still shows the old text, reload the page.',
    ],
  },
  {
    title: 'Undoing a mistake',
    text: [
      'Before saving: press “Discard”.',
      'After saving: open “History” and press “Undo this change”.',
      '“Put back the original content” at the bottom of a section returns it to how the website was delivered.',
    ],
  },
  {
    title: 'Lists',
    text: [
      'Use the arrows to change the order, and “Add” at the bottom for a new item.',
      'Some lists have no “Add” button. They belong to an animation with a fixed number of places, so you can change the text but not how many there are.',
    ],
  },
  {
    title: 'Articles',
    text: [
      'Under “Articles” you write and publish blog posts. A draft is only visible here. The sitemap and the list for AI tools update by themselves.',
    ],
  },
  {
    title: 'Enquiries',
    text: [
      'Messages from the website’s forms are emailed to the address under “Contact details → Enquiry emails”, and a copy is kept under “Enquiries”.',
      'After changing that address, send yourself a test message. The mail service FormSubmit first sends an activation link to a new address; until someone clicks it, no emails arrive.',
    ],
  },
  {
    title: 'Giving someone else access',
    text: [
      'For safety this is done in the Firebase Console, not here. Under Authentication, add the person as a user and copy their User UID. Then in Firestore, add a document to “admins” with that UID as its ID.',
      'To remove access, delete that document.',
    ],
  },
  {
    title: 'What needs a developer',
    text: [
      'New kinds of pages or sections, the design and colours of the website, the logo, and the animated pictures and demos.',
    ],
  },
];

export function Help() {
  return (
    <>
      <PageHead title="Help" />
      <div className="grid gap-4 lg:grid-cols-2">
        {TOPICS.map((topic) => (
          <section key={topic.title} className={`${card} p-5`}>
            <h2 className="font-semibold text-slate-900">{topic.title}</h2>
            {topic.text.map((text) => (
              <p key={text} className="mt-2 text-sm text-slate-600">
                {text}
              </p>
            ))}
          </section>
        ))}
      </div>
    </>
  );
}
