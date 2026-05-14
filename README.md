# 🏥 CareSync Advanced Healthcare & Patient Analytics

CareSync is a modern, next-generation Electronic Medical Record (EMR) platform that delivers an elite digital patient journey, featuring automated outpatient workflows, high-end visual dashboards, and a fully loaded healthcare directory.

---

## 🚀 Immediate Next Steps (Running Locally)

Since the code files have been successfully constructed directly in your workspace, follow these two simple commands inside your project directory to boot up the dashboard:

### 1. Install System Dependencies
Open your terminal inside the `project 2` directory and execute:
```bash
npm install
```

### 2. Initialize Database (Prisma)
Generate the local SQLite Prisma Client:
```bash
npx prisma generate
```
*(Optional: If you wish to sync data immediately, you can push the schema using `npx prisma db push`)*

### 3. Launch the Development Dashboard
Run the local compilation server:
```bash
npm run dev
```
Open your browser to **[http://localhost:3000](http://localhost:3000)** to experience CareSync!

---

## 🌟 Implemented Features & Architecture

### 1. High-End Visual Aesthetics
- Fully custom Tailwind design utilizing deep-slate and hospital-teal variations.
- Dedicated utility classes for **Glassmorphism** backgrounds and soft gradient backdrops.
- Custom typography loading **Inter** and **Outfit** for professional readability.

### 2. Core Healthcare Modules Included:
- **🏠 High-Conversion Home & Digital Enquiry**: 
  - Quick links to core workflows.
  - Public **Enquiry & Emergency support desk** featuring direct-link contacts, emergency dispatcher numbers, dynamic OPD cabinets/department directories, and searchable health FAQ widgets.
- **📝 OPD Self-Registration (`/opd/register`)**:
  - Full intake form for patient details, triage criteria, and Specialty Clinics.
  - Interactive **Printable Token Ticket Generator** that automatically dispatches a custom token upon registration.
- **⏱️ Real-Time Appointment Tracer (`/opd/track`)**:
  - LocalStorage persistent parsing loads registered tokens instantly.
  - Dynamic **Queue Advancement Engine** showing "Serving now" and "Tokens ahead".
  - Elegant **Intake Stepper Timeline** depicting the state transition from Registration to consultation.

### 3. Enterprise Database Schemas (`/prisma/schema.prisma`)
- **Patient**: Holds verified demographics, timestamps, and relational links.
- **Appointment**: Stores OPD Token numbers, timestamps, and booking channels.
- **Vitals**: Structured for recording BP (Sys/Dia), heart rate, temperature, and oxygen saturation levels.
- **AuditLog**: HIPAA-compliant event logger recording actions, IPs, and resources.

---

*Developed with ❤️ for Next-Generation Healthcare Innovation.*
