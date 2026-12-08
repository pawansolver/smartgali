# SmartGali — Complete Software Architecture & Project Analysis

> **Verification Scope:** Every module, integration, role, endpoint, and workflow documented below was verified directly from source code across:
> - Backend API: `C:\Users\pawan\Downloads\smartgaliapi-main\smartgaliapi-main` (`Node.js` + `Express` + `Sequelize` + `MySQL`)
> - Mobile App: `C:\Users\pawan\Downloads\flutter_app-main\flutter_app-main` (`Flutter` / `Dart` SDK `^3.12.2`)
> - Product & Enterprise Website: `c:\Users\pawan\Downloads\Smartgali_website` (`Next.js 16` + `React 19` + `TypeScript`)

---

## 1. Executive Summary

**SmartGali** (*"Har Gali Smart, Har Pados Connected"*) is a multi-tenant, geo-aware hyperlocal neighbourhood and residential society operating system built around a shared core API and database. It unifies five everyday neighbourhood domains inside a single verified platform:

1. **Hyperlocal Retail & Storefronts** — Pin-matched kirana, hardware, fashion, electronics, and local businesses with variants, offers, delivery/pickup orders, and two-layer KYC.
2. **Structured Home Services Marketplace** — Verified individual and agency service providers offering tiered packages, add-ons, slot capacity management, Razorpay/COD checkout, and a mandatory **4-digit Doorstep Safety PIN** verification.
3. **Society & RWA Operations** — Multi-gate security guard consoles, digital visitor & domestic helper passes, guard shift rosters, slot-level visual parking & violation tracking, SLA-tracked complaint helpdesk, announcements, polls, emergency contacts, and document vaults.
4. **Neighbourhood Social Feed, Communities & Events** — Geo-fenced posts (photos/videos, likes, comments, shares, bookmarks), topic/resident community groups with polls & media galleries, and local events with 1-tap RSVP tracking.
5. **Real-Time Communication & Push Infrastructure** — Multi-instance `Socket.IO` messaging (1:1, group, community, voice messages, typing/read receipts, message pins, reactions, deletions) backed by a transactional DB Outbox -> `BullMQ` -> `Redis` presence check -> `Firebase Cloud Messaging (FCM)` offline fallback.

---

## 2. Actual Technology Stack (Code-Verified)

| Layer | Technologies Used | Verified Implementation Details |
| :--- | :--- | :--- |
| **Mobile Client** | Flutter (Dart `^3.12.2`), `dio` (`^5.10.0`), `flutter_secure_storage`, `socket_io_client`, `firebase_messaging`, `geolocator` & `geocoding`, `camera`, `record` & `just_audio`, `video_player`, `image_picker`, `file_picker` | Structured under `lib/modules/` (`auth`, `home`, `feed`, `discover`, `bookings`, `chat`, `community`, `events`, `society`, `provider`, `directory`, `profile`, `settings`) and `lib/services/`. |
| **Backend Runtime & API** | Node.js (ES Modules), Express (`^4.18.2`), `joi` validation, `swagger-jsdoc` & `swagger-ui-express`, `multer` uploads, `morgan` logging | Bootstrapped in `src/app.js` and `src/server.js`. All business APIs mounted under `/api/v1/*` (`src/routes/index.js`). |
| **Primary Database** | MySQL (`mysql2 ^3.6.5`) via Sequelize ORM (`^6.35.1`) | Pool configuration with auto-reconnect, IST timezone (`+05:30`), Sequelize query timing hooks for Prometheus (`dbQueriesTotal`, `dbQueryDuration`). |
| **Caching, Presence & Clustering** | Redis (`ioredis ^5.11.1`) + `@socket.io/redis-adapter` | Powers rate-limit stores, real-time presence heartbeats (`PRESENCE_TTL_SECONDS`), and multi-instance Socket.IO fan-out with clean single-node fallback if Redis is disabled. |
| **Async Workers & Push** | `BullMQ (^6.1.0)` + Transactional Outbox + `firebase-admin (^13.10.0)` | Dedicated worker process (`src/workers/index.js`) consumes `chat-events` jobs after SQL commit, broadcasts over Socket.IO for online users, and dispatches FCM push to offline devices. |
| **Payments** | Razorpay + COD / Pay After Service | Dedicated Razorpay config, order creation, signature verification, and webhook handlers (`service_booking.routes.js`), alongside COD and online checkout options. |
| **Security & Observability** | `helmet`, `cors`, `xss`, `bcrypt`, `jsonwebtoken`, `express-rate-limit` + `rate-limit-redis`, `prom-client` | JWT Bearer auth with DB active-status re-check, dedicated Auth/OTP rate limiters, private KYC file gating (`secureKycFiles.middleware.js`), `/health/live`, `/health/ready`, and token-gated `/metrics`. |
| **Public Web Showcase** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion, WebGL2 | Multilingual (`EN` / `हिन्दी` / `Hinglish`) showcase at `Smartgali_website/` linking directly to Google Play (`com.nighwantech.smartgali`). |

