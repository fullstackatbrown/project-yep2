### Media / Gallery Page

All of this page's content comes from Cosmic (general Cosmic setup is in `lib/README-cosmic.md`).

- `media-data.ts` fetches two object types: `media-albums` and `media-page`.
- `media-mapping.ts` converts Cosmic's response into the types in `media-types.ts` (tested in `media-mapping.test.ts`).
- If Cosmic has no published albums, or can't be reached, the page shows the placeholder albums from `media-placeholders.ts` instead of breaking.
- The page re-fetches from Cosmic at most once a minute, so edits can take up to a minute to appear on the live site. In `npm run dev` they appear right away.

### Object Types

Field types below use the names of the buttons in Cosmic's "Add Metafield" panel. Every field is optional, and anything left blank shows a placeholder.

The **key** of each field has to match exactly. Cosmic generates it from the title, so double-check it.

**`media-albums`** (multiple objects): one object per album. The object's title is the album title.

| Key | Type | Notes |
| --- | --- | --- |
| `category` | Select | Options: `YEP 1.0`, `YEP 2.0`, `Summer Camp`, `Workshops`, `Marketplace`, `Student Businesses`. These must match `categories` in `media-placeholders.ts`, which sets the filter buttons. |
| `season` | Text Input | e.g. `Fall 2026`. Each distinct value becomes a Year filter option, so spell it the same way every time. |
| `cover_image` | Image | The album card's picture |
| `cover_image_alt` | Text Input | Describes the cover for screen readers |
| `photos` | Repeater | One item per photo, with the fields below |

Each `photos` item:

| Key | Type | Notes |
| --- | --- | --- |
| `image` | Image | |
| `alt` | Text Input | Describes the photo for screen readers |
| `shape` | Select | `tall` (portrait), `square` or `wide` (landscape): the tile's height in the grid. Defaults to `square`. |
| `caption` | Text Input | Shown along the bottom of the tile |
| `credit` | Text Input | Photographer's name, shown in the enlarged view |
| `student_name` | Text Input | Filling this in adds the "Student business" badge |
| `student_business` | Text Input | |
| `student_email` | Text Input | |
| `student_linkedin` | Text Input | Full URL |
| `marketplace_slug` | Text Input | Slug of the business's `marketplace-businesses` object, used by the "View in Marketplace" link |

**`media-page`** (singleton): hero, featured video and Instagram link.

| Key | Type | Notes |
| --- | --- | --- |
| `hero_image` | Image | Large photo at the top of the page |
| `hero_image_alt` | Text Input | |
| `video_embed_url` | Text Input | The embed link (`https://www.youtube.com/embed/<id>`, from YouTube's Share → Embed), not the normal `watch?v=` link |
| `video_title` | Text Input | |
| `video_description` | Text Area | |
| `instagram_url` | Text Input | |

Use Text Input rather than Rich Text for text fields. Rich Text saves HTML, and the tags would show up on the page.

### Adding an Album

1. In Cosmic, open **Media Albums** and click to add a new object.
2. Fill in the title, category, season, cover image and its alt text.
3. Under **Photos**, click **Add Repeating Item** once per photo, then upload the image, write alt text and pick a shape.
4. Click **Publish**. Drafts don't show on the site.

### Troubleshooting

If the page still shows the `[Placeholder]` albums, or a field doesn't appear:

- **Slug:** check that the object type slug is exactly `media-albums` or `media-page`.
- **Status:** check that the object is published, not a draft.
- **Keys:** check that each field's key matches the tables above.
