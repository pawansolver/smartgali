# SmartGali — Complete Video Storyboard (4 Episodes · 16:9 Full HD 1920x1080)

Visual Identity:
- **Canvas:** `1920x1080` (`16:9`), `24 fps`, H.264 MP4 (`yuv420p`)
- **Brand Palette:** Hero Dark `#060913` / Navy `#0F172A`, Logo Orange `#EA7C24`, Logo Green `#16A34A`, Crisp White `#FFFFFF`, Warm Neutral `#F8FAFC`
- **Motion & Polish:** Smooth zoom/pan camera movement across real Flutter screenshots & architectural UI cards, pulsing highlight callout boxes, chapter progress header pill, synced bottom-third subtitles, and soft ambient synth pad music (`-24 dB` under `en-IN-PrabhatNeural` narration).

---

## Episode 1 — Introduction, Platform Overview & User Roles (`Ep01`)
1. **Scene 1.1 — Brand Open & The Neighbourhood Problem**
   - Visual: Official SmartGali logo + tagline over dark skyline canvas (`skyline-backdrop.jpg`) transitioning to everyday neighbourhood scenes (`shop-discovery.jpg`, `home-services.jpg`).
   - Callouts: Fragmented WhatsApp groups · Paper gate logs · Unverified contacts.
2. **Scene 1.2 — What Is SmartGali?**
   - Visual: Hero dual-column live mobile ecosystem showcase + 5 core pillars card (`Retail`, `Services`, `Society`, `Feed`, `Real-Time Chat`).
3. **Scene 1.3 — Authentication, OTP & Device Security**
   - Visual: Real `Sign In` screen (`screen-signin.png`) with animated callout arrows pointing to Email/Mobile OTP, JWT refresh, `Continue as Guest`, Google/Apple, and Device FCM registration (`POST /api/v1/device/register`).
4. **Scene 1.4 — Home Dashboard & Location Context**
   - Visual: Real `Home` screen (`screen-1-home.jpg`) zoomed dynamically onto GPS location detection (`Khagaul, Patna`), live `"OUT FOR DELIVERY"` kirana order banner, SmartGali Care banner, and bottom navigation (`Home`, `Services`, `Shops`, `Society`, `Chats`).
5. **Scene 1.5 — Multi-Layer User Roles & Permissions**
   - Visual: Structured interactive Role Matrix graphic showing Global Roles (`Super Admin`, `Admin`, `Resident`, `Business Owner`, `Service Provider`, `Guest`) + Society-Scoped Roles (`Society Owner`, `Committee`, `Guard`, `Worker`).
6. **Scene 1.6 — Security Boundaries & Private KYC**
   - Visual: Backend security gate visual highlighting JWT active-user re-check (`auth.middleware.js`), `societyAuth.middleware.js` (`x-society-id` resolution), and protected private KYC folders (`/uploads/provider-documents`, `/uploads/business-documents`).

---

## Episode 2 — Local Business, Home Services & Residents Ecosystem (`Ep02`)
1. **Scene 2.1 — Location Master & Pin-Based Matching**
   - Visual: Location hierarchy funnel (`State -> District -> City -> Pincode -> Locality`) feeding local shops, technicians, and societies.
2. **Scene 2.2 — Local Business Directory & Storefronts**
   - Visual: Real `Shops` screen (`screen-3-shops.jpg`) with zoom focus on 8 business categories (`Fashion`, `Electronics`, `Grocery`, `Furniture`, `Beauty`, `Footwear`, `Hardware`, `General`), GPS radius filters, and `Open Now / Delivery / Pickup` pills.
3. **Scene 2.3 — Store Offers, Orders & Business Analytics**
   - Visual: Highlighted `"50% OFF · MONTLY1212"` monthly offer card + `"Pawan Kirana Store · ₹639 · OUT FOR DELIVERY"` + KYC verification & leads flow (`business_kyc`, `business_offer`, `business_order`, `business_analytics`).
4. **Scene 2.4 — Home Services Discovery & Package Config**
   - Visual: Real `Services` screen (`screen-2-services.jpg`) zoomed on service categories (`Electrician`, `Enterprise AC Maintenance`, `Hardware`), `"Plumber repair Man"` (`Leakage Pressure Test`, `Thread Seal Replacement`, `3 Tiers`, `90 mins`).
5. **Scene 2.5 — Service Booking Lifecycle & 4-Digit Doorstep PIN**
   - Visual: Animated 6-stage state machine (`Create Booking` -> `Accept` -> `Schedule` -> `On the Way` -> `4-Digit Safety PIN Start` -> `Complete & Pay / Refund`) grounded in `service_booking.routes.js`.
