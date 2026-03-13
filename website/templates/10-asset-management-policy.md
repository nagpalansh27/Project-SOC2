# [COMPANY NAME] Asset Management Policy

**Effective Date:** [DATE]
**Policy Owner:** [CISO]
**Version:** 1.0

## 1. Purpose
To ensure all physical, logical, and cloud assets owned by [COMPANY NAME] are accounted for, tracked, and secured throughout their lifecycle.

## 2. Endpoint Management
All employee laptops and workstations must be centrally managed using Mobile Device Management (MDM) software ([Jamf / Kandji / Intune]). The MDM must enforce the following baseline controls:
- Full Disk Encryption (e.g., FileVault, BitLocker) enabled permanently.
- Screen lock activation after 15 minutes of inactivity.
- Local administrator rights revoked for non-engineering staff.
- Automatic installation of critical OS security updates.

## 3. Cloud Asset Management
Infrastructure components within [AWS / GCP] must be provisioned via Terraform/IaC and appropriately tagged with "Owner", "Environment" (e.g., Prod, Dev), and "Data Classification" tags for billing and security tracking.
