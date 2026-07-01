# KDECSF v1.0 — Technical Design Review Presentation

## Overview
This is an automated PowerPoint presentation generator for the **Kumbh Digital Ecosystem Cyber Security Framework (KDECSF v1.0)** — a comprehensive technical design review for a large-scale temporary digital deployment.

**30 Slides | 25 Sections | ~1.5 hour presentation**

## Framework Scope

### What KDECSF Governs
- **14 Digital Interventions**: Citizen-facing apps, admin portals, OT systems
- **Shared Infrastructure**: Cloud, network (7-VRF), servers, databases
- **Security Services**: SIEM, EDR, IAM/PAM, KMS, VAPT
- **Compliance**: CERT-In, DPDP Act 2023, ISO 27001:2022

### Architecture Highlights

#### 1. **CEI Classification** (Crowd Emergency Impact)
- **P0 CRITICAL**: Direct crowd safety failure (ICCC, CCTV, PA, IoT)
- **P1 IMPORTANT**: Significant operational impact (passes, apps, portals)
- **P2 STANDARD**: Standard operational systems (admin tools)

#### 2. **7-VRF Network Architecture**
Hardware-enforced isolation between domain classes:
```
VRF-CEI-POLICE      → Police command, ICCC (FIDO2 only)
VRF-CEI-CCTV        → Camera network (mTLS, SRTP)
VRF-PA-VMS          → PA system (isolated)
VRF-IOT-SENSOR      → Crowd sensors (Ed25519, ILFSM)
VRF-ADMIN-BACK      → Officer portals (TOTP)
VRF-CITIZEN-WIFI    → Public pilgrims (no path to production)
VRF-PROJECT-CLOUD   → Shared services (KMS, SIEM, IAM)
```

#### 3. **Foundational Principles** (7 Non-Negotiable)
1. **T-ZTA** — Transient Zero Trust Architecture
2. **Fail-Closed** — Default restrictive posture
3. **ILFSM** — Instant Local Fail-Safe Mode for IoT
4. **Defence-in-Depth** — 6 independent security layers
5. **Crowd-Safety Calibration** — Severity=5 = crowd failure pathway
6. **Data Minimisation** — DPDP Act compliance by design
7. **Supply Chain Security** — SBOM + CERT-In VAPT mandatory

## Key Technical Decisions

### Biometric Architecture
- **Zero Persistent Photo Storage**: Source images deleted within 60 seconds
- **Per-Record DEK Encryption**: One HSM key per biometric template
- **4 CBTR Partitions**: Purpose-isolated (Lost & Found, LE, Attendance, Restricted)
- **ISO 30107-3 PAD Testing**: Presentation attack detection mandatory

### AI Chatbot (5-Layer Defence)
1. Input length restriction
2. Pattern blocklist sanitization
3. OpenAPI schema validation
4. ML safety classifier (independent)
5. Output monitoring + human escalation

### Operational Technology
- **Drone C2**: AES-256-GCM per-flight keys via KMS
- **CCTV**: SRTP for all streams, mTLS camera authentication
- **IoT Sensors**: Ed25519 firmware signing, ILFSM fail-safe

### Governance Model
- **Authority-Designated Security Approver**: Strategic risk acceptance
- **Project CISO**: Operational security decisions
- **CERT-In Liaison Officer (CLO)**: Mandatory 6-hour incident reporting
- **Data Protection Officer (DPO)**: DPDP Act compliance

## Compliance Framework

### CERT-In Directions 2022
- Mandatory incident notification (6 hours)
- Log retention: 180-day WORM minimum
- VAPT by CERT-In empanelled auditors only
- CLO registration mandatory

### DPDP Act 2023
- Lawful basis for all data processing (consent or statutory)
- Data minimisation by design
- Cryptographic destruction mechanism for erasure
- Data Protection Board notification for breaches

### ISO 27001:2022
- Information security management system baseline
- CIS Benchmark Level 2 hardening
- 27 correlation use cases in SIEM

## Implementation Roadmap

### Phase 1: Foundation (Shared Services)
- KMS/HSM deployed
- PAM vault operational
- SIEM receiving logs
- IAM FIDO2 enrolled
- Network VRF configured

