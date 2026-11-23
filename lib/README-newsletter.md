### Newsletter Signups

When a visitor checks the newsletter box in the contact form, the site adds their email, name, and role to the "Website Signups" tab of a Google Sheet. Someone who has already signed up isn't added twice.

The path is: contact form → `/api/newsletter` (`app/api/newsletter/route.ts`) → `lib/newsletter-sheet.ts` → Google Sheets API.

The site writes to the sheet as a **service account**, a Google "robot" account that belongs to the website rather than to a person. The spreadsheet only needs to be shared with the robot's email, so the spreadsheet can change owners without breaking signups.

### Setup

You only need to do this once. Create the Google Cloud project with a shared FSAB or YEP Google account rather than a personal one, so the next team can still manage it.

**1. Create the service account**

1. Go to [console.cloud.google.com](https://console.cloud.google.com) and create a project, for example `yep-website`.
2. Open **APIs & Services → Library**, search for **Google Sheets API**, and click **Enable**.
3. Open **IAM & Admin → Service Accounts → Create service account**. Name it something like `website-signups`. It doesn't need any roles, so skip the optional steps.
4. Open the new service account, go to the **Keys** tab, and click **Add key → Create new key → JSON**. A `.json` file downloads. Treat it like a password and never commit it.

**2. Create the spreadsheet**

1. Go to [sheets.new](https://sheets.new) and name it something like **YEP Website Newsletter Signups**.
2. Rename the first tab to **Website Signups**. If you skip this, the site adds that tab on the first signup.
3. Click **Share**, paste the service account's email (`client_email` in the JSON file, ending in `iam.gserviceaccount.com`), and give it **Editor** access. Google may warn that the address can't receive email. That's expected.
4. Copy the spreadsheet ID from its URL, the part between `/d/` and `/edit`.

**3. Add the environment variables**

Add these to `.env.local` for local development (copy `.env.example` to start), and to the hosting provider's environment variables for the live site:

```
GOOGLE_SERVICE_ACCOUNT_EMAIL=client_email from the JSON file
GOOGLE_SERVICE_ACCOUNT_KEY="private_key from the JSON file, including the BEGIN/END lines"
NEWSLETTER_SHEET_ID=the spreadsheet ID
```

Paste the key exactly as it appears in the JSON file, with its `\n` sequences. The site turns them back into line breaks.

**4. Test it**

Restart the site, submit the contact form with the box checked, and confirm that a row appears. The first signup also adds the header row. Delete your test row afterwards, but keep the header.

### Giving the Client Access

Share the spreadsheet with the client like any Google Sheet: **Viewer** if they only need to read the list, **Editor** if they'll manage it. You can also make them the owner (**Share → ⋯ → Transfer ownership**). Signups keep working as long as the service account stays an Editor, so ask them not to remove it.

The client never needs access to the Google Cloud project. Only whoever maintains the website does.

### Notes

- **Columns:** "Signed up (ET)", "Email", "Name", "Role". The site checks column B for duplicates, so keep the email in column B. You can add columns after D.
- **Visitor input stays plain text:** values are written exactly as typed, so a name like `=SUM(...)` is never run as a formula.
- **Duplicates:** two signups for the same email in the same second could both be saved. With newsletter traffic that's very unlikely, and easy to clean up by hand.
- **Rotating the key:** create a new JSON key, update `GOOGLE_SERVICE_ACCOUNT_KEY`, redeploy, then delete the old key in the Cloud console.

### If a Signup Fails

The visitor sees a message on the form, and the email draft still includes a "Newsletter: Yes" line, so the team can add them by hand. The server logs say why it failed. A 403 usually means the spreadsheet isn't shared with the service account, and a 404 means the spreadsheet ID is wrong.
