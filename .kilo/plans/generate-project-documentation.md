# Plan: Generate Complete Professional Documentation for SANAD Medical Platform

## 1. Pre-Execution Notes
- The documentation template PDF was unreadable by the system; proceed using standard professional documentation structure derived from the instructions.
- All information is extracted exclusively from source code. Any missing data will be explicitly marked "Not found in source code."
- Do not fabricate features, configurations, or external integrations not present in the codebase.

## 2. Documentation Structure

The final deliverable will be a single comprehensive markdown document (`DOCUMENTATION.md`) with the following sections:

### 2.1 Project Overview
- **Title:** SANAD Medical Platform
- **Description:** Multi-platform healthcare system specializing in Alzheimer's Disease, Down Syndrome, and Muscle Atrophy.
- **Components:** Static marketing website (HTML/Bootstrap), React web app, React Native mobile app, Node.js REST API backend, ESP32 IoT integration.
- **Related Files:** `index.html`, `react-app/`, `mobile-app/`, `server/`

### 2.2 Problem Statement
- Patients with chronic neurological conditions lack centralized access to specialist care, educational resources, community support, and remote monitoring.
- Families need guided navigation, appointment booking, and continuous medical support.
- Doctors need scheduling, patient management, and telemedicine capabilities.

### 2.3 Objectives
- Provide a unified platform for patients, doctors, and admins.
- Enable appointment booking and telemedicine via Jitsi.
- Offer AI-powered Arabic medical assistant with safety guardrails.
- Integrate IoT vital-sign monitoring via ESP32 (HR/SpO2).
- Deliver educational content (articles, videos, courses, tips).
- Support community interaction (posts, likes, comments).
- Provide a product store for medical/therapy supplies.
- Ensure multi-language support (Arabic/English) and dark mode.

### 2.4 Features
Reference actual implementations:

| Feature | Description | Related Files |
|---------|-------------|---------------|
| User Authentication | Register/Login with JWT, role-based (patient/doctor/admin), bcrypt hashing | `server/src/controllers/authController.js`, `server/src/middleware/auth.js` |
| Doctor Discovery | Filter doctors by specialty/province | `server/src/controllers/doctorController.js`, `server/src/routes/doctorRoutes.js` |
| Booking System | Create/update/cancel appointments (clinic/online), doctor-patient linking | `server/src/models/Booking.js`, `server/src/controllers/bookingController.js` |
| Admin Panel | User CRUD, booking management, content/products CRUD, featured doctors | `server/src/controllers/adminController.js`, `server/src/routes/adminRoutes.js` |
| AI Chatbot | Arabic medical chatbot via Groq/DeepSeek/OpenAI fallback, action detection for booking | `server/src/routes/chatRoutes.js` |
- Community Feed: Create posts, like, comment, categories (discussions/qa/stories)
- Educational Content: Articles, videos, tips, courses with views tracking
- Product Store: Product catalog with stock, discounts, categories
- Sensor Integration: Receive HR/SpO2 from ESP32, auto-discovery on LAN
- Video Sessions: Jitsi SDK integration for telemedicine
- Mobile Games: Puzzle, Memory, Matching, Balloon (patient engagement)
- Internationalization: i18next (ar/en), RTL support
- Theme System: Dark mode toggle persisted to localStorage

### 2.5 System Architecture
Provide high-level Mermaid diagram:

```mermaid
graph TB
    subgraph "Client Layer"
        A[Marketing Website<br/>HTML/Bootstrap]
        B[React Web App<br/>Vite + Tailwind + Redux]
        C[Mobile App<br/>Expo/React Native]
    end

    subgraph "API Layer"
        D[Express.js REST API]
    end

    subgraph "Data Layer"
        E[(MongoDB)]
        F[(Local Uploads)]
    end

    subgraph "External Services"
        G[Groq / DeepSeek / OpenAI]
        H[Jitsi Video SDK]
        I[ESP32 IoT Sensors]
    end

    A --> D
    B --> D
    C --> D
    D --> E
    D --> F
    D --> G
    B --> H
    D --> I
```

- **Notes:** The marketing website (`index.html`, `html/`) is largely static but references the API. The React and Mobile apps are the primary dynamic clients. The server connects to MongoDB and proxies AI and sensor requests.

