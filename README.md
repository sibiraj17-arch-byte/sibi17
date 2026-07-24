# Sibiraj B — Portfolio (React + Vite)

A modernized single-page portfolio: dark "security console / terminal" theme,
scroll-spy sidebar navigation, animated skill bars, an experience timeline,
a role-based Hospital Management System showcase, and a floating chatbot
that only answers questions about the portfolio content.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Project structure

```
src/
  data/
    portfolioData.js   # single source of truth: profile, education, skills,
                        # experience, projects — edit this to update content
    chatbotEngine.js    # chatbot intents/responses, built from portfolioData
  components/
    Sidebar.jsx         # profile card + nav + resume download
    Hero.jsx            # hero + terminal boot-sequence signature element
    About.jsx           # bio, education, certifications, skill bars
    Experience.jsx       # work experience timeline
    Projects.jsx         # featured Hospital Management System + project grid
    Footer.jsx           # social links + email/phone (no contact form)
    Chatbot.jsx           # floating "ASK_SIBI" assistant widget
  styles/               # one CSS file per area, imported from src/index.css
public/
  assets/img/profile.jpg
  assets/img/resume.pdf
```

## Updating content

Everything the chatbot says and everything the page shows comes from
`src/data/portfolioData.js`. To add a new job, project, or skill, edit the
arrays there — both the visible sections and the chatbot pick it up
automatically. Chatbot trigger phrases and fallback text live in
`src/data/chatbotEngine.js`.

## Adding / replacing images

- **Profile photo:** replace `public/assets/img/profile.jpg` (used in the
  sidebar, About section, and chatbot avatar). A square image ~400×400px
  works best.
- **Resume PDF:** replace `public/assets/img/resume.pdf`. The sidebar
  "Download Resume" button links straight to this file.
- Keep filenames the same, or update the paths in
  `src/data/portfolioData.js` (`profile.avatar`, `profile.resumeUrl`).

## Chatbot

The chatbot only recognizes the portfolio-related intents defined in
`chatbotEngine.js` (experience, specific companies, projects, skills,
education, certifications, contact, resume, and a greeting). Anything else
falls back to: *"I can only answer questions about the portfolio and
resume content."* Add new intents by pushing to the `INTENTS` array with a
list of trigger phrases and a response string.

## Notes

- Pure CSS, no UI framework — styles are organized by section under
  `src/styles/`.
- Mobile-first responsive layout: the sidebar collapses into a top bar
  with a slide-in menu below ~980px.
- Respects `prefers-reduced-motion`.
