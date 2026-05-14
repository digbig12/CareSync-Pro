# CareSync Pro: Core RESTful API System Specifications

This document defines the enterprise JSON interface contracts. All payloads must include `Content-Type: application/json` and pass Bearer JWT verification for protected routes.

---

## 🔐 Authentication Node Gateway

### 1. Ingress Sign-In
* **Endpoint:** `POST /api/auth/login`
* **Access:** Public
* **Payload Specification:**
```json
{
  "email": "string (Institutional Email Format)",
  "password": "string (Minimum 8 Chars)"
}
```
* **Success Packet (200 OK):**
```json
{
  "success": true,
  "role": "SUPER_ADMIN | DOCTOR | PATIENT | LAB_TECH | PHARMACIST | EMERGENCY_OPERATOR",
  "message": "Login successful"
}
```
* **Header Output:** Sets HTTP-Only cookie `session` containing Web-Crypto Signed custom JWT.

### 2. Account Registration
* **Endpoint:** `POST /api/auth/register`
* **Access:** Public
* **Payload Specification:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "role": "PATIENT | DOCTOR | PHARMACIST | LAB_TECH | BILLING | EMERGENCY_OPERATOR"
}
```
* **Success Packet (201 Created):**
```json
{
  "message": "Registration Successful",
  "userId": "string (cuid hash)"
}
```

---

## 🧠 AI Co-Pilot Inference Endpoints

### 1. Real-time Biometric Triage Evaluator
* **Endpoint:** `POST /api/ai/diagnostics`
* **Access:** Clearence Level: Doctors, Nurses, Triage Operators
* **Payload Specification:**
```json
{
  "sys": 120,   // Systolic Blood Pressure (mmHg)
  "dia": 80,    // Diastolic Blood Pressure (mmHg)
  "hr": 72,     // Heart Rate (BPM)
  "temp": 36.8, // Core Temperature (Celsius)
  "spo2": 98    // Oxygen Saturation (%)
}
```
* **Response Packet (200 OK):**
```json
{
  "success": true,
  "timestamp": "ISO-8601 String",
  "evaluation": {
    "clinicalStabilityScore": 90, // Integer (0-100)
    "deteriorationRiskScore": 10, // Integer (0-100)
    "risksDetected": [
      "string list of detected anomalies"
    ],
    "triageCategory": "GREEN (STABLE) | YELLOW (OBSERVATION) | RED (CRITICAL)",
    "clinicalRecommendations": "string suggested urgent procedures",
    "aiConfidence": 94.6 // Float Percent
  }
}
```

### 2. Medical Note NLP Summarizer
* **Endpoint:** `POST /api/ai/summarize`
* **Access:** Clearence Level: All Internal Staff
* **Payload Specification:**
```json
{
  "text": "string long-form narrative medical notes"
}
```
* **Response Packet (200 OK):**
```json
{
  "success": true,
  "engine": "CareSync Medical-NLP-Base-v2",
  "summaryBullets": [
    "• Key Symptom Point 1",
    "• Ingress Diagnosis Indicator"
  ],
  "rawSummary": "string combined block text"
}
```

---

## 📊 Technical Standards
* **Rate Limiting:** Max 100 requests per 60 seconds per unique institutional IP address.
* **Response Structure:** All errors are guaranteed to include `{ "error": "Readable Error Description" }` with correct standard HTTP status flags (400, 401, 403, 404, 500).