### 2.6 Frontend Architecture
- **Marketing Site (HTML):** Bootstrap 5, jQuery, WOW.js, Owl Carousel, Tempus Dominus, Twenty Twenty. Located in root and `html/`.
  - Key pages: `index.html`, `html/about.html`, `html/service.html`, `html/price.html`, `html/team.html`, `html/testimonial.html`, `html/appointment.html`, `html/contact.html`, `html/doctor.html`, `html/settings.html`, `html/log_in.html`, `html/account.html`, `html/dashbord.html`, `html/shat.html`, `html/loin_dashbord.html`.
- **React Web App:** Vite + React 19 + TypeScript + Tailwind CSS v4 + Redux Toolkit + React Router v7 + i18next.
  - State: `src/store/slices/` (auth, admin, booking, doctors, posts, sensor, store).
  - Hooks: `src/hooks/` (useLogin, useRegister, useAppointments, useProfile, useDashboardOverview, useSettings, useCommunity, useCompleteProfile, useAppStore).
  - Validation: `src/validation/` using Yup schemas.
  - API Client: `src/services/apiClient.ts`.
  - Routing: Public pages, Dashboard nested routes, Admin sub-routes.
- **Mobile App (Expo):** Expo Router, React Native, NativeWind/Tailwind, Redux Toolkit, i18next.
  - Screens: `app/login.tsx`, `app/complete-profile.tsx`, `app/doctors.tsx`, `app/patients.tsx`, `app/schedule.tsx`, `app/session.tsx`, `app/shop.tsx`, `app/settings.tsx`, `app/academy.tsx`, `app/ai-chat.tsx`, `app/games/*`.
  - Tabs: `app/(tabs)/` (index, medical, explore, profile, appointments).

**Related Files:** `react-app/src/`, `mobile-app/app/`, `html/`, `index.html`, `js/main.js`

### 2.7 Backend Architecture
- **Framework:** Express.js
- **Database:** MongoDB via Mongoose (connection in `server/src/config/db.js`).
- **Authentication:** JWT (`jsonwebtoken`) with 30-day expiry; bcrypt for password hashing.
- **Security Middleware:** Helmet, CORS, express-rate-limit, express-validator.
- **File Uploads:** Multer (images only, JPG/PNG), stored in `uploads/`.
- **API Groups:**
  - `/api/auth` — register, login, profile CRUD
  - `/api/doctors` — public doctor listing and details
  - `/api/bookings` — create, list by user/doctor, update status, get doctor patients
  - `/api/products` — public product listing
  - `/api/upload` — image upload endpoint
  - `/api/admin` — user/content/product/booking management (admin only)
  - `/api/chat` — AI chatbot proxy (rate-limited)
  - `/api/posts` — community posts with likes/comments
  - `/api/sensor` — sensor readings, live proxy, ESP32 auto-discovery

**Related Files:** `server/src/app.js`, `server/src/server.js`, `server/src/config/db.js`, `server/src/middleware/auth.js`, `server/src/controllers/*`, `server/src/routes/*`

### 2.8 Database Design
Document collections and schemas:

#### Users (`users`)
- `name`, `email` (unique), `password`, `role` (patient/doctor/admin), `status` (active/inactive)
- `phone`, `governorate`, `city`, `address`, `profileImage`, `idCardImage`, `bio`
- `condition`, `conditionDetails`, `bloodGroup`, `height`, `weight`, `allergies`, `medications`, `emergencyContact`
- `specialty`, `nationalId`, `consultationPrice`, `isFeatured` (boolean, max 4), `schedule` (array of day/enabled/start/end)
- `timestamps`

**Related File:** `server/src/models/User.js`

#### Doctors (`doctors`)
- `userId` (ref User), `name`, `role` (default: Specialist), `specialty` (default: alzheimer), `province` (default: cairo), `image`, `available` (boolean), `consultationPrice`, `schedule`
- `timestamps`

**Related File:** `server/src/models/Doctor.js`

#### Bookings (`bookings`)
- `doctorId` (ref User), `doctorName`, `doctorSpecialty`, `doctorImage`
- `patientId` (ref User), `patientName`, `patientPhone`
- `time`, `date`, `sessionType` (clinic/online), `status` (pending/confirmed/cancelled)
- `timestamps`

