# CareSync Pro: Enterprise Architecture & Unified Modeling Diagrams

This document presents the technical layouts, entity relations, and infrastructure topologies powering the CareSync Pro ecosystem.

---

## 📊 1. Entity-Relationship Diagram (ERD)

Below is the relational map of the extended PostgreSQL data structures mapping user clearance to clinical activities.

```mermaid
erDiagram
    USER ||--o| DOCTOR : "maps profile"
    USER ||--o| PATIENT : "maps profile"
    
    PATIENT ||--o{ APPOINTMENT : "books"
    DOCTOR ||--o{ APPOINTMENT : "conducts"
    
    PATIENT ||--o{ VITALS : "records"
    PATIENT ||--o{ LABTEST : "undergoes"
    PATIENT ||--o{ PRESCRIPTION : "dispensed"
    PATIENT ||--o{ INVOICE : "debtor"
    
    DOCTOR ||--o{ PRESCRIPTION : "authorizes"
    
    AMBULANCE ||--o{ EMERGENCY_ALERT : "responds_to"
    
    USER {
        string id PK
        string email UK
        string passwordHash
        enum role
        timestamp createdAt
    }
    
    PATIENT {
        string id PK
        string userId FK
        string name
        datetime dob
        string bloodGroup
    }

    DOCTOR {
        string id PK
        string userId FK
        string specialty
        string licenseNumber UK
    }
    
    APPOINTMENT {
        string id PK
        int tokenNumber
        datetime date
        string status
        string patientId FK
        string doctorId FK
    }
    
    INVOICE {
        string id PK
        float amount
        float tax
        string status
        string insuranceStatus
        string patientId FK
    }
```

---

## ☁️ 2. High-Availability Infrastructure Topology

Renders the physical layout of traffic handling inside the Kubernetes cloud-native perimeter.

```mermaid
graph TD
    A[Public Web Internet] --> B[Cloud Provider NLB - Network LoadBalancer]
    B --> C[Kubernetes Nginx Ingress Controller]
    
    C --> D[Kubernetes Pod Replica 1]
    C --> E[Kubernetes Pod Replica 2]
    C --> F[Kubernetes Pod Replica 3]
    
    subgraph "Internal EKS Subnet Cluster"
        D
        E
        F
    end
    
    D & E & F --> G[Redis 7 Session/Cache Node]
    D & E & F --> H[PostgreSQL 15 Master Relational DB]
    D & E & F --> I[Object Storage Bucket - Imaging & PACS]
```

---

## 🔐 3. Zero-Trust Authentication Sequence

Sequence workflow showing JWT-signing directly using Edge-compatible Web-Crypto libraries without SaaS dependency.

```mermaid
sequenceDiagram
    actor User
    participant UI as Next.js Client Layer
    participant API as Next.js Server Route
    participant DB as PostgreSQL
    
    User->>UI: Enters email & password
    UI->>API: POST /api/auth/login
    API->>DB: Find user where email Matches
    DB-->>API: Return passwordHash & Role
    API->>API: Compute WebCrypto PBKDF2 verify
    alt Credentials Valid
        API->>API: Sign Custom JWT (HS-256)
        API-->>UI: Return 200 & Set HttpOnly session cookie
        UI->>User: Transition into Portal Dashboard
    else Credentials Invalid
        API-->>UI: Return 401 Unauthorized
        UI->>User: Display Alert "Credentials Invalid"
    end
```
