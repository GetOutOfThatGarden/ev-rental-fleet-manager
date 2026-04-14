# Research Summary: EV Rental Fleet Manager (Vietnam)

**Domain:** Car Rental & Fleet Management (Zalo Mini App Ecosystem)
**Researched:** May 2024
**Overall confidence:** HIGH

## Executive Summary

Operating a fleet rental business in Vietnam in 2024 requires strict adherence to **Decree 13/2023/ND-CP (PDPD)** on personal data protection and **Decree 158/2024/ND-CP** (replacing Decree 10/2020) for transport operations. For a Zalo Mini App, the integration of **Zalo eKYC** is the industry standard for verifying sensitive documents like passports and driver's licenses while maintaining platform compliance.

The legal landscape distinguishes between "Basic Personal Data" (Passport/License numbers) and "Sensitive Personal Data" (Biometrics, GPS location). Handling the latter triggers mandatory requirements, including appointing a Data Protection Officer (DPO) and filing a **Personal Data Processing Impact Assessment (DPIA)** with the Ministry of Public Security (A05).

## Key Findings

**Stack:** Zalo Mini App (ZMP) + Zalo AI eKYC API for identity verification.
**Architecture:** Privacy-by-design with encrypted storage (AES-256) and a clear separation between basic and biometric data.
**Critical pitfall:** Failure to file a DPIA dossier within 60 days of data processing, which can lead to significant fines under recent enforcement actions.

## Implications for Roadmap

Based on research, suggested phase structure:

1. **Compliance & Verification Foundation** - Rationale: Cannot legally collect user data without a Privacy Policy and Zalo OA verification.
   - Addresses: User Consent, Zalo OA Verification, eKYC Integration.
   - Avoids: Platform rejection during Zalo review.

2. **Secure Fleet Management** - Rationale: Building the core rental logic and document storage.
   - Addresses: Document OCR, Encrypted Storage, Rental Contracts.
   - Avoids: Data leak risks and PDPD violations.

3. **Fleet Monitoring & Safety** - Rationale: Adding mandatory tracking and safety features.
   - Addresses: GPS Tracking (Sensitive Data), Journey Monitoring.
   - Avoids: Fines from Department of Transport (DoT).

**Phase ordering rationale:**
- Compliance must come first because Zalo will not approve the app for production without a verified OA and a valid Privacy Policy. eKYC is the first touchpoint for users.

**Research flags for phases:**
- Phase 1: Needs legal review of the Privacy Policy document.
- Phase 2: Implementation of AES-256 encryption at the database level needs rigorous testing.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Zalo eKYC and ZMP are well-documented and standard. |
| Features | HIGH | Based on current 2024/2025 transport and data decrees. |
| Architecture | MEDIUM | Specific storage requirements may vary by cloud provider. |
| Pitfalls | HIGH | Recent Ministry of Public Security enforcement trends are clear. |

## Gaps to Address

- Specific local tax requirements for electronic rental contracts in certain provinces.
- Insurance provider requirements for digital document storage (some may still require physical scans).