**Related File:** `server/src/models/Booking.js`

#### Products (`products`)
- `name`, `price`, `category`, `stock`, `discount` (0-100), `image`, `description`
- `timestamps`

**Related File:** `server/src/models/Product.js`

#### Posts (`posts`)
- `author` (ref User), `content`, `image`, `tag` (default: Discussion), `category` (discussions/qa/stories)
- `likes` (array of ref User), `comments` (array of {user, text, createdAt})
- `timestamps`

**Related File:** `server/src/models/Post.js`

#### Content (`content`)
- `title`, `type` (article/video/tip/course), `description`, `url`, `image`, `author`, `category`, `duration`, `modules`, `instructor`, `views`
- `timestamps`

**Related File:** `server/src/models/Content.js`

#### Sensor Readings (`sensorreadings`)
- `user` (ref User), `hr`, `spo2`, `timestamp`
- `timestamps`

**Related File:** `server/src/models/SensorReading.js`

**ERD Diagram (Mermaid):**
```mermaid
erDiagram
    USER ||--o| DOCTOR : "has profile"
    USER ||--o{ BOOKING : "makes"
    USER ||--o{ POST : "authors"
    USER ||--o{ SENSORREADING : "owns"
    DOCTOR ||--o{ BOOKING : "receives"
    BOOKING }|--|| USER : "patient"
```

### 2.9 Authentication & Authorization
- **Flow:** Client submits email/password → `/api/auth/login` → server verifies bcrypt hash → returns JWT + user data (excluding password). Protected routes use `protect` middleware to extract Bearer token, verify JWT, attach `req.user`.
- **Role-Based Access:** `authorize(...roles)` middleware restricts routes (e.g., admin-only routes under `/api/admin`).
- **Account Suspension:** Inactive users cannot login (403 response).
- **Token Expiry:** 30 days.
- **Related Files:** `server/src/controllers/authController.js`, `server/src/middleware/auth.js`, `server/src/routes/authRoutes.js`

### 2.10 API Documentation
List all endpoints with method, path, access, and brief description.

| Method | Path | Access | Description |
|--------|------|--------|-------------|
| POST | `/api/auth/register` | Public | Register user (patient/doctor/admin) |
| POST | `/api/auth/login` | Public | Login, returns JWT |
| GET | `/api/auth/me` | Private | Get current user profile |
| PUT | `/api/auth/profile` | Private | Update user profile |
| GET | `/api/doctors` | Public | List doctors (filter by specialty, province) |
| GET | `/api/doctors/:id` | Public | Get doctor details |
| POST | `/api/bookings` | Private | Create booking |
| GET | `/api/bookings` | Private | List bookings for user/doctor |
| GET | `/api/bookings/patients` | Private (doctor) | Get unique patients for doctor |
| PATCH | `/api/bookings/:id` | Private | Update booking status |
| GET | `/api/products` | Public | List all products |
| POST | `/api/upload` | Private | Upload image (JPG/PNG) |
| GET | `/api/admin/users` | Private (admin) | List all users |
| PATCH | `/api/admin/users/:id/status` | Private (admin) | Toggle user active/inactive |
| DELETE | `/api/admin/users/:id` | Private (admin) | Delete user |
| GET | `/api/admin/bookings` | Private (admin) | List all bookings |
| PATCH | `/api/admin/bookings/:id/status` | Private (admin) | Update any booking status |
| GET | `/api/admin/content` | Private (admin) | List all content |
| POST | `/api/admin/content` | Private (admin) | Create content |
| DELETE | `/api/admin/content/:id` | Private (admin) | Delete content |
| PATCH | `/api/admin/doctors/:id/feature` | Private (admin) | Toggle featured doctor (max 4) |
| GET | `/api/admin/products` | Private (admin) | List all products |
| POST | `/api/admin/products` | Private (admin) | Create product |
| PATCH | `/api/admin/products/:id` | Private (admin) | Update product |
| DELETE | `/api/admin/products/:id` | Private (admin) | Delete product |
| POST | `/api/chat` | Public (rate-limited) | AI chatbot (Arabic medical assistant) |
| GET | `/api/posts` | Private | Get posts (filter by category) |
| POST | `/api/posts` | Private | Create post |
| PUT | `/api/posts/:id/like` | Private | Like/unlike post |
| POST | `/api/posts/:id/comment` | Private | Add comment |
| POST | `/api/sensor/readings` | Private | Save HR/SpO2 reading |
| GET | `/api/sensor/readings` | Private | Get last 50 readings |
| GET | `/api/sensor/live?ip=` | Private | Proxy live ESP32 data |
| GET | `/api/sensor/discover` | Private | Auto-discover ESP32 on LAN |
| GET | `/uploads/*` | Public | Static uploaded images |

