# [COMPANY NAME] Change Management Policy

**Effective Date:** [DATE]
**Policy Owner:** [CTO / VP of Engineering]
**Version:** 1.0

## 1. Purpose
This policy ensures that all modifications to [COMPANY NAME] production systems, source code, and cloud infrastructure are authorized, tested, and tracked to prevent disruptions and unauthorized changes.

## 2. Software Development Life Cycle (SDLC)
All source code for [COMPANY NAME] is securely hosted in [GitHub / GitLab]. The following controls apply to all code changes destined for production ([AWS / GCP]):
1. **Ticketing:** Every change must have an associated ticket (e.g., Jira, Linear) detailing the requirement.
2. **Branching:** Developers must work on feature branches. Direct commits to the `main` or `production` branches are technically prohibited.
3. **Peer Review (Segregation of Duties):** Every Pull Request/Merge Request must receive at least one approval from a peer developer. The author of the code cannot unilaterally deploy it.
4. **Automated Testing:** CI/CD pipelines must successfully run all unit tests, integration tests, and static application security testing (SAST) before deployment is permitted.

## 3. Infrastructure as Code (IaC)
Modifications to [AWS / GCP] networking, firewalls, and IAM roles must be managed via Infrastructure as Code (e.g., Terraform, CloudFormation) and follow the exact same SDLC approval process as application code.

## 4. Emergency Changes (Hotfixes)
In the event of a SEV-1 incident requiring an immediate hotfix, the peer review requirement may be temporarily bypassed by a senior engineer. However, a post-deployment review and ticket documentation must be completed within 24 hours.
