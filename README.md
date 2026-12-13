# SmartFit

SmartFit is an AI-assisted tailoring and menswear/womenswear boutique web app. It combines a React storefront with a small Express backend that uses Groq to generate bespoke body measurements and styling advice.

## Features

- Landing page with a 3D mannequin (`@react-three/fiber`)
- Measurement Lab: generates tailored measurements from height, weight, body type, and garment type
- Fit Lab: virtual mannequin preview, garment/fabric customization, and an AI style-advisor chat
- Design Studio: browse curated men's and women's garments
- Shopping cart with session persistence, protected checkout flow (demo payment)
- Email/password authentication with Firebase Auth
- Dark/light theme, page transitions, and particle/3D visuals

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite 7, React Router 7, Tailwind CSS 3 |
| UI / Motion | Framer Motion, Lucide icons, Three.js / React Three Fiber |
| AI UI | tsparticles |
| Auth | Firebase Authentication (Firestore client initialized) |
| Backend | Node.js, Express 5, Groq SDK |
| Tooling | ESLint, PostCSS, Autoprefixer, concurrently, nodemon |

## Project Structure

```
smartfit/
├── client/                 # React + Vite frontend
│   ├── public/             # Images and 3D assets (mannequin.glb)
│   └── src/
│       ├── components/     # Navbar, Hero3D, UI primitives
│       ├── context/        # Auth and Cart providers
│       ├── hooks/
│       ├── lib/            # Firebase client and utilities
│       └── pages/          # Home, Design, Measurement, FitLab, Cart, Checkout, About, Auth
├── server/                 # Express API
│   └── src/index.js        # Groq endpoints and health check
├── package.json            # Root scripts that run client + server together
└── .gitignore
```

## Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 7)
- npm
- A Groq API key from <https://console.groq.com>
- Optional: your own Firebase project for authentication

## Getting Started

Clone the repository, then from the project root run:

```bash
npm run dev
```

This single command installs the root, server, and client dependencies (via the `predev` script) and starts both apps:

- Client: <http://localhost:5173>
- Server: <http://localhost:5001>

The Vite dev server proxies `/api/*` to the Express server, so no CORS setup is needed locally.

### Environment Variables

Copy the example files and fill in your own values:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

`server/.env`:

```
GROQ_API_KEY=your_groq_api_key_here
PORT=5001
NODE_ENV=development
```

The client Firebase web configuration currently lives in `client/src/lib/firebase.js`. Firebase web API keys are public by design; secure your data with Firebase Security Rules.

> Never commit `.env` files or `serviceAccountKey.json`. They are already listed in `.gitignore`.

## Root Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Install all dependencies and run client + server together |
| `npm run install:all` | Install root, server, and client dependencies |
| `npm run build` | Build the client for production |
| `npm start` | Start the server in production mode |

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `POST` | `/api/measure` | Generate measurements from a client profile |
| `POST` | `/api/style-advice` | Chat with the AI style advisor |

### `POST /api/measure`

```json
{
  "heightFt": 5,
  "heightIn": 10,
  "weightLbs": 170,
  "bodyType": "Athletic",
  "clothingType": "coat"
}
```

### `POST /api/style-advice`

```json
{
  "messages": [{ "role": "user", "content": "What shoes match a navy coat?" }],
  "context": {
    "garmentType": "coat",
    "fitType": "Slim",
    "fabricStyle": "Wool",
    "garmentColorName": "Navy",
    "measurements": { "chest": 40, "waist": 32 }
  }
}
```

## Deployment (Vercel)

The client deploys as a normal Vite static site. The Express server can run as a Vercel Function because Vercel supports Express with zero configuration.

1. Create one Vercel project with root directory `client` (framework: Vite, output: `dist`).
2. Create a second Vercel project with root directory `server` and add `GROQ_API_KEY` in its environment variables.
3. Proxy API calls from the client project to the server URL, or set a public API base URL for the two `fetch` calls in `MeasurementLab.jsx` and `FitLab.jsx`.
4. Add your Vercel domain to Firebase Console -> Authentication -> Authorized domains.

Note: the server's production-only block that calls `app.get("*")` is incompatible with Express 5 and must be removed or updated before deploying to Vercel.

## Security

- `.env` files and Firebase admin credentials are gitignored.
- The Firebase web config in `client/src/lib/firebase.js` is a public client key; protect your project with Firebase Security Rules.
- If any API key or service account key was ever committed or shared, rotate it.

## License

This project is provided for educational and personal use. Add a license if you plan to distribute it.