**Related Files:** `server/src/routes/*`, `server/src/controllers/*`

### 2.11 Folder Structure
Provide tree of meaningful directories:

```
E:\sand1\legacy_project/
├── index.html                 # Marketing landing page
├── doctors.html               # Doctor listing (legacy)
├── LICENSE.txt
├── documentation_template.pdf
├── .kilo/
│   └── plans/
│       └── generate-project-documentation.md
├── code_photos/               # Documentation screenshots
├── css/                       # Compiled Bootstrap CSS
├── html/                      # Static HTML pages
│   ├── about.html
│   ├── abut_au.html
│   ├── account.html
│   ├── appointment.html
│   ├── contact.html
│   ├── dashbord.html          # Admin dashboard (legacy)
│   ├── doctor.html
│   ├── joining_code.html
│   ├── log_in.html
│   ├── loin_dashbord.html     # Login dashboard (legacy)
│   ├── price.html
│   ├── service.html
│   ├── settings.html
│   ├── shat.html              # Support chat (legacy)
│   ├── team.html
│   ├── testimonial.html
│   └── user.html
├── img/                       # Static images
├── js/
│   └── main.js                # jQuery interactions
├── lib/                       # Third-party JS/CSS libraries
├── react-app/                 # Modern React web application
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Route pages
│   │   ├── hooks/             # Custom React hooks
│   │   ├── store/             # Redux slices
│   │   ├── validation/        # Yup schemas
│   │   ├── services/          # API client
│   │   ├── types/             # TypeScript types
│   │   └── config.ts
│   ├── public/
│   ├── package.json
│   └── ...
├── mobile-app/                # React Native mobile app (Expo)
│   ├── app/                   # File-based routes
│   ├── components/
│   ├── hooks/
│   ├── constants/
│   ├── assets/
│   ├── package.json
│   └── ...
├── SANAD_website/             # Arduino/ESP32 firmware
│   └── SANAD_website.ino
├── scratch/                   # Development scratch files
│   ├── fix_bookings.js
│   ├── update_schedules.js
│   └── ...
├── scss/                      # Bootstrap SCSS source
├── server/                    # Node.js backend
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── doctorController.js
│   │   │   ├── bookingController.js
│   │   │   ├── productController.js
│   │   │   ├── postController.js
│   │   │   ├── adminController.js
│   │   │   └── sensorController.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Doctor.js
│   │   │   ├── Booking.js
│   │   │   ├── Product.js
│   │   │   ├── Post.js
│   │   │   ├── Content.js
│   │   │   └── SensorReading.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── doctorRoutes.js
│   │   │   ├── bookingRoutes.js
│   │   │   ├── productRoutes.js
│   │   │   ├── uploadRoutes.js
│   │   │   ├── adminRoutes.js
│   │   │   ├── chatRoutes.js
│   │   │   ├── postRoutes.js
│   │   │   └── sensorRoutes.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   └── utils/
│   │       ├── seeder.js
│   │       └── test-sync.js
│   ├── uploads/               # Uploaded images
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── ...
├── web_photos/                # Web app screenshots
└── ...
```

### 2.12 Core Components
- **React Components:**
  - `Navbar`, `Footer`, `HeroCarousel`, `Banner`, `About`, `Services`, `AppointmentSection`, `Offer`, `Pricing`, `Team`, `Testimonials`, `MedicalSummary`, `StoreSection`, `CommunitySection`, `ChatBot`, `Modal`, `ProductModal`, `SearchResultsModal`, `PageHeader`.
- **Mobile Screens:** Login, CompleteProfile, Doctors, Patients, Schedule, Session, Shop, Settings, Academy, AI Chat, Games.
- **Backend Controllers:** Auth, Doctor, Booking, Product, Post, Admin, Sensor.
- **Related Files:** `react-app/src/components/`, `react-app/src/pages/`, `mobile-app/app/`, `server/src/controllers/`

