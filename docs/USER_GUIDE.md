# CareSync Pro • Ecosystem Operations & User Guide

Welcome to the CareSync operational playbook. This document details how clinical, administrative, and technical users interact with the zero-trust ecosystem dashboard portals.

---

## 🔑 1. Authentication & Roll Access

| User Role | Clearance Level | Accessible Routes | Intended Personnel |
| :--- | :--- | :--- | :--- |
| **Super Admin** | LEVEL 4 (MAX) | `/admin/*`, `/iot/*`, `*` | IT Director, System Architects |
| **Doctor / Radiologist** | LEVEL 3 | `/doctor/*`, `/lab/*`, `/telehealth` | Physicians, MDs, Lab Techs |
| **Pharmacist** | LEVEL 2 | `/pharmacy/*` | Pharmacy Staff, Dispenser Techs |
| **Emergency Dispatcher** | LEVEL 3 | `/emergency/*` | 911 Dispatch, EMT Coordinators |
| **Finance Officer** | LEVEL 2 | `/billing/*` | Accounts Team, Insurance Clerks |

---

## 💻 2. Portal Walkthroughs

### 👨‍💻 2.1 Super Admin Dashboard (`/admin/dashboard`)
1.  **Login:** Authenticate as `SUPER_ADMIN` (Developer Override: `admin@caresync.in` / `admin123`).
2.  **Operations Map:** The central flowchart shows current OPD volume, available ICU beds, and telemetry inputs.
3.  **Cluster Analytics:** Review real-time Node health metrics (CPU load, API latency spikes, DB pooling).
4.  **Audit Ledger:** Immutable row logs capturing system-wide mutations sorted chronologically.

### 🩺 2.2 Clinical Hub (`/doctor/dashboard`)
1.  **OPD Queue:** Select active patients from the left-hand waiting list to populate the Electronic Health Record (EHR) view.
2.  **AI Dictation:** Click the **"Dictate"** mic icon to simulate NLP speech-to-text processing of physician notes.
3.  **Vitals Card:** Displays blood pressure alerts if values exceed standard thresholds (`>130 mmHg`).
4.  **Prescription Pad:** Add medications to the Digital e-Rx list and click "Add Medication" to bind them to the active EHR payload.

### 🔬 2.3 Radiology PACS Viewer (`/lab/dashboard`)
1.  **Dicom Viewer:** Use sliders in the sidebar to manipulate **Brightness**, **Contrast**, and **Zoom** parameters on active X-Ray scan matrices.
2.  **Neural AI Analysis:** Press **"Execute Neural Engine Scan"** to trigger simulated local computer-vision analytics looking for chest fractures or infiltrates.
3.  **Report Generator:** Click "Download PDF Report" once DICOM analysis completes for official records.

### 📦 2.4 Pharmacy Command (`/pharmacy/dashboard`)
1.  **Inventory Meter:** Real-time monitoring of key drug SKU stock levels (Amoxicillin, Paracetamol). Visual alerts fire for stock `<20%`.
2.  **Digital Verification:** Approve incoming digitized physician prescriptions. Clicking **"Approve Dispensation"** removes SKU volume from the database ledger.

### 🚑 2.5 Emergency 911 Dispatch (`/emergency/dashboard`)
1.  **Vector GPS Radar:** Observe live moving coordinates tracking ambulance fleet positions overlaid on the dark grid.
2.  **SOS Roster:** Alerts on incoming cardiac or trauma calls display with absolute triage levels. 
3.  **Unit Routing:** View calculated ETA paths for closest ambulances to specific SOS grid points.

---

## 🚀 3. Mobile App Launch Instructions

1.  **Navigate:** Change directory to `mobile_flutter/`.
2.  **Install Deps:** Execute `flutter pub get` via your terminal emulator.
3.  **Boot App:** Run `flutter run -d chrome` (for web preview) or `flutter run` for connected iOS/Android physical hardware devices.

---

## 🛠️ 4. Standard Diagnostics / FAQ

*   **"API Gatekeeper Cookie Mismatch"**
    *   *Cause:* Token expired or client time drifted out of edge-tolerance limit.
    *   *Fix:* Execute browser hard reload and re-authenticate at `/auth/login` to set fresh HttpOnly `caresync_session` tokens.
*   **"Prisma Database Connection Failure"**
    *   *Cause:* Docker cluster postgres instance not reachable.
    *   *Fix:* Verify connection string in `.env` matches your PostgreSQL credentials and test mapping via `npx prisma db push`.
