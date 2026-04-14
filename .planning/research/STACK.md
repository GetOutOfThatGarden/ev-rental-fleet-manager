# Technology Stack

**Project:** EV-Rent-Manager
**Researched:** May 2024

## Recommended Stack

### Frontend (Zalo Mini App)
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Zalo Mini App SDK | Latest | Platform core | Required for Zalo ecosystem. |
| React | 18+ | Framework | Native ZMP support, fast development. |
| Tailwind CSS | 3+ | Styling | Efficient design, mobile-first. |

### Backend (Secure API)
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Node.js | 20+ | API Runtime | High performance, excellent ZMP compatibility. |
| PostgreSQL | 15+ | Database | Robust relational data, `pgcrypto` support. |
| Redis | 7+ | Session/Cache | Secure temporary storage for eKYC sessions. |

### Security & Privacy
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Zalo AI eKYC API | Latest | OCR & Face Match | Mandatory for verifying passports and licenses. |
| `crypto` (Native) | Node.js | Encryption | AES-256 for data at rest. |
| `helmet` | Latest | Security headers | Securing the backend API. |

### Infrastructure
| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| Cloud Host (VN) | N/A | Hosting | Minimizes PDPD Transfer Impact Assessment (TIA) issues. |
| TLS 1.3 | Latest | Data in transit | Mandatory for PDPD and Zalo Review. |

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Verification | Zalo AI eKYC | Manual Upload | Too high risk for fraud and slower user experience. |
| Database | PostgreSQL | MongoDB | PostgreSQL offers better relational integrity for fleet audits. |
| Encryption | AES-256 | RSA | AES is standard for symmetric data-at-rest encryption. |

## Installation

```bash
# Frontend Core
npm install zmp-sdk react react-dom

# Backend Core
npm install express pg redis helmet

# Security
npm install crypto-js # or use Node's native 'crypto'
```

## Sources

- [Zalo Mini App Docs](https://mini.zalo.me/docs/)
- [Zalo AI eKYC API](https://fiza.zalo.me/ekyc)
- [Decree 13/2023/ND-CP Official Text](https://luatvietnam.vn/nghi-dinh/nghi-dinh-13-2023-nd-cp-ve-bao-ve-du-lieu-ca-nhan-248744-d1.html)
