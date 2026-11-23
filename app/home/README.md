### Home Page

All of this page's content comes from Cosmic (general Cosmic setup is in `lib/README-cosmic.md`).

- `home-data.ts` fetches one object type: `home-page`.
- `home-mapping.ts` converts Cosmic's response into the types in `home-types.ts` (tested in `home-mapping.test.ts`).
- Anything left blank on Cosmic, or the whole page if Cosmic can't be reached, shows the placeholders from `home-placeholders.ts` instead of breaking.
- The page re-fetches from Cosmic at most once a minute, so edits can take up to a minute to appear on the live site. In `npm run dev` they appear right away.
- The YEP National logo strip is still set in code (`app/page.tsx`), not Cosmic.

### Object Type

Field types below use the names of the buttons in Cosmic's "Add Metafield" panel. Every field is optional.

The **key** of each field has to match exactly. Cosmic generates it from the title, so double-check it.

**`home-page`** (singleton): everything on the page.

| Key | Type | Notes |
| --- | --- | --- |
| `heading` | Text Input | The big heading on the hero, over the photo |
| `hero_image` | Image | Full-width photo at the top. Pick a landscape photo with room at the bottom-left for text, since the heading sits there on a dark gradient. |
| `hero_image_alt` | Text Input | Describes the photo for screen readers |
| `who_we_are_description` | Text Area | The paragraph in the "Who We Are" section |
| `who_we_are_image` | Image | Photo under that paragraph |
| `who_we_are_image_alt` | Text Input | Describes the photo for screen readers |
| `stats` | Repeater | One item per number in the yellow band, with a `value` (Text Input) and `label` (Text Input) field. Items missing either one are skipped. |
| `programs` | Repeater | One item per program card, with the fields below |

Each `programs` item:

| Key | Type | Notes |
| --- | --- | --- |
| `title` | Text Input | Shown in caps. Items without a title are skipped. |
| `description` | Text Area | |
| `image` | Image | Shown in a 4:3 box. Leave empty for the grey box. |
| `image_alt` | Text Input | Defaults to "`<title>` students" |

Use Text Input or Text Area rather than Rich Text for text fields. Rich Text saves HTML, and the tags would show up on the page.

Repeater items appear in the order they're listed in the dashboard (drag them to reorder). The stats band and the program grid are laid out for three items each, but any number between one and three (or more, wrapping) works.

### Editing the Page

1. In Cosmic, open **Home Page** and edit its single object.
2. Fill in or change any fields above. For a repeater, click **Add Repeating Item** once per number or card.
3. Click **Publish**. Drafts don't show on the site.

### Troubleshooting

If the page still shows placeholders, or a field doesn't appear:

- **Slug:** check that the object type slug is exactly `home-page`.
- **Status:** check that the object is published, not a draft.
- **Keys:** check that each field's key (including the keys inside each repeater) matches the tables above.
