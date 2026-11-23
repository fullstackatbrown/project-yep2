### About Page

All of this page's content comes from Cosmic (general Cosmic setup is in `lib/README-cosmic.md`).

- `about-data.ts` fetches one object type: `about-page`.
- `about-mapping.ts` converts Cosmic's response into the types in `about-types.ts` (tested in `about-mapping.test.ts`).
- Anything left blank on Cosmic, or the whole page if Cosmic can't be reached, shows the placeholders from `about-placeholders.ts` instead of breaking.
- The page re-fetches from Cosmic at most once a minute, so edits can take up to a minute to appear on the live site. In `npm run dev` they appear right away.

### Object Type

Field types below use the names of the buttons in Cosmic's "Add Metafield" panel. Every field is optional.

The **key** of each field has to match exactly. Cosmic generates it from the title, so double-check it.

**`about-page`** (singleton): everything on the page.

| Key | Type | Notes |
| --- | --- | --- |
| `hero_image` | Image | Full-width photo at the top, with the heading on top of it. Pick a landscape photo with room at the bottom-left for text. |
| `hero_image_alt` | Text Input | Describes the photo for screen readers |
| `heading` | Text Input | The big heading on the hero |
| `intro` | Text Area | The sentence under the heading |
| `missions` | Repeater | One item per mission card, with a `text` (Text Area) field |
| `carousel_photos` | Repeater | The scrolling photo strip. One item per photo, with `image` (Image) and `alt` (Text Input). The strip shows exactly 5: extras are ignored, and missing ones show a placeholder. |
| `history` | Repeater | One item per timeline card, with a `text` (Text Area) field |
| `chapters_description` | Text Area | The paragraph under "YEP! National & Our Chapters" |
| `chapters` | Repeater | One item per chapter card, with `name` (Text Input) and `photo` (Image). Items without a name are skipped. |

Use Text Input or Text Area rather than Rich Text for text fields. Rich Text saves HTML, and the tags would show up on the page.

Repeater items appear in the order they're listed in the dashboard (drag them to reorder).

### Editing the Page

1. In Cosmic, open **About Page** and edit its single object.
2. Fill in or change any fields above. For a repeater, click **Add Repeating Item** once per card or photo.
3. Click **Publish**. Drafts don't show on the site.

### Troubleshooting

If the page still shows placeholders, or a field doesn't appear:

- **Slug:** check that the object type slug is exactly `about-page`.
- **Status:** check that the object is published, not a draft.
- **Keys:** check that each field's key (including the keys inside each repeater) matches the table above.
