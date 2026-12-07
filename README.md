# Durgam Siva Sankar — Resume / Portfolio

A responsive personal portfolio built with semantic HTML, CSS and vanilla JavaScript.

## Features
- Navigation to Home, About, Skills, Projects, Education and Contact sections
- Responsive desktop and mobile layouts
- Light/dark theme persisted with `localStorage`
- Contact Me form with client-side validation
- Contact messages stored as JSON in Chrome `localStorage`, including a unique ID and timestamp
- Local demo admin panel that dynamically displays saved messages
- Safe rendering of visitor-provided text using DOM text nodes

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

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Local demo admin
The local prototype demo password is `PortfolioDemo@123`. It is hard-coded only to demonstrate the show/hide interface and local message retrieval. It is **not secure** and must not be used for real private messages.

## Important localStorage limitation
Messages are stored only in the visitor's current browser profile. They are not sent to the portfolio owner and do not synchronise across devices or visitors. This is the first learning stage required by the project brief.

## Next stage: Google Sheets + Apps Script
The next implementation stage will:
1. Create a dedicated Google Sheet with columns for ResponseID, Name, Email, Subject, Message, CreatedAt and Status.
2. Use Apps Script to receive contact submissions and append rows.
3. Add a protected server-side response-reading operation for the admin dashboard.
4. Replace localStorage message storage/retrieval with the Google Sheets backend.
5. Deploy the public website through GitHub Pages.

Do not expose an unrestricted endpoint that returns private contact messages. Do not store admin secrets in public JavaScript or GitHub.

## Publish with GitHub Pages
In repository Settings → Pages, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. Wait for the Pages deployment and open the URL shown by GitHub.

## Personal information
This portfolio includes education, skills, projects and certifications supplied for this project. Review the content before sharing publicly. Add your own profile photo, contact details and downloadable resume only if you want those items public.
