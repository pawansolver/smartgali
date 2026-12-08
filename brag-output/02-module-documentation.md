# SmartGali — Module-by-Module Technical & Functional Reference

All 12 core functional clusters verified across `smartgaliapi-main/src/modules/` and `flutter_app-main/lib/modules/`:

---

## Module Cluster 1: Authentication, Users & Location Hierarchy
- **Backend Modules:** `auth`, `user`, `userProfile`, `profile`, `user_address`, `user_devices`, `role`, `permission`, `location_master`
- **Flutter Screens:** Sign In (`screen-signin.png`), Registration, Profile, Address Picker
- **What It Does:** Handles email/mobile sign-up with OTP verification, JWT session lifecycle, device FCM token registration, saved flat/house addresses (`user_address`), and hierarchical Indian location normalization (`State -> District -> City -> Pincode -> Locality`) managed by admins (`admin/locations/import`).
- **Why Needed:** Every local shop, technician, society, and post in SmartGali relies on accurate pin/locality matching and verified account status (`is_active`, `is_deleted`, role checks).
- **Connections:** Feeds location context to `home`, `feed`, `business_profile`, `service_listing`, and `society_profile`.

## Module Cluster 2: Unified Home & Location Discovery Dashboard
- **Backend Modules:** `home`, `discover` (Flutter `discover_screen.dart`, `home_screen.dart`), `follow`
- **What It Does:** Aggregates nearby 135+ service categories, local active orders (`Out for Delivery` banner), monthly store offers, nearby businesses, resident's active society desk, upcoming events, and quick navigation tabs (`Home`, `Services`, `Shops`, `Society`, `Chats`).
- **Practical Example:** A resident opens the app in Khagaul, Patna (`GPS` auto-detected) and immediately sees live status of their ₹639 kirana order alongside a shortcut to book an electrician or open their society desk.

## Module Cluster 3: Local Business Storefronts & Orders
- **Backend Modules:** `business_category`, `business_profile`, `business_kyc`, `business_product`, `business_image`, `business_offer`, `business_order`, `business_review`, `business_analytics`, `business_lead`
- **Flutter Screens:** Nearby Shops (`screen-3-shops.jpg`), `directory_screen.dart`
- **What It Does:** Lets local merchants (Fashion, Electronics, Grocery, Furniture, Beauty, Footwear, Hardware, General) register a storefront, submit KYC documents (`business_kyc`, secured via `secureBusinessDocuments`), upload product catalogs & variants, launch percentage/promo offers (`business_offer`), accept home-delivery or store-pickup orders (`business_order`), track shop leads & analytics, and collect moderated customer reviews (`is_deleted` soft audit trail).
- **Practical Example:** A kirana owner creates a `50% OFF` store offer (`MONTLY1212`), receives a ₹639 order for delivery within their configured radius, and updates order status to `OUT FOR DELIVERY`.

## Module Cluster 4: Home Services Engine & 4-Digit Doorstep PIN
- **Backend Modules:** `service_category`, `service_config`, `service_provider_profile`, `service_listing`, `service_booking`, `service_review`, `society_service_access`
- **Flutter Screens:** Nearby Services (`screen-2-services.jpg`), `my_bookings_screen.dart`, `provider_dashboard_screen.dart`
- **What It Does:** Enables verified technicians and agencies (`service_provider_profile`) to configure service categories (Electrician, AC Maintenance, Hardware, Plumber), multi-tier packages, add-ons, working hours, lunch breaks, and daily slot limits (`service_config`). Bookings follow an explicit audited state machine:
  `pending` -> `accept` / `reject` -> `schedule` / `reschedule` -> `on-the-way` -> `start` (**requires 4-digit `doorstep_pin`**) -> `complete` -> `pay` (Razorpay or COD) / `refund`.
- **Practical Example:** A resident books `"Plumber repair Man"` for a 90-minute Leakage Pressure Test slot; before work begins at the flat door, the technician enters the resident's 4-digit Safety PIN in the app.

## Module Cluster 5: Society & RWA Governance Console
- **Backend Modules:** `society_profile`, `society_member`, `society_committee`, `society_announcement`, `society_poll`, `society_facility`, `society_document`, `resident_document`, `society_emergency_contact`
- **Flutter Screens:** Society Console (`screen-4-society.png`), `society_dashboard_screen.dart`, `announcements_screen.dart`, `documents_screen.dart`
- **What It Does:** Gives RWAs & Society Owners delegated control (`ROLE: COMMITTEE • SECURITY...`). Administrators manage committees, onboarding/delegation permissions (`society.policy.js`), RWA circulars, polls, club facilities, emergency contacts, and private/shared documents.

