# VisualDesignJourney (Private Beta)

> **Current Status**: Private Beta v1.0.0
> **Access**: Invitation Only

**VisualDesignJourney** is a minimalist, curated workspace for professional designers. It is built to facilitate quiet collaboration and meaningful connections, stripping away the noise of likes, follows, and algorithmic feeds.

---

## 🏛 Philosophy

We believe in **"Quiet Software"**.
- **No Algorithms**: Discovery is based on activity signals, not dopamine loops.
- **No Metrics**: You won't find follower counts or "trending" badges here.
- **Editorial Growth**: The platform grows through trust and direct invites.

## ⚡️ Key Features

### 1. The "Vibe" System (Bauhaus Design)
A custom, CSS-only design system inspired by the International Typographic Style. 
- Swiss Grid layouts.
- Helvetica typography.
- Function over decoration.

### 2. Signal-Based Discovery
Instead of a global feed, we use a `SignalService` to detect meaningful activity:
- **Quiet Work**: Highlights designers who are updating portfolios but keeping to themselves.
- **conversations**: Anomalous activity in the messaging layer (anonymized) to show community pulse.

### 3. Editorial Monetization
Ads are implemented as "Sponsorships" – static, text-based, and non-intrusive. They respect the user's focus.

---

## 🛠 Technical Architecture

Built on a robust, classic MVC foundation for stability and ease of maintenance.

- **Stack**: Node.js, Express, SQLite (Sequelize ORM).
- **Real-time**: Socket.io for direct messaging.
- **Frontend**: EJS with Vanilla JS and `bauhaus.css`.

### Directory Structure
```
├── app/
│   ├── controllers/   # Business logic (Signal logging, Chat flow)
│   ├── models/        # Data schemas (DiscoverySignal, JobLead)
│   ├── services/      # Core services (SignalService, ChatService)
└── views/             # EJS Templates (Bauhaus implementation)
```

---

## ⚠️ A Note on Functionality

**VisualDesignJourney is currently in Private Beta.**

You may notice that certain views (specifically **Messaging** and **Member Profiles**) appear minimalist or "raw". 

**This is intentional.** 
We are deliberately avoiding over-designed social features until we gather sufficient behavioral data from our initial cohort. The UI will evolve based on how designers *actually* use the space, not how we *think* they should.

- **Messaging**: Pure text. No reactions, no threads yet.
- **Profiles**: Essential info only. No "About Me" essays.

---

## 🚀 Installation (Local)

1. **Clone the repository** (Private access only).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Setup Database**:
   ```bash
   # Seeds the database with curated "vibe" data (Designers, Jobs, Signals)
   node database/seeders/curated_seed.js
   ```
4. **Start the Server**:
   ```bash
   npm start
   ```
5. **Visit**: `http://localhost:3000`

---

## 🔒 License

Proprietary. All rights reserved.
*Designed for the quiet ones.*
