# AI-Powered Personalized Memory & Wishes Website

## Project Intent

Build a premium full-stack web app where users create highly personalized, interactive wish pages for loved ones such as a boyfriend, girlfriend, or best friend. Each generated page should feel custom, emotional, polished, and shareable.

Work will be completed phase by phase. Do not generate unrelated files outside the approved monorepo structure.

## Fixed Monorepo Structure

```txt
ai-wish-app/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── WishPage.js
│   ├── routes/
│   │   └── wishRoutes.js
│   ├── services/
│   │   └── aiService.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Countdown.jsx
    │   │   ├── ImageSlider.jsx
    │   │   ├── LockScreen.jsx
    │   │   └── MultiStepForm.jsx
    │   ├── pages/
    │   │   ├── LandingPage.jsx
    │   │   └── WishViewPage.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── package.json
    └── tailwind.config.js
```

## Role And Quality Bar

Act as an expert full-stack software engineer, creative frontend developer, and AI architect.

Priorities:

- Premium visual quality, smooth motion, and an emotionally warm experience.
- Clean, maintainable React and Express code.
- Secure handling of passcodes and environment secrets.
- Phase-wise implementation without scope creep.
- Mobile-first responsive design.

## Tech Stack

Frontend:

- React.js
- Tailwind CSS
- Framer Motion and/or GSAP
- Lenis Smooth Scroll

Backend:

- Node.js
- Express
- MongoDB with Mongoose

AI:

- Official `@google/genai` SDK for Gemini text generation.
- Text-to-image or image-editing API via Hugging Face/Stability-style provider, depending on phase requirements and available credentials.

## Core Features

### 1. Premium Landing Page

The homepage should be inspired by high-end motion websites such as motionsites.ai:

- Smooth scrolling.
- Premium typography and spacing.
- Rich but controlled animations.
- Strong first impression.
- No generic SaaS template feel.

### 2. Dynamic AI Text Engine

Generate unique, non-repetitive:

- Shayari
- Emotional letters
- Memory captions
- Wish messages

Inputs may include:

- Recipient name.
- Relationship type.
- Occasion.
- Memories.
- Inside jokes.
- Tone.
- Language preference.

Use user-specific details to avoid generic output.

### 3. Smart AI Image Engine

Behavior:

- If the user uploads a photo, support an image-modification flow when implemented.
- If no photo is provided, read the story/memory text and generate an artwork from scratch through a text-to-image API.

Keep API-specific implementation isolated inside `backend/services/aiService.js`.

### 4. Secure Sharing

Each wish page should have:

- A unique slug URL.
- A user-defined secret access passcode.
- A lock screen before revealing the page.

Passcode examples:

- Recipient nickname.
- Special date.
- Shared secret word.

Security notes:

- Do not expose raw passcodes in frontend responses.
- Prefer hashing passcodes in the backend model when implemented.

## Backend Design Notes

Primary files:

- `backend/server.js`: Express app bootstrap.
- `backend/config/db.js`: MongoDB connection.
- `backend/models/WishPage.js`: Mongoose schema.
- `backend/routes/wishRoutes.js`: API endpoints.
- `backend/services/aiService.js`: Gemini and image API integration.

Likely endpoints:

- `POST /api/wishes`: create a wish page.
- `GET /api/wishes/:slug`: fetch public locked metadata or wish content after access validation.
- `POST /api/wishes/:slug/unlock`: validate passcode and return protected wish content.
- `POST /api/ai/generate-text`: generate AI text draft if implemented separately.
- `POST /api/ai/generate-image`: generate AI image if implemented separately.

Possible WishPage fields:

- `slug`
- `creatorName`
- `recipientName`
- `relationship`
- `occasion`
- `tone`
- `language`
- `memories`
- `insideJokes`
- `letter`
- `shayari`
- `images`
- `generatedArtworkUrl`
- `theme`
- `passcodeHash`
- `eventDate`
- `createdAt`
- `updatedAt`

## Frontend Design Notes

Primary pages:

- `LandingPage.jsx`: premium homepage and creation entry point.
- `WishViewPage.jsx`: locked/unlocked generated wish experience.

Primary components:

- `MultiStepForm.jsx`: collects wish inputs.
- `LockScreen.jsx`: secret passcode gate.
- `Countdown.jsx`: countdown to occasion or reveal moment.
- `ImageSlider.jsx`: memories/gallery display.

Experience goals:

- The first screen should feel like the actual product experience, not a plain marketing page.
- Use motion meaningfully for reveal, depth, and delight.
- Keep forms elegant, guided, and not overwhelming.
- Design should work beautifully on mobile.

## Environment Variables

Backend `.env` should eventually include:

```txt
PORT=5000
MONGODB_URI=
GEMINI_API_KEY=
IMAGE_API_KEY=
CLIENT_URL=http://localhost:5173
```

Do not commit real secrets.

## Phase Execution Rules

- Follow the fixed directory layout exactly.
- Wait for the user to provide each phase before implementing that phase.
- Keep changes focused on the current phase.
- Update this `design.md` when a phase makes an architectural decision that future phases must remember.
- Verify the app after implementation with relevant commands.
- For frontend phases, run the dev server and provide the local URL when feasible.

