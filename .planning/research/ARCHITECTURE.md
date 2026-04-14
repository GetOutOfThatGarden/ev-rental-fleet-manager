# Architecture Patterns: EV Rental Fleet Manager

**Domain:** Car Rental (Vietnam)
**Researched:** May 2024

## Recommended Architecture

The system uses a **Security-First Micro-Architecture** to comply with Decree 13/2023/ND-CP (PDPD). 

### Component Boundaries

| Component | Responsibility | Communicates With |
|-----------|---------------|-------------------|
| **ZMP Client** | UI/UX, User Consent, Initial data capture. | Zalo SDK, App Backend. |
| **App Backend** | Business logic, secure data processing, encryption. | Database, Zalo AI eKYC API, Redis. |
| **Zalo AI eKYC** | OCR for passports/licenses, Liveness detection. | App Backend, ZMP Client (SDK). |
| **Secure DB** | Encrypted storage for PII (Personal Identifiable Information). | App Backend. |

### Data Flow

1. **Consent:** User triggers a rental → ZMP shows PDPD-compliant consent popup → Consent logged.
2. **KYC:** ZMP calls `zmp.getUserInfo` and `zmp.getPhoneNumber`. Then triggers Zalo eKYC SDK.
3. **Verification:** Zalo AI processes document and selfie → Returns `session_id` and verification status to App Backend.
4. **Encryption:** App Backend retrieves OCR data → Encrypts sensitive fields (Passport #, DL #) using **AES-256** → Stores in DB.
5. **Session:** Use Redis for short-lived session management during the rental flow.

## Patterns to Follow

### Pattern 1: Privacy by Design (Decree 13)
**What:** Ensure all data collection has a clear purpose and explicit consent.
**When:** Every time a new data point is requested.
**Example:**
```typescript
// Example of explicit consent check before eKYC
async function startRentalProcess() {
  const hasConsent = await showConsentPopup();
  if (hasConsent) {
    logConsentStatus('KYC_COLLECTION');
    await triggerZaloEKYC();
  }
}
```

### Pattern 2: Field-Level Encryption
**What:** Encrypt PII fields (Basic Personal Data) before persisting to the database.
**When:** Storing ID numbers, addresses, or phone numbers.
**Example:**
```typescript
const encryptPII = (data: string) => {
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  // ... encryption logic
};
```

## Anti-Patterns to Avoid

### Anti-Pattern 1: Unprotected GPS Logs
**What:** Storing raw GPS coordinates in a public or unencrypted table.
**Why bad:** GPS data is considered "Sensitive Personal Data" under PDPD.
**Instead:** Encrypt GPS logs and implement a 30-day auto-purge policy for non-active rentals.

## Scalability Considerations

| Concern | At 100 users | At 10K users | At 1M users |
|---------|--------------|--------------|-------------|
| **KYC Processing** | Synchronous | Async with Webhooks | Dedicated KYC Queue |
| **Storage** | Single DB Instance | Read Replicas | Data Partitioning/Sharding |
| **Compliance** | Manual DPIA filing | Automated Audit Logs | Dedicated DPO/Legal Team |

## Sources

- [Zalo Mini App Architecture Guide](https://mini.zalo.me/docs/overview/)
- [Zalo AI eKYC Integration](https://fiza.zalo.me/ekyc-integration)
- [Decree 13/2023/ND-CP Enforcement Reports](https://luatvietnam.vn/nghi-dinh-13-2023-nd-cp-ve-bao-ve-du-lieu-ca-nhan-248744-d1.html)