### 2.13 User Flows
Document key flows with Mermaid diagrams.

#### Registration & Onboarding
```mermaid
graph TD
    A[User lands on Home] --> B{Clicks Register}
    B --> C[Fill Name, Email, Password, Role]
    C --> D[Submit to /api/auth/register]
    D --> E{Success?}
    E -->|Yes| F[JWT returned, redirect to Complete Profile]
    E -->|No| G[Show error]
    F --> H[Fill phone, address, health details]
    H --> I[Update profile via /api/auth/profile]
```

#### Doctor Appointment Booking
```mermaid
graph TD
    A[Patient views Doctors] --> B[Filter by Specialty/Province]
    B --> C[Select Doctor]
    C --> D[Choose Date & Time]
    D --> E[Submit Booking]
    E --> F[/api/bookings POST]
    F --> G{Doctor accepts?}
    G -->|Yes| H[Status: Confirmed]
    G -->|No| I[Status: Pending/Cancelled]
    H --> J[Patient & Doctor notified]
```

#### Admin User Management
```mermaid
graph TD
    A[Admin logs in] --> B[Dashboard Overview]
    B --> C[Navigate to Users]
    C --> D[View all users]
    D --> E{Toggle Status}
    E --> F[User becomes Active/Inactive]
    D --> G[Delete User]
```

#### AI Chat Interaction
```mermaid
graph TD
    A[User opens chat] --> B[Send message]
    B --> C[Send to /api/chat]
    C --> D[Server calls Groq/DeepSeek/OpenAI]
    D --> E{Response contains [ACTION:BOOK_DOCTOR]?}
    E -->|Yes| F[Trigger booking flow]
    E -->|No| G[Display Arabic response with disclaimer]
```

#### IoT Sensor Flow
```mermaid
graph TD
    A[ESP32 powered on] --> B[Auto-discover via /api/sensor/discover]
    B --> C[Server scans LAN 192.168.x.0/24]
    C --> D{Device found?}
    D -->|Yes| E[Return IP to client]
    E --> F[Client polls /api/sensor/live?ip=...]
    F --> G[Display HR/SpO2 on dashboard]
    G --> H[User data saved to MongoDB]
```

**Related Files:** `react-app/src/pages/`, `react-app/src/hooks/`, `server/src/controllers/`, `server/src/routes/`

### 2.14 Business Logic
- **Booking Lifecycle:** Pending → Confirmed/Cancelled. Doctors can update status for their bookings. Admins can update any booking status.
- **Featured Doctors:** Admin can pin up to 4 doctors to homepage (`isFeatured` flag). Implementation enforces max 4 count.
- **Doctor Sync:** Updating a doctor user profile automatically syncs to the `Doctor` discovery collection via upsert.
- **AI Chat Safety:** System prompt enforces Arabic-only, empathetic tone, no diagnoses, mandatory disclaimer, and booking action tag parsing.
- **Sensor Rate Limiting:** Readings limited to last 50 per user query. Discovery scans LAN in 40-IP chunks to avoid socket exhaustion.
- **Content Views:** Educational content tracks view count (`views` field with default 0).
- **Product Discounts:** Stored as percentage (0-100), applied to pricing display.
- **Community Engagement:** Posts support likes (toggle) and threaded comments with author population.

**Related Files:** `server/src/controllers/bookingController.js`, `server/src/controllers/adminController.js`, `server/src/controllers/authController.js`, `server/src/controllers/sensorController.js`, `server/src/routes/chatRoutes.js`

### 2.15 Technologies Used

