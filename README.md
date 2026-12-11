# Still He Moves

A home for first-hand testimonies of what God did. Read one, then write yours.

Built with Next.js, Firebase Firestore (free Spark plan) and the "Sunday Light" design from Figma. Mobile first, light on data, with link previews and Status images made for WhatsApp.

## What's in it

| Page | What it does |
| --- | --- |
| `/` | Home: hero, stats, testimony of the day, latest stories, how it works, prayer wall, the four parts, FAQ, Sunday email |
| `/stories` | Feed of published testimonies (search, kinds, “Pray for these today”) |
| `/stories/[slug]` | One story in four parts, Amen, share as image (1080×1920 for Status), WhatsApp, copy link |
| `/share` | Seven-step share flow. Drafts are saved on the phone, voice typing where the browser supports it, anonymous by default |
| `/prayer-wall` | Live card of recent prayers, a flame for every prayer today, requests with “I prayed” |
| `/how-we-check`, `/about`, `/privacy` | Trust pages |
| `/join`, `/join/profile`, `/welcome` | Join with Google, choose the name people see, first steps |
| `/profile`, `/notifications` | Your testimonies and requests with their review progress; who prayed and what went live |
| `/report` | Report a story or prayer request to the team |
| `/admin` | Team page: approve, edit or reject stories, show or hide prayer requests, withdraw stories, reports, sample entries, subscriber count |

Nothing a visitor sends appears on the site until someone on the team approves it.

## Going live (about 20 minutes, all free)

### 1. Database (Firebase)
1. Go to console.firebase.google.com and **Create a project** (Google Analytics can be off). Stay on the free **Spark** plan.
2. In the left menu open **Build → Firestore Database → Create database**. Choose a location close to Nigeria (for example `europe-west2`, London), and start in **production mode**.
3. Open the **Rules** tab, replace everything with the contents of [`firestore.rules`](firestore.rules), and press **Publish**. This blocks all access from browsers; only the website's server can read and write.
4. Open **Project settings (gear icon) → Service accounts → Generate new private key**. A JSON file downloads. Keep it secret: never paste it in a chat, a public place or the repository.

### 2. Hosting (Vercel)
1. Sign up at vercel.com with your GitHub account.
2. **Add New → Project**, choose this repository, and before pressing Deploy open **Environment Variables** and add:

| Name | Value |
| --- | --- |
| `FIREBASE_PROJECT_ID` | `project_id` from the JSON file |
| `FIREBASE_CLIENT_EMAIL` | `client_email` from the JSON file |
| `FIREBASE_PRIVATE_KEY` | `private_key` from the JSON file: everything between the quotes, starting `-----BEGIN PRIVATE KEY-----` |
| `ADMIN_PASSWORD` | a long password the two of you share, for `/admin` |
| `NEXT_PUBLIC_SITE_URL` | the site address, e.g. `https://still-he-moves.vercel.app` (change it when you buy a domain) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | optional, shown on the About page |
| `NEXT_PUBLIC_CONTACT_WHATSAPP` | optional, a number like `2348030000000` |

3. Press **Deploy**. Every later change merged into `main` deploys by itself.

Without the Firebase values the site still runs in **preview mode**: it shows the sample stories from the design with a "Sample" label, and nothing anyone sends is saved.

Why Vercel and not Firebase Hosting? This site renders pages on the server (for Google and WhatsApp previews), and Firebase's hosting for that, App Hosting, needs the paid Blaze plan with a card on file. Vercel's free plan runs it at no cost, and Firestore stays free on Spark. You can move hosting to Firebase App Hosting later without code changes.

### 3. Sign in with Google (accounts)
Reading and praying never need an account. Posting a testimony or a prayer request does, once this is switched on. Until these values are set, the site works as before without accounts.

1. In the Firebase console open **Build → Authentication → Get started → Sign-in method → Google → Enable**, pick a support email, and **Save**.
2. Still in Authentication, open **Settings → Authorized domains → Add domain** and add `still-he-moves.vercel.app` (and your own domain later).
3. Open **Project settings (gear icon) → General → Your apps → Add app → Web (</>)**. Give it any nickname, skip hosting, and press **Register app**. Firebase shows a `firebaseConfig` block.
4. In Vercel, add these environment variables from that block, then redeploy:

| Name | Value from `firebaseConfig` |
| --- | --- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | `apiKey` |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | `projectId` |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | `appId` |

These four values are safe to be public (they only identify the project). The private service-account key stays server-only as before.

#### Email sign-in link (free)
People can also join with their email: they type it, get a one-tap link, and are signed in. No password.
1. In Firebase open **Authentication → Sign-in method → Add new provider → Email/Password**. Turn on **Email link (passwordless sign-in)** and **Save**. (The plain email/password switch can stay off.)
2. The link comes back to `/join/email` on the address the person used, so that address must be in **Authentication → Settings → Authorized domains** (already true for `still-he-moves.vercel.app`; add your own domain when it goes live).
3. Optional: in **Authentication → Templates → Email address sign-in**, set the sender name to Still He Moves.

#### Phone code by text message (off until switched on)
The phone screens are built but hidden, because Firebase sends texts only on the paid Blaze plan and charges per message. To switch on:
1. Upgrade the Firebase project to **Blaze**, and set a budget alert in Google Cloud billing.
2. In Firebase open **Authentication → Sign-in method → Phone → Enable**. Under **Settings → SMS region policy**, allow only the countries you need, to block text-message fraud.
3. In Vercel add `NEXT_PUBLIC_AUTH_PHONE` = `1` and redeploy. Phone then becomes the first choice on /join, with email and Google below it.

### 4. Sample entries for testing
In `/admin → Sample entries` you can load six testimonies and six prayer requests to see the site full. Each one shows a "Sample" tag and never counts towards the home page numbers. Press **Remove all samples** before you tell people about the site.

### 5. Domain (later, about $10 a year)
When the name is final, buy the domain and add it in Vercel under **Settings → Domains**, then update `NEXT_PUBLIC_SITE_URL`.

## Photos
The design's photos go in `public/photos/` as JPGs (about 1600 px wide, under 300 KB each). Until they're there, soft sky-blue blocks stand in.

| File | Where it shows |
| --- | --- |
| `worship.jpg` | Home hero |
| `envelope.jpg` | Testimony of the day |
| `bedside-prayer.jpg` | Home prayer wall section |

Only use photos you have the right to use.

## Changing the name
The name lives in one place: [`lib/site.ts`](lib/site.ts) (and `public/manifest.webmanifest`).

## Working on it
```bash
npm install
cp .env.example .env.local   # fill in values, or leave empty for preview mode
# or, with Java installed, run against the local Firestore emulator:
# npx firebase-tools emulators:start --only firestore --project demo-testimony
# FIRESTORE_EMULATOR_HOST=127.0.0.1:8080 npm run dev
npm run dev                  # http://localhost:3000
```
