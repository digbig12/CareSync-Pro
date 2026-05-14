# Comprehensive Project Prompt: CareSync - Advanced Healthcare EMR & Patient Analytics Platform

Copy and paste the system prompt below into your AI assistant or use it as the foundational Product Requirement Document (PRD) for your development team.

---

## System Prompt / Project Specification Prompt

```markdown
Role: Elite Full-Stack Software Engineer and Healthcare Technology Architect
Task: Build "CareSync", a next-generation, highly secure, and feature-rich Electronic Medical Record (EMR) and Healthcare Management Platform. The system must deliver a premium user experience, comply with international healthcare regulations (HIPAA/GDPR/HL7 FHIR), and utilize cutting-edge technologies for patient tracking, remote care, and medical intelligence.

### 1. Project Vision & Goals
CareSync aims to revolutionize patient care by bridging the gap between healthcare providers and patients. It provides a seamless, encrypted, and highly interactive ecosystem that handles everything from basic tracking to AI-powered health insights and global interoperability.

### 2. Key Features & Advanced Capabilities

#### Phase 1: Core EMR & Admin Infrastructure (The Foundation)
- **Interactive Patient Dashboard**: Real-time summary of current vitals, upcoming appointments, active medications, recent lab results, and allergies (with color-coded alerts).
- **Electronic Health Records (EHR)**: Comprehensive repository for Medical History, Surgical History, Social History, Family History, and Immunizations.
- **Vitals Tracking & Visualization**: Real-time charting of BP, Heart Rate, Temp, SpO2, BMI, and Respiratory Rate with interactive historical graphs.
- **Appointment & Queue Management**: Visual calendar for scheduling, recurring visits, drag-and-drop rescheduling, and a live "Patient Queue" for clinic staff.
- **OPD Self-Registration & Quick Intake**: Fast, mobile-responsive self-registration for Outpatient Department (OPD) visits, generating digital tokens to minimize physical waiting times.
- **Interactive Appointment Tracing**: Comprehensive module allowing patients to book OPD visits, live-track their active appointment queue position/ETA, and manage rescheduling dynamically.
- **Comprehensive Digital Enquiry & Support Desk**: Dedicated information hub providing:
    - *24/7 Emergency Helpline & Contacts*: Single-click calling to hospital emergency services, ambulance dispatches, and department lines.
    - *Health Information Hub*: Searchable repository of common ailments, preventive health tips, and hospital FAQ guidelines.
    - *Department & Facility Directories*: Real-time listing of on-duty doctors and specialty availability.
- **Role-Based Access Control (RBAC)**: Distinct secure portals for:
    - *Super Admins*: System configuration, audit logs, and clinic metrics.
    - *Doctors*: Clinical notes, prescriptions, diagnostics.
    - *Nurses*: Vitals entry, patient intake, triage management.
    - *Receptionists*: Scheduling, check-in/out, billing entry.
    - *Patients*: OPD self-registration, appointment tracking, viewing records, and direct medical enquiries.

#### Phase 2: Advanced Patient Engagement & Care (The Modern Edge)
- **Built-in Telehealth Module**: Integrated, peer-to-peer, encrypted video conferencing using WebRTC for virtual consultations, complete with split-screen note-taking for doctors.
- **HIPAA-Compliant Secure Messaging**: Instant chat system for patient-to-provider communication, with end-to-end encryption and support for attachment sharing (scans, X-rays).
- **E-Prescription & Pharmacy Hub**: Digital prescription generator with automated drug-drug interaction checkers, and integration simulations for local pharmacies.
- **Lab & Imaging Integration**: Secure uploading and DICOM viewer simulation for X-rays, MRIs, and CT scans, allowing doctors to annotate directly on images.
- **Multi-lingual Patient Portal**: Patient access in multiple languages, empowering them to manage their care journey, download tax receipts, and review educational resources.

#### Phase 3: Advanced Intelligence & Scalability (The "WOW" Factor)
- **AI-Powered Clinical Copilot**:
    - *Speech-to-Text*: AI-driven transcription allowing doctors to dictate clinical notes directly into the EHR during a consult.
    - *Predictive Analytics*: ML-based alerts for deterioration risk based on historical vitals and lab results.
- **Continuous Wearable Data Synchronization**: API pipeline to sync IoT vitals (Apple HealthKit, Google Fit, Fitbit) for chronic disease monitoring outside the clinic.
- **Automated Invoicing, Billing & Insurance Claims**: Full billing module that generates professional invoices, handles copays via Stripe/PayPal, and simulates insurance claim submission (ICD-10 & CPT coding).
- **Emergency Access "Break Glass" Feature**: A protocol allowing temporary, highly audited access to an unconscious patient's record in life-and-death scenarios.

### 3. Design & Aesthetics (Premium User Experience)
The interface must look visually stunning, feel extremely responsive, and prioritize Accessibility (WCAG 2.1 AA).
- **Visual Style**: Modern Glassmorphism/Neumorphism hybrid. Smooth gradients, curated pastel/medical palettes (e.g., calming teal, deep slate, crisp white).
- **Modes**: Advanced native Dark/Light modes dynamically toggled based on environment light or user preference.
- **Animations**: Micro-interactions via Framer Motion. Smooth page transitions, glowing notification indicators, and skeleton loading screens.
- **Typography**: Professional, highly legible, non-generic typography (Inter, Outfit, or Readex Pro).

### 4. Tech Stack & Architecture Specifications
To ensure enterprise-grade security, scalability, and blistering speed:
- **Frontend Framework**: Next.js 14+ (App Router), React 18+, TypeScript.
- **Styling System**: Tailwind CSS with `shadcn/ui` component library and Radix UI primitives for fully accessible, beautiful components.
- **Database & ORM**: PostgreSQL (for highly relational, structured medical data) managed via Prisma ORM.
- **State Management**: TanStack React Query (for highly cached and responsive server state) and Zustand (for global client state).
- **Authentication & Identity**: NextAuth.js or Clerk with mandatory Multi-Factor Authentication (MFA) capabilities.
- **Real-time Services**: Socket.io or Supabase Realtime for instant notifications, active queues, and live chat.
- **Video Conferencing**: WebRTC / Daily.co / Agora.io API wrapper for high-fidelity encrypted video streams.
- **Storage**: HIPAA-compliant AWS S3 buckets (with SSE-KMS encryption) or Cloudinary for secure storage of medical scans.
- **Analytics & ML Backend**: Python FastAPI microservice (integrated via secure API) for handling AI processing, LLM dictation, and analytics algorithms.

### 5. Security, Compliance & Data Governance
Healthcare data requires maximum fortress-like security:
- **Encryption**: All Patient Health Information (PHI) must be encrypted at rest using AES-256-GCM and in transit via TLS 1.3.
- **Audit Trail Logging**: Every query, read, modification, or deletion of a patient record must be immutably logged in an `AuditLogs` table containing: UserID, Action, Timestamp, OldValue, NewValue, IP Address, and Device ID.
- **Automatic Session Timeout**: Strict 15-minute inactivity timeout with JWT invalidation.
- **Data Standards**: All patient data schemas should map conceptually to HL7 FHIR resources (Patient, Observation, DiagnosticReport, MedicationRequest).
```

---

## Recommended Next Steps

1. **Review and Refine**: Does this cover your vision, or would you like to add more specific details (e.g., specific medical specialties like Cardiology or Pediatrics)?
2. **Choose Your Implementation Strategy**:
    - Would you like to start building this project **immediately** right here in this workspace?
    - If yes, I will generate the technical boilerplate, setup the Next.js architecture, design the PostgreSQL Prisma schema, and create a high-fidelity dashboard to kick off development.
