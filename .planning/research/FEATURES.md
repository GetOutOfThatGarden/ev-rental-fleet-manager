# Feature Landscape: EV Rental Fleet Manager

**Domain:** Car Rental (Vietnam)
**Researched:** May 2024

## Table Stakes (Mandatory)

Features required for legal and operational compliance.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **Zalo eKYC Integration** | Mandatory for ID verification (Passport/License). | High | Includes OCR and Liveness detection. |
| **PDPD Consent Popup** | Legal requirement (Decree 13/2023). | Low | Must be explicit, not pre-ticked. |
| **Data Subject Rights Portal** | Mandatory to allow users to view/delete data. | Med | Required for Zalo review and PDPD. |
| **GPS Tracking (Fleet)** | Mandatory for journey monitoring and insurance. | Med | Treated as "Sensitive Personal Data." |

## Differentiators

Features that set this app apart from basic rental services.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **EV Battery Monitoring** | Real-time range and charging status. | Med | Specific to the EV niche. |
| **Digital Rental Agreement** | Paperless, legally binding contracts. | Med | Must be PDPD compliant. |
| **Automated Verification** | Instant verification of foreign passports. | Med | Essential for expat/tourist market. |

## Anti-Features

Features to explicitly NOT build to avoid legal or UX issues.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| **Storing Original ID Scans Unencrypted** | Violation of Decree 13; high risk. | Store OCR data and encrypted, low-res images. |
| **Native Form Document Capture** | Low accuracy and no liveness check. | Use Zalo AI eKYC API. |
| **Third-Party Ads** | Risk of data leakage to unknown entities. | Maintain a clean, internal-only ecosystem. |

## Feature Dependencies

```
Zalo OA Verification → eKYC Access → User Verification → Rental Booking
```

## MVP Recommendation

Prioritize:
1. **eKYC (Passport/License)**: Foundation of user trust and safety.
2. **PDPD Consent & Privacy Policy**: Required for Zalo Review.
3. **GPS Monitoring**: Core fleet management feature.

Defer: **EV Battery Telemetry**: Can be manual for the first phase (e.g., driver reports status).

## Sources

- [Vietnam Decree 13/2023/ND-CP](https://luatvietnam.vn/tin-van-ban-moi/nghi-dinh-13-ve-bao-ve-du-lieu-ca-nhan-186-35328-article.html)
- [Zalo Mini App Platform Policy](https://mini.zalo.me/docs/policy/)
- [Fiza (Zalo AI) eKYC Documentation](https://fiza.zalo.me/ekyc-integration)