| Layer | Technology | Version/Notes |
|-------|------------|---------------|
| Frontend (Marketing) | HTML5, Bootstrap 5, jQuery, WOW.js, Owl Carousel | CDN + local assets |
| Frontend (Web) | React 19, TypeScript, Vite, Tailwind CSS v4, Redux Toolkit, React Router v7 | `react-app/` |
| Frontend (Mobile) | React Native, Expo, Expo Router, NativeWind, Redux Toolkit | `mobile-app/` |
| Backend | Node.js, Express.js | `server/` |
| Database | MongoDB, Mongoose | v8+ |
| Auth | JWT (jsonwebtoken), bcrypt | 30-day expiry |
| AI/ML | Groq (Llama 3.3), DeepSeek, OpenAI (GPT-4o-mini) | Fallback chain |
| Video | Jitsi Meet SDK (`@jitsi/react-sdk`) | React web only |
| IoT | ESP32, Axios | Sensor proxy |
| File Upload | Multer | JPG/PNG only |
| Validation | Yup (frontend), express-validator (backend) | - |
| i18n | i18next, react-i18next, i18next-browser-languagedetector | ar/en |
| UI Icons | Lucide React, React Icons, Font Awesome | - |
| Animation | Framer Motion | React only |
| Forms | Formik | React only |

### 2.16 Third-Party Services
- **Fonts:** Google Fonts (Jost, Open Sans, Plus Jakarta Sans)
- **Icons:** Font Awesome 5/6, Bootstrap Icons
- **AI Providers:** Groq API, DeepSeek API, OpenAI API (fallback chain)
- **Video Conferencing:** Jitsi Meet (embedded via React SDK)
- **Background Images:** Unsplash (login background)
- **Avatar Placeholder:** pravatar.cc (doctor settings preview)

**Notes:** All third-party services are referenced via client-side CDN or server-side API keys stored in `.env`. No other external SaaS integrations are present.

### 2.17 Deployment Process
- **Backend:**
  1. Set environment variables in `server/.env`.
  2. Run `npm install` in `server/`.
  3. Start with `npm start` (production) or `npm run dev` (development with nodemon).
  4. Ensure MongoDB connection string is reachable.
  5. Static uploads served from `server/uploads/`.
- **React Web App:**
  1. Run `npm install` in `react-app/`.
  2. Build with `npm run build`.
  3. Deploy `dist/` folder to static hosting (Vercel, Netlify, etc.).
- **Mobile App:**
  1. Run `npm install` in `mobile-app/`.
  2. Start with `npx expo start`.
  3. Build with EAS Build or Expo Go for testing.
- **Marketing Site:** Serve root `html/`, `css/`, `js/`, `lib/`, `img/` via any static web server (Nginx, Apache, Vercel).

**Related Files:** `server/package.json`, `react-app/package.json`, `mobile-app/package.json`, `server/src/server.js`

### 2.18 Installation Guide
- **Prerequisites:** Node.js, npm, MongoDB, Expo CLI (for mobile).
- **Backend:**
  ```bash
  cd server
  npm install
  cp .env.example .env   # Not found in source code — .env exists but is gitignored
  npm run dev
  ```
- **React App:**
  ```bash
  cd react-app
  npm install
  npm run dev
  ```
- **Mobile App:**
  ```bash
  cd mobile-app
  npm install
  npx expo start
  ```

### 2.19 Configuration
- **Backend Configuration:** Express app in `server/src/app.js` registers middleware (Helmet, CORS, Morgan, JSON body parser) and mounts all route groups. Static uploads exposed at `/uploads`.
- **React Configuration:** Vite config in `react-app/vite.config.js`. Tailwind config in `react-app/tailwind.config.js`. PostCSS in `react-app/postcss.config.js`.
- **Mobile Configuration:** Expo config in `mobile-app/app.json`. Tailwind in `mobile-app/tailwind.config.js`.
- **i18n:** `react-app/src/i18n.js` handles language detection and resources.

### 2.20 Environment Variables
Required for backend (`server/.env`):
- `MONGODB_URI` — MongoDB connection string
- `JWT_SECRET` — Secret for JWT signing
- `PORT` — Server port (default 5000)
- `NODE_ENV` — development/production
- `GROQ_API_KEY` — Groq AI provider key
- `DEEPSEEK_API_KEY` — DeepSeek AI provider key
- `OPENAI_API_KEY` — OpenAI fallback key

**Notes:** Actual values are absent from source code (gitignored). Frontend/mobile apps do not require environment variables for API base URL in the current codebase (may rely on relative proxy or hardcoded values not visible in provided snippets — check `src/config.ts` and `src/services/apiClient.ts` for exact base URL configuration).