## Current Status

Phase 1 backend setup completed:
- Express server scaffolded with CORS, dotenv, JSON parsing, and health route.
- MongoDB connection helper added.
- `WishPage` Mongoose model added with secure `passcodeHash`, virtual `passcode`, `verifyPasscode()`, unique slug, target date, timeline stories, and AI-generated letter fields.

Phase 2 AI service completed:
- `backend/services/aiService.js` added with `generateCustomShayari(data)` using the official `@google/genai` `GoogleGenAI` client and `gemini-2.5-flash`.
- Gemini prompt is constrained to valid JSON containing `shayari` and `letterBody`, using user memories and inside jokes.
- `handleImageGeneration(storyText, imageBuffer, style)` added with simulated text-to-image and image-to-image routing until a real image provider is connected.

Phase 3 REST API completed:
- `backend/routes/wishRoutes.js` added with `POST /api/wishes/create`, `POST /api/wishes/unlock/:slug`, and locked metadata `GET /api/wishes/:slug`.
- Multer memory upload support added for `images` and `storyImages`.
- Create route generates timeline AI image URLs, calls Gemini text generation, saves `WishPage`, and returns a share slug.
- Unlock route validates passcode using the model's hashed `verifyPasscode()` method before returning full wish data.

Phase 4 frontend source completed:
- React/Vite/Tailwind app scaffolded in `frontend/`.
- `LandingPage.jsx` added with Lenis smooth scrolling, Framer Motion hero/reveal animations, CTA sections, and before/after AI transformation preview.
- `ImageSlider.jsx` added as an interactive before/after slider.
- `MultiStepForm.jsx` added with glassmorphic multi-step onboarding for names, relationship, date, memories, image uploads, inside jokes, tone, and passcode.
- Build/runtime verification is pending until frontend dependencies are installed.

Phase 5 recipient experience source completed:
- `App.jsx` now routes `/` to the landing page and any `/:slug` path to the recipient wish view.
- `LockScreen.jsx` added with a minimalist passcode gate and unlock callback.
- `Countdown.jsx` added with live days/hours/minutes/seconds countdown.
- `WishViewPage.jsx` added with locked metadata loading, passcode unlock API call, demo fallback, scroll-reveal timeline, and interactive digital envelope revealing Shayari and letter text.
- Build/runtime verification is pending until frontend dependencies are installed.

Post-phase completion wiring:
- `MultiStepForm.jsx` now submits to `POST /api/wishes/create` with `FormData`, story images, timeline stories, inside jokes, and passcode.
- Backend stores uploaded original images under `backend/uploads/memories/` for local development and serves them through `/uploads/memories/...`.
- MongoDB stores image URLs/paths, not image binary data.
- `aiService.js` includes a local fallback letter when `GEMINI_API_KEY` is missing, so non-AI plumbing can be tested before real keys are added.
- `App.jsx` supports generated share URLs like `/wish/:slug`.

Localization update:
- Landing page header now has an English/Hindi selector, defaulting to English.
- Selected language is passed into `MultiStepForm.jsx` and then submitted to the backend as `language`.
- Form labels, static text, dropdown display labels, validation messages, and success state update for Hindi.
- Memories upload step includes the AI artwork helper note for users with no photos.
- `aiService.js` switches Gemini instructions between English/Hinglish output and pure Devanagari Hindi output while preserving strict `{ shayari, letterBody }` JSON.

Cinematic recipient intro update:
- `WishViewPage.jsx` uses GSAP and canvas-confetti for a grand unlock sequence.
- Balloons are proper glossy inline SVGs with knots and strings, spawned continuously in batches during the intro and animated with slow 8-12 second organic drift.
- Fireworks now run as a multi-burst 10-second celebration loop.
- Intro typography transitions from the generic secret timeline title into dynamic occasion text such as `Happy Birthday Ashish` with a glowing slogan card.
- Backend now persists `occasion` on `WishPage` so generated pages can render occasion-aware celebration titles.

Native fireworks engine update:
- Replaced paper-confetti-style intro fireworks with a full-screen HTML5 canvas physics engine.
- Rockets launch from the bottom with glowing trails, explode at peak height, and emit 80-100 gravity/friction sparks in a 360-degree burst.
- At 8 seconds, four high-velocity finale rockets launch from the viewport corners and collide/explode at screen center.
- Final typography reveal now follows the central finale explosion.

<!-- /////////////////////////phases of implementation////////// -->

.

🗺️ Phase-Wise Implementation Blueprint (स्टेप-बाय-स्टेप कोडिंग प्लान)
🏗️ Phase 1: Project Setup, Database Models, & Secure Sharing Logic
Goal: Initialize Node.js + Express + MongoDB backend and define the structure, including the password protection schema.

Task 1.1: Setup Express server with CORS, dotenv, and MongoDB connection.