---

## 3. Security, Authentication & Access Control Architecture

### 3.1 Authentication Lifecycle (`src/modules/auth/auth.routes.js`)
- **OTP-Verified Sign-Up & Password Flows:**
  - `POST /api/v1/auth/signup` (protected by `authSignupLimiter` & `authOtpSendLimiter`)
  - `POST /api/v1/auth/verify-email-otp`
  - `POST /api/v1/auth/create-password`
  - `POST /api/v1/auth/signin` (returns access & refresh JWTs)
  - `POST /api/v1/auth/forgot-password` -> `/verify-reset-otp` -> `/reset-password`
  - `POST /api/v1/auth/refresh-token` & `/logout`
  - Account deletion & profile management (`GET/PUT /profile`, `DELETE /account`).
- **Device Registration (`POST /api/v1/device/register`):** Binds user identity exclusively from verified `req.user.id` (never trusting client-supplied `userId`) to Android/iOS FCM tokens, supporting token rotation and single-device logout deactivation.

### 3.2 Multi-Layer Roles & Scoped Permissions
1. **Global Platform Roles (`auth.middleware.js` + `role` / `permission`):**
   - `super_admin` (`requireSuperAdmin` — exclusive platform configuration, location master CSV imports, complaint master categories).
   - `admin` (`requireGlobalAdmin` — operational onboarding, business verification, provider audits, moderation reports).
   - Standard Consumer / Partner Roles: `Resident`, `Local Business Owner`, `Service Provider` (individual & agency), `Guest`.
2. **Society-Scoped Context (`societyAuth.middleware.js` & `society.policy.js`):**
   - Resolves `societyId` via header (`x-society-id`), route params, or active `SocietyMember` lookup and calculates `effectiveRole`: **Society Owner**, **Committee Member**, **Security Guard**, **Resident**, **Worker**.
3. **Private Document Protection (`secureKycFiles.middleware.js`):**
   - `/uploads/provider-documents` and `/uploads/business-documents` are intercepted before static file serving and require authenticated JWT ownership or Global Admin authorization.

---

## 4. End-to-End Data Flows Across Repositories

1. **Discovery Flow:** User's GPS/saved address (`user_address`) resolves against `location_master` (State -> District -> City -> Pincode -> Locality) -> `feed`, `business_profile`, `service_listing`, and `society_profile` queries return pin-matched results.
2. **Home Service Pin Flow:** Resident checks `available-slots/:listingId` -> creates booking with packages/add-ons + optional Razorpay order -> Provider accepts/schedules -> Provider taps `on-the-way` -> Resident shares **4-digit `doorstep_pin`** -> Backend validates `startBookingSchema` (`^\d{4}$`) before transitioning job to `in_progress` -> `complete` -> settlement/review.
3. **Messaging & Offline Push Flow:** Sender posts message -> Sequelize transaction persists `message` + `outbox` row -> after `COMMIT`, `enqueueOutboxJob` pushes deduplicated job to `BullMQ` -> worker checks Redis presence -> online sockets receive Socket.IO event immediately; offline users receive FCM notification (unless muted).
