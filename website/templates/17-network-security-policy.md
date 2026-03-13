# [COMPANY NAME] Network Security Policy

**Effective Date:** [DATE]
**Policy Owner:** [CTO / VP of Engineering]
**Version:** 1.0

## 1. Architecture
The [AWS / GCP] production environment is logically segmented using Virtual Private Clouds (VPCs). Database servers and backend application servers reside in Private Subnets with no direct route to the public Internet.

## 2. Boundary Protection
- Ingress traffic is filtered by Web Application Firewalls (WAF) to block common attack vectors (e.g., SQLi, XSS).
- Default "Deny-All" firewall rules are applied to all Security Groups. Only explicitly required ports (e.g., 443) are opened to specific IP addresses.

## 3. Remote Access
Engineering access to the production private subnets must be routed through a secure VPN or an Identity-Aware Proxy (IAP) requiring MFA and valid device posture checks.