## Module Cluster 6: Gate Security, Guards, Shifts & Helpers
- **Backend Modules:** `society_gate`, `society_guard`, `society_shift`, `society_visitor`, `society_worker`, `society_security`
- **Flutter Screens:** Security Committee Desk (`screen-4-society.png`), `society_operations_screen.dart`
- **What It Does:** Digitizes physical gate registers: tracks multi-gate entries, real-time visitor & delivery approval workflows, domestic helper passes (`society_worker`), and guard duty rosters (`society_guard`, `society_shift`), scoped strictly by `societyAuth.middleware.js`.

## Module Cluster 7: Smart Society Parking & SLA Helpdesk
- **Backend Modules:** `society_parking`, `society_complaint`, `complaint_master` (`categories`, `sub-categories`, `location-types`), `super_admin_complaint`
- **Flutter Screens:** Parking Committee (`screen-parking.png`), `parking_screen.dart`
- **What It Does:**
  - **Parking:** Slot-level visual map (`All Slots`, `Areas`, `Vehicles`, `Visitor`, `Violations`) tracking Total, Available, Allocated, EV Fast, and Covered bays tied directly to flats (`Resident (tower-B - 402-B)`).
  - **Complaints:** Structured helpdesk with configurable complaint categories & sub-categories, staff assignment, and Super Admin escalation oversight.

## Module Cluster 8: Neighbourhood Social Feed & Post Composer
- **Backend Modules:** `feed`, `post`, `post_like`, `post_comment`, `post_share`, `saved_post`, `media_file`
- **Flutter Screens:** Your Neighbourhood Feed (`screen-feed.jpg`), Create Post (`screen-create-post.jpg`), `post_composer_screen.dart`
- **What It Does:** Provides a geo-fenced neighbourhood social feed supporting text, photo, and inline video posts (`video_player`), visibility scopes (`Public`, community), likes, comments, shares, and saved bookmarks (`saved_post`), backed by high-throughput load-tested indexes (`add_feed_post_indexes.js`).

## Module Cluster 9: Community Groups & Neighbourhood Events
- **Backend Modules:** `community`, `communityCategory`, `communityMember`, `community_announcement`, `community_document`, `community_join_request`, `community_media`, `community_poll`, `event`, `event_category`, `event_participant`, `event_invitation`
- **Flutter Screens:** Events (`screen-events.png`), `community_groups_screen.dart`, `community_detail_screen.dart`
- **What It Does:** Residents form interest clubs (e.g. Badminton Club, Gardening Club) with join requests, announcements, polls, galleries, and shared files; alongside public & society Events featuring category filters, Upcoming / Nearby / My RSVPs tabs, invitations, and participant tracking.

## Module Cluster 10: Real-Time Chat System & Voice Messaging
- **Backend Modules:** `chat`, `chat_participant`, `message`, `message_reaction`, `message_receipt`, `message_pin`, `message_deletion`, `outbox`, `notification`
- **Flutter Screens:** Messages (`screen-5-chats.png`), `chat_list_screen.dart`, `chat_window_screen.dart`, `camera_capture_screen.dart`, `message_actions_sheet.dart`
- **What It Does:** Full 1:1 and group messaging over Socket.IO with Redis adapter clustering, voice notes (`record` / `just_audio`), in-chat camera capture, emoji reactions, message pinning, soft/for-everyone deletion, read/delivered receipts, and offline FCM push alerts.

## Module Cluster 11: Sponsored Ads & Marketplace Promotions
- **Backend Modules:** `ad_banner`, `ad_campaign`, `ad_sponsored`
- **What It Does:** Structured campaign, banner, and sponsored listing engine powering featured local offers inside resident home feeds without breaking pin-based relevance.

## Module Cluster 12: Platform Governance, Audits & Observability
- **Backend Modules:** `admin_dashboard`, `analytics`, `audit_log`, `report`, `monitoring` (`/health/live`, `/health/ready`, `/metrics`)
- **What It Does:** Enables global Admins & Super Admins to audit platform changes (`audit_log`), review user moderation reports (`report`), verify KYC submissions, manage location hierarchies & complaint masters, and monitor DB/Redis/Queue health via Prometheus.