6. **Scene 2.6 — Razorpay & Flexible Checkout**
   - Visual: Payment gateway pipeline (`/razorpay/config` -> `/create-order` -> `/verify-payment` -> `/webhook`) alongside COD and Pay After Service options.
7. **Scene 2.7 — Events & Resident Bookmarks**
   - Visual: Real `Events` screen (`screen-events.png`) showing `Upcoming`, `Nearby`, `My RSVPs` tabs, category chips, participant counts, and `+ Create Event`.

---

## Episode 3 — Society Governance, Real-Time Chat, Feed & End-to-End Flow (`Ep03`)
1. **Scene 3.1 — Society Console & Committee Governance**
   - Visual: Real `Society` screen (`screen-4-society.png`) zoomed on `Security Committee Desk`, role pill `COMMITTEE • SECURITY`, and the Quick Actions grid (`Admin Console`, `Committees`, `Provider Access`).
2. **Scene 3.2 — Multi-Gate Security, Guards, Shifts & Helpers**
   - Visual: Gate guard scene (`gate-security.jpg`) paired with `Guards`, `Gates & Shifts`, `Visitors`, and domestic worker pass modules (`society_gate`, `society_guard`, `society_shift`, `society_visitor`, `society_worker`).
3. **Scene 3.3 — Visual Parking Committee & EV Bays**
   - Visual: Real `Parking Committee` screen (`screen-parking.png`) zoomed on `All Slots`, `Areas`, `Vehicles`, `Visitor`, `Violations` tabs, `Available/Allocated` KPI tiles, `EV Fast`, `Covered`, and `+ New Slot` action.
4. **Scene 3.4 — Complaints, Polls, Notices & Document Vault**
   - Visual: Society Operations breakdown showing SLA complaint categories (`complaint_master`), announcements (`society_announcement`), polls (`society_poll`), emergency contacts, and private/resident documents (`society_document`, `resident_document`).
5. **Scene 3.5 — Neighbourhood Social Feed & Post Composer**
   - Visual: Side-by-side real `Your neighbourhood Feed` (`screen-feed.jpg`) and `Create Post` (`screen-create-post.jpg`) highlighting inline video playback, `Public` visibility selector, photo/video uploaders, and Like/Comment/Save/Share actions.
6. **Scene 3.6 — Communities & Interest Groups**
   - Visual: Community courtyard visual (`society-community.jpg`) + `community_groups`, `community_poll`, `community_media`, and `community_join_request` workflow.
7. **Scene 3.7 — Real-Time Chat, Voice Notes & Outbox -> BullMQ -> FCM End-to-End**
   - Visual: Real `Messages` screen (`screen-5-chats.png`) alongside a crisp animated sequence diagram: `Sender` -> `MySQL TX (Message + Outbox)` -> `BullMQ Worker` -> `Redis Presence Check` -> `Socket.IO Broadcast` OR `FCM Push`.

---

## Episode 4 — Technical Architecture, Business Value & Conclusion (`Ep04`)
1. **Scene 4.1 — Complete End-to-End System Architecture**
   - Visual: Multi-tier architecture blueprint linking `Flutter Mobile App` + `Next.js Web/Admin` -> `Express /api/v1` + `Redis Rate Limiter` -> `Sequelize + MySQL` -> `BullMQ Workers` -> `Redis Adapter Socket.IO + Firebase Admin`.
2. **Scene 4.2 — Production Resilience, Health Checks & Metrics**
   - Visual: Ops panel highlighting graceful Redis single-instance fallback (`redis.js`), `/health/live`, `/health/ready`, Prometheus `/metrics` (`prom-client`), Swagger UI, and `audit_log`.
3. **Scene 4.3 — Concrete Benefits for Every Stakeholder**
   - Visual: 4-quadrant value showcase anchored strictly in verified modules:
     - **Residents:** One app, verified pros, 4-digit PIN safety.
     - **Local Shops:** Digital inventory, radius control, offers, analytics.
     - **Service Pros:** Structured packages, fixed slots, reliable payouts.
     - **RWAs:** Paperless gates, slot-level parking, SLA complaints, transparent polls.
4. **Scene 4.4 — Summary & Call to Action**
   - Visual: SmartGali skyline (`skyline-backdrop.jpg`) + Google Play (`com.nighwantech.smartgali`) + live scannable QR code (`smartgali-playstore-qr.png`) + *"Har Gali Smart, Har Pados Connected."*
