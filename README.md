# Durgam Siva Sankar — Resume / Portfolio

A responsive personal portfolio built with semantic HTML, CSS and vanilla JavaScript.

## Features
- Responsive navigation, portfolio sections and mobile layout
- Light/dark theme persisted with `localStorage`
- Contact form with client-side validation
- Contact messages submitted to Google Apps Script and stored in Google Sheets
- Unique response IDs and server-generated submission timestamps
- Admin dashboard retrieves messages through a password-protected Apps Script action
- Visitor-provided content rendered using DOM text nodes

## Project structure
```text
Resume-Portfolio-Website/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── contact.js
│   └── admin.js
└── README.md
```

## Google Sheets setup
The Apps Script backend is connected to a spreadsheet with a tab named `Responses` and these columns in row 1:
`ResponseID`, `Name`, `Email`, `Subject`, `Message`, `CreatedAt`, `Status`.

Apps Script Script Properties must include:
- `ADMIN_PASSWORD`: a strong admin password. Never commit this value to GitHub.

The deployed Apps Script Web App URL is configured in `js/contact.js`. The frontend uses two actions:
- `saveMessage`: validates the form data and appends a row.
- `getMessages`: verifies the admin password on the server and returns messages.

After changing Apps Script code, update the existing deployment to a new version. If the Apps Script deployment URL changes, update `API_URL` in `js/contact.js`.

## Security notes
- The contact submission endpoint is publicly reachable so visitors can send messages. Add spam protection, rate limiting and monitoring before relying on it publicly.
- Admin message retrieval checks the password server-side. Do not put the admin password in frontend JavaScript or GitHub.
- The Apps Script Web App executes with the deploying Google account's permissions. Protect that account and the spreadsheet.
- Test with dummy data first. Do not collect sensitive personal information until privacy and security requirements have been reviewed.
- Browser cross-origin restrictions may affect Apps Script requests. If the browser reports a CORS or network error, the message has not been confirmed as saved; inspect Apps Script Executions and browser errors before retrying.

## Publish with GitHub Pages
In repository Settings → Pages, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. Open the Pages URL shown by GitHub after deployment completes.

## Personal information
Review all education, skills, projects and certification details before sharing publicly. Add contact details, profile photos or a downloadable resume only if you intend them to be public.