### 2.21 Security Considerations
- **Authentication:** JWT stored client-side; no refresh token mechanism found in source code.
- **Password Security:** Bcrypt with salt rounds 10. Password excluded from API responses (`select('-password')`).
- **Input Validation:** express-validator on chat route; Yup schemas on frontend forms.
- **Rate Limiting:** Chat endpoint limited to 50 requests per 15 minutes per IP.
- **CORS:** Enabled globally (`app.use(cors())`) — in production should be restricted to specific origins.
- **Helmet:** Security headers enabled with `crossOriginResourcePolicy: false` to allow cross-origin image serving.
- **File Upload Restrictions:** Multer configured to accept only JPG/JPEG/PNG.
- **Role Authorization:** `authorize` middleware enforces admin-only access to management routes.
- **IoT Security:** Sensor discovery scans open HTTP endpoints on local LAN; no authentication on ESP32 device itself (relies on network isolation).
- **Missing/Not Found:** No HTTPS enforcement, no CSRF protection, no request sanitization beyond validation, no secrets management tooling, no audit logging.

### 2.22 Performance Optimizations
- **Frontend:**
  - Vite build for optimized code splitting.
  - Lazy loading via React Router.
  - Chart.js renders line chart with limited data points.
  - Owl Carousel configured with `smartSpeed`, `loop`, `autoplay`.
- **Backend:**
  - Sensor readings query limited to last 50 records.
  - MongoDB queries use lean/project where applicable (not seen in all controllers).
  - Static file serving for uploads via Express `static`.
  - LAN discovery scans in chunks (40 IPs) with Promise.all to prevent socket exhaustion.
- **Database:**
  - Indexes not explicitly defined in schemas (MongoDB defaults apply).
- **Missing:** No caching layer (Redis), no CDN configuration, no image optimization pipeline, no database query profiling.

### 2.23 Future Enhancements
Based on codebase gaps:
- Add refresh token rotation and secure HTTP-only cookie storage.
- Implement email/SMS notifications for booking confirmations.
- Extend AI chatbot to support English and additional medical specialties.
- Add end-to-end encryption for Jitsi video sessions.
- Implement offline sync for mobile app (AsyncStorage for cached bookings).
- Add payment gateway integration for product purchases and consultation fees.
- Add comprehensive unit and integration tests (no test framework found).
- Add Docker and CI/CD pipeline (not found in source code).
- Add role-specific dashboards for patients (EMR view, sensor history graphs).
- Implement doctor availability calendar with real-time conflict detection.
- Add push notifications (Expo Notifications).
- Add data export (PDF reports for doctors/admins).

### 2.24 Maintenance Notes
- **Dependency Updates:** Backend uses `express-rate-limit` v8.3.2, `mongoose` v8.0.0, `@google/generative-ai` v0.24.1 (listed but not currently imported in controllers). Periodic audits needed.
- **Legacy Code:** `html/` and `js/main.js` contain legacy static pages with some UI-only interactions (no real backend integration). These coexist with modern `react-app/`.
- **Scratch Files:** `server/fix_bookings.js`, `server/fix_phones.js`, `scratch/` contain one-off migration/debug scripts — do not deploy to production.
- **Arduino Firmware:** `SANAD_website/SANAD_website.ino` is IoT firmware; maintain separately with PlatformIO or Arduino IDE.
- **Database Migrations:** No migration framework found; schema changes require manual Mongoose model updates and potential data scripts.

---

## 3. Validation Checklist
Before finalizing documentation:
- [ ] All 24 required sections present.
- [ ] Terminology consistent (e.g., "psychiatrist" vs "doctor" — code uses both; clarify).
- [ ] All file paths accurate and readable on Windows (backslashes preserved).
- [ ] No fabricated features or environment values.
- [ ] All Mermaid diagrams use valid syntax.
- [ ] Notes section present in every section.
- [ ] Missing/unavailable information explicitly stated.

## 4. Implementation Steps
1. Read remaining key files: `react-app/src/services/apiClient.ts`, `react-app/src/config.ts`, `react-app/src/i18n.js`, `server/.env` (verify gitignored), `SANAD_website/SANAD_website.ino` (gather IoT details).
2. Write `DOCUMENTATION.md` in `E:\sand1\legacy_project\` following the structure above, converting each 2.x section into the final format with:
   - Title
   - Detailed Explanation
   - Related Files
   - Notes
3. Insert all Mermaid diagrams.
4. Run a final consistency check against the checklist.
