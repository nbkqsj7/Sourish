# Sourish Hota Astrology Website

A responsive React + Vite website prepared for deployment on **AWS Amplify Hosting**.

## Included
- Premium responsive design for desktop, tablet and mobile
- English and Hindi language toggle
- Profile and consultation information
- Astrology and palmistry service sections
- All confirmed methods: Vedic Astrology, Parashari, Jaimini, Palmistry, Kundli Matching, Bhrigu Astrology, KP Astrology, Nadi Astrology, Numerology and Vastu
- WhatsApp enquiry form (opens WhatsApp with a pre-filled message; the visitor reviews and sends it)
- Direct phone link and floating WhatsApp contact
- SEO title, description, social sharing metadata and favicon
- Amplify build configuration (`amplify.yml`)

## Before publishing
1. Confirm that Sourish Hota is happy with the profile text and every listed consultation method.
2. Add his approved photograph when available. The current hero artwork is a CSS illustration, not a photograph.
3. Add the exact office address only if he wants it public. The website currently shows Andheri Lokhandwala, Mumbai.
4. Add genuine testimonials, credentials or awards only after they are supplied and approved. No awards or testimonials have been invented.
5. Consider adding a privacy notice before collecting any personal information. This version does not store form submissions; it opens WhatsApp with the enquiry text.

## Run locally
Install Node.js (LTS), then open a terminal in this folder:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

To test the production build:

```bash
npm run build
npm run preview
```

The production website is generated in the `dist` folder.

## Deploy to AWS Amplify
Recommended beginner workflow:

1. Create a GitHub account if you do not already have one.
2. Create a new GitHub repository, for example `sourish-hota-astrology`.
3. Extract this ZIP and upload the project files to the repository (the files inside this folder, not the ZIP itself).
4. In AWS Console, open **AWS Amplify** → **Create new app** → **Host web app**.
5. Connect GitHub and select the repository and branch (usually `main`).
6. Amplify should detect the `amplify.yml` build settings. Confirm the build output directory is `dist`.
7. Choose the available plan and review the current usage limits/pricing shown in your AWS account before confirming.
8. Deploy. Amplify will provide a temporary `amplifyapp.com` URL.
9. To use `sourishhota.com`, open the app's **Domain management** in Amplify and follow the DNS instructions for your domain registrar. Domain registration and DNS services may have separate costs.

## Contact details in this project
- Display name: Sourish Hota
- Location: Andheri Lokhandwala, Mumbai, India
- Phone / WhatsApp: +91 88988 88953
- Consultation: In-person and online
- Languages: Hindi and English

## Updating the phone number
Edit `PHONE` and `phoneDisplay` near the top of `src/App.jsx`.

## Adding Sourish's photograph later
When you receive an approved portrait:
1. Copy it into `public/`, for example `public/sourish-hota.jpg`.
2. Update the hero/profile section in `src/App.jsx` to use `/sourish-hota.jpg`.
3. Run `npm run build` and push the change to GitHub. Amplify will redeploy automatically if connected to the repository.

## Cost note
This project is a static frontend. It does not require EC2, a database, or a continuously running server. AWS Amplify Hosting has plan-specific quotas and usage-based charges outside included allowances; check current AWS pricing and your account's selected plan. A custom domain and its renewal are separate from hosting.