### Phase 2: P0 Systems (ICCC, CCTV, PA, IoT)
- CERT-In VAPT clearance (zero Critical/High)
- Operational Admission Certificate
- High-Risk Day protocol rehearsal

### Phase 3: P1 Systems (Apps, Portals, FR)
- Pass Management HMAC tested
- Pilgrim App MASVS Level 2
- AI Chatbot red team complete
- FR Platform CBTR partitions verified

### Phase 4: Operations (Live)
- SOC 24/7 staffing
- High-Risk Event Day protocol enacted
- Vendor PAM suspension T-24h before major events
- Post-event data destruction per DPDP timelines

## Operational Controls

### High-Risk Event Day Protocol
- All vendor PAM access **automatically suspended** T-24 hours before designated dates
- Enhanced SIEM monitoring (tightened alert thresholds)
- CLO on duty and available for CERT-In notification
- Manual fallback procedures validated

### Post-Event Data Lifecycle
- **Day 0+21**: Biometric DEKs deleted (resolved cases)
- **Day 0+30**: Pilgrim PPD bulk destruction, vendor deletion certificates collected
- **Day 0+60**: CEI CCTV KMS keys deleted (except LE holds)
- **Day 0+90**: Project Closeout Certificate issued
- **Day 0+180**: SIEM WORM archive expiry (CERT-In compliance)

## Anticipated Questions

### Architecture
**Q: Why 7 VRFs instead of traditional DMZ + internal segmentation?**
A: The 7-VRF model enforces zero-trust at every segment boundary. Compromise of any single VRF is contained. Traditional DMZ assumes strong perimeter but weak internal segmentation — inadequate for this threat model.

### Biometric Data
**Q: Per-record DEK encryption — performance impact at scale?**
A: Modern HSMs manage millions of key objects at microsecond latency. Performance is measured during load testing. DEK derivation is not invoked on every encryption — only during key management operations.

### Compliance
**Q: CERT-In empanelled VAPT — can't SI internal teams do this?**
A: CERT-In Directions 2022 explicitly require empanelled auditors for regulatory-mandated assessments. Internal testing supplements but does not substitute. No system goes live without external CERT-In assessment.

### Governance
**Q: Who makes the call to suspend vendor access during High-Risk Event Days?**
A: This is automated by the PAM system based on the event calendar. Override requires dual authorization (Project CISO + Authority). Fully audited in SIEM.

## File Structure

```
KDECSF/
├── package.json          # Dependencies
├── generate.js           # Main generator script
├── pptx_part1.js         # Slides 1-8 foundation
├── pptx_part2.js         # Extended architecture
└── README.md             # This file
```

## Installation & Usage

### Prerequisites
- Node.js 14+
- npm

### Build

```bash
cd KDECSF
npm install
npm run build
```

### Output
```
KDECSF_v1.0_Technical_Design_Review.pptx
```

## Presentation Structure

### Foundation (Slides 1-8)
1. Title & Classification
2. Agenda
3. Problem Statement
4. Digital Ecosystem Overview
5. Threat Landscape
6. Framework Scope
7. Foundational Principles
8. Overall Architecture

### Technical Detail (Slides 9-16)
9. Network Architecture (7-VRF)
10. Shared Infrastructure Security
11. Cyber Security Services
12. SOC & SIEM
13. IAM & PAM
14. Cryptography & PKI
15. Citizen-Facing Applications
16. Biometric & Identity Systems

### Operations & Risk (Slides 17-25)
17. OT & Surveillance Security
18. ICCC Operational Domain
19. Governance Model
20. Risk Management Framework
21. Compliance Mapping
22. VAPT Strategy
23. Implementation Roadmap
24. Operational Lifecycle
25. Key Takeaways & Discussion

## Key Metrics

- **27 Correlation Use Cases** in SIEM
- **60-second** max log ingestion latency
- **180-day** WORM log retention (CERT-In)
- **6-hour** CERT-In notification deadline
- **Zero Critical/High** vulnerabilities at go-live
- **72-hour** Critical CVE patch SLA

## Classification

**RESTRICTED — FOR OFFICIAL USE ONLY**

This presentation contains sensitive security architecture details and must be controlled per government information security policy.

---

**KDECSF v1.0 | June 2026 | Kumbh Digital Ecosystem**
