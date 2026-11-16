### Newsletter Signups

When a visitor checks the newsletter box in the contact form, the site adds their name, email, and role to a "Website Signups" tab in the newsletter spreadsheet. Someone who has already signed up isn't added twice.

The path is: contact form → `/api/newsletter` (`app/api/newsletter/route.ts`) → Google Apps Script (`lib/newsletter-apps-script.gs`) → spreadsheet.

### Setup

You only need to do this once, signed in as a Google account that can edit the spreadsheet.

1. Open the spreadsheet, then go to **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with `lib/newsletter-apps-script.gs`.
3. Make up a long random secret. For example, run `openssl rand -hex 32` in a terminal.
4. Go to **Project Settings → Script Properties** and add a property named `NEWSLETTER_SECRET` with the secret as its value.
5. Click **Deploy → New deployment**, choose **Web app**, and set:
   - **Execute as:** Me
   - **Who has access:** Anyone
6. Click **Deploy**, approve the permissions, and copy the **Web app URL**.
7. Add these two variables to `.env.local` for local development, and to the hosting provider's environment variables for the live site:

```
NEWSLETTER_SCRIPT_URL=the web app URL
NEWSLETTER_SCRIPT_SECRET=the same secret from step 3
```

8. Restart the site, submit the contact form with the box checked, and confirm that a row appears in the "Website Signups" tab.

### Changing the Script

After editing the script in Apps Script, go to **Deploy → Manage deployments**, edit the deployment, and choose **New version**. Saving alone doesn't update the live web app.

### If a Signup Fails

The visitor sees a message on the form, and the email draft still includes a "Newsletter: Yes" line, so the team can add them by hand.
