# Alvin Anto — Portfolio

A responsive, recruiter-focused portfolio built with React, Next.js, and TypeScript. Includes three project stories, an optional commentary switch, sample walkthroughs, a concise recruiter overview, résumé download, and email contact.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Open the local URL printed by Next.js. To validate and build:

```sh
npm run typecheck
npm run build
```

The production site is exported to `out/`. It can be served by any static host. `next start` is not used for a static export.

## Edit content

- `app/data.ts`: project descriptions, roles, links, commentary, and sample walkthroughs.
- `app/page.tsx`: personal introduction, skills, experience, education, and contact.
- `app/globals.css`: typography, colors, spacing, and responsive layouts.
- `public/alvin-anto-resume.pdf`: downloadable résumé.
- `public/research-hub.png` and `public/agri-assist.png`: supplied project screenshots.

## Scope and content notes

Project previews are interactive prepared examples: Research Hub reveals a research direction, AgriAssist switches between English and Punjabi, and AI PM Copilot connects feedback to a user story. These do not use live AI or represent measured project results. Walkthroughs use prepared illustrative data; they do not call AI APIs or provide live agricultural guidance.

Contact actions open a chooser with Gmail and Outlook browser compose links, an email-app link, and a copy-address option. Project enquiries prefill the subject. Visitors review and send drafts in their chosen provider; the portfolio does not send mail. No email service, database, API keys, visitor tracking, or contact-message storage is required. A hosted contact form can be added once an email provider is configured; no form currently claims to deliver messages.

Team contributions are described at a broad level based on Alvin’s account and résumé. Confirm exact module ownership before making more detailed ownership claims. The résumé does not list hobbies, so none were invented. Live project links point to the addresses supplied in the screenshots; availability and authentication are controlled by those separate applications.

The visual design uses custom CSS, with lightweight CSS transitions and reduced-motion support. It does not require Tailwind or Motion. Google Fonts has system-font fallbacks.

## Hosting

`.openai/hosting.json` identifies the Sites project and static export directory. The Sites URL belongs to the account used to create it; page content identifies Alvin Anto. A private Sites deployment is for review, not a publicly accessible recruiter link. The `out/` directory is also portable to a public static host under Alvin’s own account or domain.
