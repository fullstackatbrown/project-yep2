### Team Page

All of this page's content comes from Cosmic (general Cosmic setup is in `lib/README-cosmic.md`).

- `team-data.ts` fetches three object types: `team-members`, `team-page` and `team-descriptions`.
- `team-mapping.ts` converts Cosmic's response into the types in `team-types.ts` (tested in `team-mapping.test.ts`).
- If Cosmic has no published team members, or can't be reached, the page shows the placeholder team from `team-placeholders.ts` instead of breaking.
- The page re-fetches from Cosmic at most once a minute, so edits can take up to a minute to appear on the live site. In `npm run dev` they appear right away.

### Object Types

Field types below use the names of the buttons in Cosmic's "Add Metafield" panel. Every field is optional, and anything left blank is left off the card (or shows a placeholder, for photos).

The **key** of each field has to match exactly. Cosmic generates it from the title, so double-check it.

**`team-members`** (multiple objects): one object per person. The object's title is the person's name.

| Key | Type | Notes |
| --- | --- | --- |
| `leadership` | Switch | On: the person gets a card in the **Leadership** section. Off: they go in the team grid below it. |
| `role` | Text Input | e.g. `Co-President` or `Marketing Director` |
| `team` | Text Input | e.g. `Marketing`. Each distinct value becomes a filter button, so spell it the same way every time. Not used for leadership. |
| `class_year` | Text Input | e.g. `2027` or `27`; shown as ’27. Not used for leadership. |
| `bio` | Text Area | Only shown on Leadership cards |
| `photo` | Image | A headshot. Square-ish photos crop best. |

**`team-page`** (singleton): the group photo at the top of the page.

| Key | Type | Notes |
| --- | --- | --- |
| `group_photo` | Image | Shown as a wide banner on desktop, so pick a landscape photo |
| `group_photo_alt` | Text Input | Describes the photo for screen readers |
| `group_photo_caption` | Text Input | e.g. `Group Photo of our YEP Team, Fall 2026` |

**`team-descriptions`** (multiple objects): one object per team. When a team filter is selected, its object title becomes the section heading and its description appears below.

| Key | Type | Notes |
| --- | --- | --- |
| Object title | Text | Must exactly match the `team` value on `team-members` objects (and the filter button label). |
| `description` | Text Area | Text description displayed below the heading when that team is selected.|

Use Text Input rather than Rich Text for text fields. Rich Text saves HTML, and the tags would show up on the page.

### Order

The page follows the order of the objects in the Cosmic dashboard (drag them to reorder):

- Leadership cards appear in that order.
- Team cards appear in that order under "All".
- The filter buttons appear in the order each team first shows up, and the "Our six teams" heading counts them.
- Each `team-descriptions` object title must match its filter button exactly; the object order does not affect the filters.

### Adding a Person

1. In Cosmic, open **Team Members** and click to add a new object.
2. Type their name as the title, then fill in their role, team, class year and photo. For a leader, turn on `leadership` and add a bio instead of a team and class year.
3. Click **Publish**. Drafts don't show on the site.

### Adding a Team Description

1. In Cosmic, create the `team-descriptions` object type if it doesn't exist.
2. Add one object per team. Set its title to exactly the same name as the team's filter button.
3. Add a plain-text `description` Text Area and publish the object. If a team has no published description object, a bracketed placeholder is shown instead (for example, `[Marketing Description]`).

### Troubleshooting

If the page still shows the `[Name]` placeholders, or a field doesn't appear:

- **Slug:** check that the object type slug is exactly `team-members`, `team-page` or `team-descriptions`.
- **Status:** check that the object is published, not a draft.
- **Keys:** check that each field's key matches the tables above.
- **Placeholders:** they disappear as soon as at least one `team-members` object is published. From then on the page shows only what's in Cosmic.