Task 1.2: Design the WishPage MongoDB Schema to store: creatorName, celebrantName, relationshipType, targetDate, passcode (for authentication/unlocking), uniqueSlug, timelineStories (Array of story text + AI image URLs), and aiGeneratedLetter.

🤖 Agent Prompt for Phase 1:
"Act as a backend developer. Initialize a Node.js Express project with MongoDB. Create a Mongoose schema for WishPage. The schema must include fields for a uniqueSlug (string), a hashed or plain passcode (for unlocking the wish page), targetDate (for countdown), an array for timelineStories (containing text, original image URL, and AI-generated image URL), and an object for aiGeneratedLetter (containing shayari and body text). Provide the complete code for server.js, db.js, and WishPage.js model."

🧠 Phase 2: AI Core Service (Gemini SDK & Image API Wrapper)
Goal: Implement the logic to call Gemini for unique Shayari and handle text-to-image/image-to-image generation.

Task 2.1: Integrate the official @google/genai SDK using GoogleGenAI and process.env.GEMINI_API_KEY. Craft a strict system instruction forcing Gemini to output JSON with custom, non-cliché poetry using the user's specific inside jokes.

Task 2.2: Create the image engine logic that checks if a user uploaded an image or just wrote text, routing it to the appropriate AI Image API.

🤖 Agent Prompt for Phase 2:
"Act as an AI Integration Engineer. Write a backend service aiService.js using the official @google/genai SDK. Create an async function generateCustomShayari(data) that prompts gemini-2.5-flash with system instructions to return a valid JSON containing 'shayari' (in beautiful Hinglish with \n) and 'letterBody'. Ensure it integrates specific user inputs like inside jokes. Also, write a helper function handleImageGeneration(storyText, imageBuffer, style) that simulates a Text-to-Image API (like Hugging Face inference) when no image buffer is present, returning a generated image URL."

💻 Phase 3: Express REST API Routes & Upload Handler
Goal: Create APIs to build the page, verify the password, and serve the content.

Task 3.1: POST /api/wishes/create -> Process the multi-step form data, trigger AI services, and save to DB.

Task 3.2: POST /api/wishes/unlock/:slug -> Accepts the passcode from the girlfriend/recipient, verifies it against the DB, and if correct, returns the unlocked wish page data.

🤖 Agent Prompt for Phase 3:
"Act as a Backend Route Engineer. Write the Express API routes in wishRoutes.js. Create a POST /api/wishes/create endpoint that uses Multer to handle text and image data, calls the functions in aiService.js, and saves the page with a unique slug and passcode. Create a POST /api/wishes/unlock/:slug endpoint that verifies the recipient's password input. If the password matches, return the full wish data; otherwise, return a 401 Unauthorized error."

🎨 Phase 4: Frontend Landing Page & Premium Onboarding (Inspired by motionsites.ai)
Goal: Build the stunning homepage with fluid animations and the multi-step creation form.

Task 4.1: Build a high-end, smooth-scrolling Home/Landing page using Tailwind CSS, Lenis, and Framer Motion. Include a before/after image slider showing AI transformation.

Task 4.2: Create a clean multi-step stepper form for the creator to input dates, upload images, write memories, and set the secret unlock passcode.

🤖 Agent Prompt for Phase 4:
"Act as an elite Frontend Developer. Create a React component for the Landing Page using Tailwind CSS and Framer Motion, taking inspiration from motionsites.ai. Include a smooth entry hero section, an interactive 'Before/After' image transformation slider, and a beautiful call-to-action button that opens a multi-step form. The form must collect names, relationship types, dates, meeting stories, and a secret passcode for security. Ensure all fields are styled elegantly with a modern glassmorphic look."

🔓 Phase 5: The Passcode Lock Screen & 3D Animated Wish Page
Goal: Build the final recipient experience—the unlock lockbox and the actual 3D timeline.

Task 5.1: Build a minimalist, beautiful password entry page at /:slug.

Task 5.2: Upon correct password, load the Wish Page with a countdown timer, a vertical scroll-driven animated timeline (ScrollTrigger style), and a digital interactive letter that reveals the unique Gemini Shayari.

🤖 Agent Prompt for Phase 5:
\*"Act as a Creative UI Engineer. Build two React components for the recipient's view:

LockScreen.jsx: A beautiful screen displaying 'Ashish has sent you a secret surprise. Enter your special password to unlock.' with an input box.

WishViewPage.jsx: The unlocked page containing a live countdown timer, an elegant scrolling timeline for stories and AI images using fluid fade-in animations, and a stylized digital envelope that clicks open to reveal the personalized Gemini Shayari. Use Tailwind CSS and Framer Motion."\*

💡 How to Execute This Now:
आप एक-एक करके इन फेजेस के प्रॉम्प्ट्स (जैसे पहले Phase 1) को अपने कोड एजेंट (Codex/Antigravity) में पेस्ट करते जाइए। एक फेज का कोड मिलने और वेरीफाई होने के बाद ही दूसरे फेज का प्रॉम्प्ट दें। यह तरीका आपके एजेंट को बिना किसी एरर के पूरा प्रोजेक्ट स्क्रैच से एंड तक बनाने में मदद करेगा!
