# Domain Pitfalls: EV Rental (Vietnam)

**Domain:** Car Rental & Zalo Mini Apps
**Researched:** May 2024

## Critical Pitfalls

Mistakes that cause legal shutdowns, major fines, or total rewrites.

### Pitfall 1: DPIA Dossier Non-Compliance
**What goes wrong:** Failure to file a **Personal Data Processing Impact Assessment (DPIA)** with the Ministry of Public Security (A05) within 60 days of starting operations.
**Why it happens:** Startups often overlook the administrative compliance requirement of Decree 13/2023.
**Consequences:** Fines of up to 5% of revenue and potential suspension of data processing activities.
**Prevention:** Appoint a Compliance Officer to prepare and submit the DPIA dossier early in the development lifecycle.

### Pitfall 2: Cross-Border Data Transfer (TIA)
**What goes wrong:** Storing personal data on servers outside of Vietnam (e.g., AWS US-East-1) without filing a **Transfer Impact Assessment (TIA)**.
**Why it happens:** Standard cloud setups defaults to non-Vietnamese regions.
**Consequences:** Violation of Article 25 of Decree 13; legal orders to move data to Vietnam.
**Prevention:** Use Vietnamese cloud providers (VNPT, Viettel, FPT) or file the TIA dossier if using AWS/Azure/GCP.

## Moderate Pitfalls

### Pitfall 1: Zalo OA Verification Delays
**What goes wrong:** The Mini App is ready for production but is rejected by Zalo because the **Zalo Official Account (OA)** is not "Verified" (Gold Badge).
**Prevention:** Start the OA verification process (submitting business license and legal rep ID) 2-4 weeks before the expected launch.

### Pitfall 2: Biometric Data Misclassification
**What goes wrong:** Treating face-matching/liveness data as "Basic Personal Data."
**Prevention:** Under Decree 13, biometric data (face match result, liveness video) is **Sensitive Personal Data**, which requires stricter encryption and a mandatory DPO.

## Minor Pitfalls

### Pitfall 1: Original vs. Digital IDs
**What goes wrong:** Renters believe a digital scan on the ZMP is sufficient for police checks.
**Prevention:** Include a prominent warning in the app that drivers **must** carry their original physical passport and driver's license.

## Phase-Specific Warnings

| Phase Topic | Likely Pitfall | Mitigation |
|-------------|---------------|------------|
| **eKYC Setup** | Zalo eKYC API quota/billing issues. | Pre-purchase enough verification credits for testing. |
| **Privacy Policy** | Using a generic template from the US/EU. | Ensure the policy specifically mentions **Decree 13/2023/ND-CP**. |
| **Deployment** | Backend IP not whitelisted in Zalo Mini App console. | Whitelist all production and staging IPs early. |

## Sources

- [Ministry of Public Security (A05) PDPD Reports](https://mps.gov.vn/)
- [Zalo Mini App Platform Review Guidelines](https://mini.zalo.me/docs/review/)
- [Decree 13/2023/ND-CP Legal Analysis](https://www.dlapiper.com/en/insights/publications/2023/04/vietnam-issues-decree-on-personal-data-protection)
