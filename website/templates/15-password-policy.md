# [COMPANY NAME] Password and Authentication Policy

**Effective Date:** [DATE]
**Policy Owner:** [CISO]
**Version:** 1.0

## 1. Password Requirements
For any system not integrated with the centralized Identity Provider ([Okta / Google Workspace]), the following local password rules apply:
- Minimum length: 12 characters.
- Must contain at least one uppercase letter, one lowercase letter, one number, and one special character.
- Passwords must not be reused across different services.

## 2. Multi-Factor Authentication (MFA)
MFA is highly enforced. No employee is permitted to bypass MFA prompts for internal tools, VPN access, or the [AWS / GCP] console.

## 3. API Keys and Secrets
Developers must never hardcode API keys, database credentials, or secret tokens directly into source code hosted on [GitHub / GitLab]. All secrets must be injected at runtime securely via a Secrets Manager.
