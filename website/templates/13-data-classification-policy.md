# [COMPANY NAME] Data Classification Policy

**Effective Date:** [DATE]
**Policy Owner:** [CISO]
**Version:** 1.0

## 1. Data Tiers
All information processed by [COMPANY NAME] falls into one of four categories:
1. **Public:** Data approved for external release (e.g., marketing materials, public website). No special handling required.
2. **Internal:** Confidential to the company but non-critical (e.g., internal memos, org charts).
3. **Confidential:** Sensitive business information (e.g., financial data, source code, unreleased product roadmaps). Requires strict access control.
4. **Restricted:** Highly sensitive data whose compromise would trigger legal or regulatory penalties (e.g., Customer Data, PII, PHI). Must be encrypted at rest and in transit.

## 2. Handling Requirements
Restricted Customer Data must NEVER be downloaded to local endpoint devices. It must only be viewed and processed within the secure boundaries of the [AWS / GCP] production environment.
