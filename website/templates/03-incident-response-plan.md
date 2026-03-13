# [COMPANY NAME] Incident Response Plan

**Effective Date:** [DATE]
**Policy Owner:** [Incident Response Team Lead / CISO]
**Version:** 1.0

## 1. Introduction
The Incident Response Plan (IRP) provides a structured methodology for handling security incidents at [COMPANY NAME]. The goal is to rapidly detect, contain, and recover from cybersecurity events while minimizing impact on customers and operations.

## 2. Incident Response Team (IRT)
The IRT is led by the [Incident Response Team Lead / CISO] and includes members from Engineering, Customer Success, Legal, and PR.

## 3. The 6 Phases of Incident Response
1. **Preparation**: Maintaining robust alerting systems (e.g., Datadog, GuardDuty in [AWS / GCP]), conducting annual tabletop exercises, and ensuring backups are secure.
2. **Identification**: Continuously monitoring systems for anomalous behavior. Any employee can report a suspected incident to the security team.
3. **Containment**: Short-term containment (e.g., isolating a compromised EC2/Compute instance) followed by long-term containment (patching the root vulnerability across the fleet).
4. **Eradication**: Removing the threat actor, malware, or misconfiguration from the environment.
5. **Recovery**: Restoring systems from trusted backups and monitoring for re-infection.
6. **Lessons Learned**: A formal Post-Mortem document must be completed within 5 business days of incident closure.

## 4. Severity Classifications
- **SEV-1 (Critical):** Active breach of Customer Data or critical system outage. 
- **SEV-2 (High):** Significant degradation of service or localized security event.
- **SEV-3 (Medium):** Phishing attempts, minor policy violations.

## 5. Communication and Notifications
For any incident resulting in confirmed unauthorized access to Customer Data, [COMPANY NAME] is legally obligated to notify affected customers within 72 hours of verification.
