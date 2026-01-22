# PlanYourDates 💕

**Create and share beautiful date itineraries. No signup required!**

Built for Start-Up Studio assignment.

![Made with React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)
![Firebase](https://img.shields.io/badge/Firebase-Firestore-FFCA28?style=flat&logo=firebase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat&logo=tailwind-css)

---

## ✨ Features

- 📅 **Timeline Builder** - Create detailed itineraries with activities, times, and locations
- 💰 **Budget Tracking** - Set estimated costs for each activity
- 🔗 **Shareable Links** - Each date gets a unique link you can share with anyone
- ⏱️ **Countdown Timer** - See how many days until your date
- 📱 **Mobile Friendly** - Works great on all devices
- ✨ **No Auth Required** - Start creating immediately, no account needed

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Firebase project set up

### Installation

1. Install dependencies
```bash
npm install
```

2. Set up environment variables

Create a `.env` file with your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123:web:abc
```

3. Deploy Firestore security rules

```bash
firebase deploy --only firestore:rules
```

4. Run development server

```bash
npm run dev
```

5. Build for production

```bash
npm run build
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Add environment variables in project settings
5. Deploy!

Your app will be live at: `https://your-app.vercel.app`

### Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. New site from Git
4. Add environment variables in site settings
5. Deploy!

## 💡 How It Works

1. **Create** - Build your date itinerary with activities, times, and locations
2. **Share** - Get a unique shareable link (e.g., `/date/aB3dE5fG7hJ9`)
3. **Collaborate** - Anyone with the link can view and edit
4. **Enjoy** - Check off activities as you complete your date!

## 🏗️ Tech Stack

- **Frontend:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **Database:** Firebase Firestore
- **Routing:** React Router v7
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **ID Generation:** nanoid
- **Date Utilities:** date-fns

## 📁 Project Structure

```
planyourdates/
├── src/
│   ├── components/
│   │   ├── features/      # ShareCard, Countdown
│   │   ├── itinerary/     # ActivityCard, ActivityForm
│   │   └── layout/        # Navbar
│   ├── context/           # ItineraryContext (state management)
│   ├── pages/             # LandingPage, CreateItinerary, MyDates, ItineraryDetail
│   ├── services/          # Firebase configuration
│   └── utils/             # Date utilities
├── firestore.rules        # Security rules
├── firebase.json          # Firebase config
└── package.json
```

## 🔐 Security

- Firestore rules allow public read/write via shareable links
- No authentication required (by design for MVP)
- ShareIDs use nanoid (12 chars = ~87 billion combinations)
- Old itineraries auto-delete after 30 days to prevent spam

## 📦 Key Implementation Details

### Shareable Links
- Each itinerary gets a unique 12-character `shareId` (e.g., `aB3dE5fG7hJ9`)
- URLs follow pattern: `/date/{shareId}`
- Real-time sync via Firestore `onSnapshot` listeners
- Anyone can view/edit (Google Docs-style sharing)

### Local Storage
- "My Dates" feature uses browser localStorage
- Tracks created/viewed itineraries for easy access
- Persists across browser sessions
- Cleared when user clears browser data

### Data Model
```javascript
{
  id: string,              // Firestore doc ID
  shareId: string,         // Unique 12-char share ID
  title: string,
  date: timestamp,
  creatorName: string,     // Optional
  activities: [...],
  budget: {...},
  viewCount: number,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## 🎯 Assignment Requirements

✅ **Functionality** - Timeline builder, budget tracking, real-time collaboration
✅ **Not just a brochure** - Full CRUD operations, interactive features
✅ **Hosted with live URL** - Deploy to Vercel/Netlify
✅ **No auth/payments** - Shareable links provide access without accounts

## 🚧 Future Enhancements

- 🤖 AI activity suggestions (Anthropic Claude API)
- 📄 PDF export
- 🗺️ Map view of all locations
- 📋 Pre-built date templates
- 🔔 Reminders and notifications
- 👥 Optional user accounts for multi-device sync

## 🐛 Known Issues

- None currently! 🎉

## 📝 License

Built for educational purposes (Start-Up Studio assignment).

---

Made with ❤️ for planning the perfect date
