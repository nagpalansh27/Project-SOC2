# [COMPANY NAME] Vendor Risk Management Policy

**Effective Date:** [DATE]
**Policy Owner:** [CISO / Vendor Management Team]
**Version:** 1.0

## 1. Purpose
Third-party vendors introduce external risk to [COMPANY NAME]. This policy ensures that all service providers, especially cloud providers like [AWS / GCP], meet our stringent security and compliance requirements before processing company or customer data.

## 2. Vendor Classification
Vendors are classified into three tiers based on risk:
- **Tier 1 (Critical):** Vendors that process, store, or transmit sensitive Customer Data or host critical production infrastructure (e.g., [AWS / GCP], [GitHub / GitLab]).
- **Tier 2 (High Risk):** Internal corporate tools that handle sensitive internal data or employee PII (e.g., [Okta / Google Workspace], HR systems).
- **Tier 3 (Low Risk):** Tools with no access to sensitive data (e.g., design tools without proprietary data access).

## 3. Vendor Assessment and Due Diligence
- **Pre-Contracting:** All Tier 1 and Tier 2 vendors must complete a Vendor Security Questionnaire and provide a recent SOC 2 Type II report or ISO 27001 certificate.
- **Red Flags:** Vendors lacking MFA, encryption at rest capabilities, or documented incident response plans will be rejected.

## 4. Continuous Monitoring
- The [CISO] will review the security posture (via updated SOC 2 reports) of all Tier 1 vendors on an annual basis.
- Vendor offboarding must include formal confirmation of data deletion.
