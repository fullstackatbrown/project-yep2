### Applications Page

The deadlines, application links and curriculum come from Cosmic (general Cosmic setup is in `lib/README-cosmic.md`). All other text is in `applications-copy.ts`.

- `applications-data.ts` fetches one object type: `applications-page`.
- `applications-mapping.ts` converts Cosmic's response into the type in `applications-types.ts` (tested in `applications-mapping.test.ts`).
- `applications-content.json` holds the current links, deadlines and curriculum. The page shows them until the Cosmic object exists (or if Cosmic can't be reached), and `scripts/seed-applications.mjs` copies them into Cosmic.
- The page re-fetches from Cosmic at most once a minute, so edits can take up to a minute to appear on the live site. In `npm run dev` they appear right away.

### Setting Up Cosmic

Run the seed script once. It creates the object type (with a help note on every field) and fills it in:

1. In Cosmic, open **API Keys** (Project Home → Quick Actions) and copy the bucket's **write key**.
2. Add it to your `.env` as `COSMIC_WRITE_KEY=...`. Never commit it.
3. From the repo root, run `node --env-file=.env scripts/seed-applications.mjs`.

It's safe to re-run: if the object type or its content already exists, it's left untouched.

### Object Type

**`applications-page`** (singleton). Field types use the names of the buttons in Cosmic's "Add Metafield" panel, and each **key** has to match exactly.

| Key | Type | Notes |
| --- | --- | --- |
| `yep1_link` | Text Input | Form link for the "Apply for YEP! 1.0" button |
| `yep2_link` | Text Input | Form link for the "Apply for YEP! 2.0" button |
| `high_school_deadline` | Text Input | Shown under those two buttons, e.g. `For Spring 2027 Applications, APPLY BY: January 22 at 11:59 PM` |
| `college_link` | Text Input | Form link for the college "Apply" button |
| `college_deadline` | Text Input | Shown under the college "Apply" button |
| `curriculum` | Repeater | One item per week, in order, with `title` (Text Input, e.g. `Ideation`) and `description` (Text Area). Week numbers are added automatically. |

Clearing a link hides its button, and clearing a deadline hides it, so an old form or date never comes back by accident. If every curriculum week is removed, the page shows the default curriculum from `applications-content.json`.

### Troubleshooting

If an edit doesn't show up:

- **Status:** check that the object is published, not a draft.
- **Slug:** check that the object type slug is exactly `applications-page`.
- **Keys:** check that each field's key matches the table above.
