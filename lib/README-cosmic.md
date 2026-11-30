### How To Use Cosmic

First:

- You'll need to run `npm install`, so that node can install the `@cosmicjs/sdk` package.
- You'll also need to create a `.env` file in the top level directory (ie. /project-yep2/.env). You can find the env variables in the shared YEP x Fullstack Google Drive, titled "Cosmic Env Vars"; just copy and paste those over.

Then, to use Cosmic in this workspace, place `import { cosmic } from "@/lib/cosmic";` at the beginning of every
file where you're querying backend data. After that, you can use some query like:

```
const { object } = await cosmic.objects.findOne({
    type: "tests",
    slug: "test-title-1",
});
```

to get the objects relevant for your part of the website. See [here](https://www.cosmicjs.com/docs/api/queries) for documentation, or alternatively, ask your favorite LLM to help you formulate a query that fits your needs.

### Adding Data & Creating Objects

You'll have to go to the Cosmic CMS website to add data and create new objects. The login info is:

```
Username: moses_yang@brown.edu
Password: Fullstack2026
```

Good luck!

### Page-Specific Setup

- Home page: see `app/home/README.md` for its object type and fields.
- Media / Gallery page: see `app/media/README.md` for its object types and how to add albums.
- Team page: see `app/team/README.md` for its object types and how to add people.
- About page: see `app/about/README.md` for its object type and fields.
- Applications page: see `app/applications/README.md` for its object type and the seed script that sets it up.
- Home page Upcoming Events: see `app/events/README.md` for its object type, fields and sample seeding.
