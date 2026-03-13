# [COMPANY NAME] Data Retention and Disposal Policy

**Effective Date:** [DATE]
**Policy Owner:** [CISO]
**Version:** 1.0

## 1. Purpose
To ensure [COMPANY NAME] retains data only as long as legally and operationally necessary, and to mandate the secure, irreversible destruction of data at the end of its lifecycle.

## 2. Retention Schedules
- **Customer Data:** Retained actively for the duration of the customer contract. Backups containing customer data are retained for a maximum of 30 days post-termination.
- **Application Logs & Audit Trails:** Security logs from [AWS / GCP] are retained in hot storage for 90 days, and archived in cold storage for 365 days.
- **Employee Records:** Retained for 7 years post-termination to comply with employment laws.

## 3. Secure Disposal
- **Cloud Data:** Cryptographic erasure is the standard method for disposing of tenant data in [AWS / GCP].
- **Hardware:** Hard drives from employee laptops managed by [Jamf / Kandji / Intune] must be wiped using NIST 800-88 compliant software (e.g., DBAN) prior to device recycling or reassignment.
