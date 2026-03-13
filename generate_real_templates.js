const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, 'website', 'templates');

if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
}

// Helper to construct realistic, multi-section policies
const templates = [
    {
        name: '01-information-security-policy.md',
        content: `# [COMPANY NAME] Information Security Policy

**Effective Date:** [DATE]
**Policy Owner:** [CISO]
**Version:** 1.0

## 1. Purpose and Scope
The purpose of the Information Security Policy is to establish the baseline for securing [COMPANY NAME]’s information assets and supporting infrastructure. This policy is designed to align with SOC 2 Trust Services Criteria (Security, Availability, and Confidentiality) and outlines the administrative, technical, and physical safeguards implemented to protect customer data hosted on [AWS / GCP].

This policy applies to all employees, contractors, consultants, and third parties who access [COMPANY NAME] systems, networks, or data.

## 2. Information Security Roles & Responsibilities
Management at [COMPANY NAME] is committed to maintaining a robust security posture.
- **[CISO]**: Responsible for the overarching security program, annual review of this policy, and coordinating incident response activities.
- **Engineering / IT**: Responsible for implementing technical controls, managing access via [Okta / Google Workspace], and securing the [AWS / GCP] environments.
- **All Employees**: Must adhere to Acceptable Use guidelines, complete annual security training, and immediately report suspected security incidents.

## 3. Data Protection and Classification
All data managed by [COMPANY NAME] must be classified according to the Data Classification Policy. 
- Customer Data is strictly classified as Confidential/Restricted and must be encrypted both at rest (AES-256) and in transit (TLS 1.2+).
- Access to Customer Data is restricted on a strict "least privilege" basis using Role-Based Access Control (RBAC).

## 4. Systems Security and Cloud Infrastructure
[COMPANY NAME] relies on [AWS / GCP] as its primary cloud infrastructure provider.
- All infrastructure changes must follow the defined Change Management workflow using [GitHub / GitLab].
- Production environments must be strictly segregated from development, staging, and testing environments.
- Endpoint devices accessing production systems must be managed centrally via [Jamf / Kandji / Intune].

## 5. Audit and Compliance
A formal risk assessment must be performed at least annually. Internal audits of access controls, firewall rules, and vendor security postures are conducted concurrently. Non-compliance with this policy may result in disciplinary action up to and including termination.

## 6. Policy Review and Updates
This policy will be reviewed and updated by the [CISO] on an annual basis or following significant changes to the [COMPANY NAME] technical environment.
`
    },
    {
        name: '02-access-control-policy.md',
        content: `# [COMPANY NAME] Access Control Policy

**Effective Date:** [DATE]
**Policy Owner:** [CISO]
**Version:** 1.0

## 1. Overview
The Access Control Policy defines the rules for granting, modifying, and revoking access to [COMPANY NAME] systems and facilities. The principle of "Least Privilege" dictates that users are only granted the minimum access necessary to perform their job functions.

## 2. User Authentication and Credentials
- **Identity Provider (IdP):** All corporate authentication is centralized through [Okta / Google Workspace].
- **Multi-Factor Authentication (MFA):** MFA is strictly mandated for all access to corporate email, cloud infrastructure ([AWS / GCP]), source code repositories ([GitHub / GitLab]), and all internal applications containing sensitive data.
- **Password Complexity:** Passwords must be at least 12 characters, checked against known breached password lists, and rotated if compromise is suspected.

## 3. Access Provisioning and De-Provisioning
- **Onboarding:** Access must be explicitly requested, approved by a manager, and provisioned strictly according to the employee’s defined Role-Based Access Control (RBAC) profile.
- **Offboarding:** Access must be revoked within 24 hours of an employee's separation. Service accounts tied to the departed employee must be disabled or rotated.

## 4. Privileged Access Management (PAM)
- Root/Administrator access to [AWS / GCP] production environments is restricted to authorized senior engineering personnel.
- Privileged access must be logged, monitored, and used solely for administrative tasks. Shared accounts are strictly prohibited unless technically unavoidable, in which case strict audit logging must be enforced.

## 5. Regular Access Reviews
The [CISO] or a designated deputy will conduct a formal, documented review of all privileged user access rights at least quarterly. Discrepancies must be remediated within 7 business days of discovery.
`
    },
    {
        name: '03-incident-response-plan.md',
        content: `# [COMPANY NAME] Incident Response Plan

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
`
    },
    {
        name: '04-vendor-risk-management-policy.md',
        content: `# [COMPANY NAME] Vendor Risk Management Policy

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
`
    },
    {
        name: '05-change-management-policy.md',
        content: `# [COMPANY NAME] Change Management Policy

**Effective Date:** [DATE]
**Policy Owner:** [CTO / VP of Engineering]
**Version:** 1.0

## 1. Purpose
This policy ensures that all modifications to [COMPANY NAME] production systems, source code, and cloud infrastructure are authorized, tested, and tracked to prevent disruptions and unauthorized changes.

## 2. Software Development Life Cycle (SDLC)
All source code for [COMPANY NAME] is securely hosted in [GitHub / GitLab]. The following controls apply to all code changes destined for production ([AWS / GCP]):
1. **Ticketing:** Every change must have an associated ticket (e.g., Jira, Linear) detailing the requirement.
2. **Branching:** Developers must work on feature branches. Direct commits to the \`main\` or \`production\` branches are technically prohibited.
3. **Peer Review (Segregation of Duties):** Every Pull Request/Merge Request must receive at least one approval from a peer developer. The author of the code cannot unilaterally deploy it.
4. **Automated Testing:** CI/CD pipelines must successfully run all unit tests, integration tests, and static application security testing (SAST) before deployment is permitted.

## 3. Infrastructure as Code (IaC)
Modifications to [AWS / GCP] networking, firewalls, and IAM roles must be managed via Infrastructure as Code (e.g., Terraform, CloudFormation) and follow the exact same SDLC approval process as application code.

## 4. Emergency Changes (Hotfixes)
In the event of a SEV-1 incident requiring an immediate hotfix, the peer review requirement may be temporarily bypassed by a senior engineer. However, a post-deployment review and ticket documentation must be completed within 24 hours.
`
    },
    {
        name: '06-data-retention-policy.md',
        content: `# [COMPANY NAME] Data Retention and Disposal Policy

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
`
    },
    {
        name: '07-disaster-recovery-plan.md',
        content: `# [COMPANY NAME] Disaster Recovery Plan

**Effective Date:** [DATE]
**Policy Owner:** [CTO / VP of Engineering]
**Version:** 1.0

## 1. Overview
This Disaster Recovery (DR) Plan outlines the technical procedures required to restore [COMPANY NAME]'s core SaaS platform in the event of a catastrophic failure (e.g., major cloud provider outage, ransomware attack).

## 2. Recovery Objectives
- **Recovery Time Objective (RTO):** 4 Hours. The maximum tolerable time the system can be down.
- **Recovery Point Objective (RPO):** 1 Hour. The maximum acceptable amount of data loss.

## 3. Backup Strategy
- **Databases:** Automated snapshot backups of primary databases in [AWS / GCP] occur every 1 hour.
- **Replication:** Backups are replicated across at least two distinct geographic Availability Zones (AZs) or regions to protect against localized disasters.
- **Immutability:** Backups are logically separated from the primary production environment and protected by strict IAM policies to prevent accidental or malicious deletion.

## 4. DR Testing
A tabletop exercise simulating a complete region failure will be conducted annually. The [CTO / VP of Engineering] must document the results and remediate any bottlenecks that caused the team to miss the defined RTO/RPO metrics.
`
    },
    {
        name: '08-risk-assessment-template.md',
        content: `# [COMPANY NAME] Risk Assessment Methodology

**Effective Date:** [DATE]
**Policy Owner:** [CISO]
**Version:** 1.0

## 1. Approach
[COMPANY NAME] conducts a formal Risk Assessment annually to identify, quantify, and address threats to the business and customer data.

## 2. Scoring Methodology
Risks are evaluated using a 5x5 matrix based on:
- **Likelihood (1-5):** Rare (1) to Almost Certain (5)
- **Impact (1-5):** Negligible (1) to Severe/Catastrophic (5)

**Overall Risk Score = Likelihood × Impact**
- **1-6:** Low Risk (Monitor)
- **8-12:** Medium Risk (Mitigate within 6 months)
- **15-25:** High/Critical Risk (Immediate mitigation required)

*See the 20-risk-register.md document for the live tracking of identified risks.*
`
    },
    {
        name: '09-security-awareness-training-policy.md',
        content: `# [COMPANY NAME] Security Awareness Training Policy

**Effective Date:** [DATE]
**Policy Owner:** [CISO]
**Version:** 1.0

## 1. Mandate
Human error is a primary attack vector. All [COMPANY NAME] employees and contractors with systems access must be educated on security best practices.

## 2. Training Requirements
- **New Hires:** Must complete the mandatory Security Awareness module within 14 days of joining. Access to production [AWS / GCP] systems will be suspended if training is not completed.
- **Annual Refresh:** All staff must complete an updated training module annually.
- **Topics Covered:** Phishing identification, secure password hygiene, data classification handling, and the Incident Response reporting procedure.

## 3. Phishing Simulations
The [CISO] will deploy randomized, unannounced phishing simulations to all employees at least quarterly. Employees who fail the simulation will be assigned mandatory remedial training.
`
    },
    {
        name: '10-asset-management-policy.md',
        content: `# [COMPANY NAME] Asset Management Policy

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
`
    },
    {
        name: '11-business-continuity-plan.md',
        content: `# [COMPANY NAME] Business Continuity Plan (BCP)

**Effective Date:** [DATE]
**Policy Owner:** [CTO / VP of Engineering]
**Version:** 1.0

## 1. Purpose
Unlike the DR plan (which focuses on IT infrastructure), the BCP ensures that [COMPANY NAME] as a broader business can continue operating during a prolonged crisis, such as natural disasters affecting offices or widespread pandemics.

## 2. Remote Work Capability
[COMPANY NAME] operates as a cloud-first infrastructure. Because all critical tools ([Okta / Google Workspace], [GitHub / GitLab]) are SaaS-based and infrastructure is hosted in [AWS / GCP], all employees can seamlessly transition to 100% remote work indefinitely without impacting service delivery to customers.

## 3. Key Personnel Redundancy
Cross-training must be maintained for all critical business functions (e.g., payroll processing, cloud infrastructure administration) to ensure no single point of failure exists among personnel.
`
    },
    {
        name: '12-acceptable-use-policy.md',
        content: `# [COMPANY NAME] Acceptable Use Policy

**Effective Date:** [DATE]
**Policy Owner:** [CISO]
**Version:** 1.0

## 1. Purpose
To define acceptable and unacceptable use of [COMPANY NAME] electronic resources, including laptops, networks, and communication channels.

## 2. General Use and Ownership
- All equipment issued to employees remains the property of [COMPANY NAME].
- There should be no expectation of privacy when using company-issued devices or networks. The company reserves the right to monitor usage for security and compliance purposes.

## 3. Prohibited Activities
Employees are strictly prohibited from using company resources for:
- Accessing or sharing illegal, offensive, or pirated content.
- Bypassing security controls or MDM profiles ([Jamf / Kandji / Intune]).
- Using personal email accounts to send or receive confidential [COMPANY NAME] intellectual property or Customer Data.
- Conducting unapproved vulnerability scanning or penetration testing against company networks.
`
    },
    {
        name: '13-data-classification-policy.md',
        content: `# [COMPANY NAME] Data Classification Policy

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
`
    },
    {
        name: '14-encryption-policy.md',
        content: `# [COMPANY NAME] Cryptography & Encryption Policy

**Effective Date:** [DATE]
**Policy Owner:** [CTO / VP of Engineering]
**Version:** 1.0

## 1. Data in Transit
All traffic transmitting over public networks, including traffic between load balancers and clients, must be encrypted using Transport Layer Security (TLS) version 1.2 or higher. SSL and TLS versions 1.0/1.1 are explicitly disabled across the [AWS / GCP] environment.

## 2. Data at Rest
All databases, object storage buckets (e.g., S3), and block storage volumes containing Confidential or Restricted data must be encrypted at rest using Advanced Encryption Standard (AES) with 256-bit keys.

## 3. Key Management
Cryptographic keys are managed using the cloud provider's native Key Management Service (KMS). Access to KMS keys is tightly restricted via IAM policies, and key rotation is enabled automatically on an annual basis.
`
    },
    {
        name: '15-password-policy.md',
        content: `# [COMPANY NAME] Password and Authentication Policy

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
`
    },
    {
        name: '16-physical-security-policy.md',
        content: `# [COMPANY NAME] Physical Security Policy

**Effective Date:** [DATE]
**Policy Owner:** [CISO]
**Version:** 1.0

## 1. Office Security (If Applicable)
While [COMPANY NAME] utilizes cloud infrastructure, any physical corporate offices must enforce:
- Access control via keycards or biometric scanners.
- A visitor log requiring guests to sign in and be escorted at all times.
- A "Clean Desk" policy requiring all sensitive documents to be locked away at the end of the day.

## 2. Data Center Security
[COMPANY NAME] outsources its data center operations entirely to [AWS / GCP]. We rely on the cloud provider's SOC 2 reports to verify their physical security controls (e.g., armed guards, biometric perimeter fencing, 24/7 CCTV).
`
    },
    {
        name: '17-network-security-policy.md',
        content: `# [COMPANY NAME] Network Security Policy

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
`
    },
    {
        name: '18-employee-security-handbook.md',
        content: `# [COMPANY NAME] Employee Security Handbook

**Effective Date:** [DATE]
**Policy Owner:** [CISO]
**Version:** 1.0

## Welcome to the Team!
Security is everyone's responsibility. Here are your day-to-day requirements:

### 1. Phishing & Suspicious Emails
Always verify the sender's address. If you receive an urgent request for a wire transfer or gift cards, even if it looks like it's from the CEO, **report it immediately.** Do not click links or download attachments from unknown sources.

### 2. Device Security
Do not attempt to disable the [Jamf / Kandji / Intune] management software. Always lock your screen (\`Cmd + Ctrl + Q\` on Mac / \`Win + L\` on Windows) when stepping away from your desk, whether at home, the office, or a coffee shop.

### 3. Reporting Incidents
If you lose your laptop, accidentally email data to the wrong person, or suspect you clicked a bad link, message the security team immediately. You will never be punished for an honest mistake, but hiding an incident is a fireable offense.
`
    },
    {
        name: '19-security-questionnaire-answers.md',
        content: `# [COMPANY NAME] Standard Security Questionnaire Responses

**Effective Date:** [DATE]
**Policy Owner:** [CISO]

*(Use this doc to copy/paste answers into prospect spreadsheets)*

**Q: Where is customer data hosted?**
A: All production infrastructure and customer data is securely hosted inside [AWS / GCP] data centers.

**Q: Is data encrypted at rest and in transit?**
A: Yes. All databases are encrypted at rest using AES-256. All web traffic is encrypted in transit over TLS 1.2+.

**Q: Do you conduct penetration testing?**
A: Yes, [COMPANY NAME] engages an independent, third-party security firm to perform gray-box penetration testing on our web application and API on an annual basis.

**Q: How do you manage employee access?**
A: We utilize centralized SSO via [Okta / Google Workspace]. Access is role-based, mandates MFA, and is reviewed quarterly by management.

**Q: Do you have an Incident Response Plan?**
A: Yes, we maintain a formal, documented Incident Response Plan that dictates notification to impacted customers within 72 hours of a confirmed data breach.
`
    },
    {
        name: '20-risk-register.md',
        content: `# [COMPANY NAME] Risk Register 2026

**Effective Date:** [DATE]
**Policy Owner:** [CISO]

| Risk ID | Description | Likelihood | Impact | Score | Mitigation Strategy | Status |
|---|---|---|---|---|---|---|
| R-01 | Unauthorized access via compromised employee credentials. | 3 | 5 | 15 (High) | Mandatory MFA enforcement via [Okta / Google Workspace]; phishing training. | Mitigated |
| R-02 | Exploitation of unpatched software vulnerability. | 3 | 4 | 12 (Med) | Automated vulnerability scanning on CI/CD pipeline via [GitHub / GitLab]; weekly patching. | Mitigated |
| R-03 | Loss of production database data. | 1 | 5 | 5 (Low) | Automated hourly snapshots in [AWS / GCP] replicated to a secondary region. | Mitigated |
| R-04 | Malicious insider deleting cloud infrastructure. | 1 | 5 | 5 (Low) | Least privilege IAM roles; lack of persistent root access; branch protection rules. | Mitigated |
`
    },
    {
        name: '21-evidence-collection-tracker.md',
        content: `# [COMPANY NAME] Evidence Collection Master List

**Effective Date:** [DATE]
**Policy Owner:** [CISO / CTO / Head of Security]

*(The Auditor will ask for screenshots/exports of the following items to grant you your SOC 2 Report)*

### Human Resources Evidence
- [ ] Export of list of all new hires in last 12 months.
- [ ] Signed background check completion emails for a sample of 3 new hires.
- [ ] Screenshot showing Security Awareness Training system completion percentage (must be ~100%).

### Cloud Infrastructure ([AWS / GCP]) Evidence
- [ ] Screenshot of IAM showing no users have active AdminAccess/Root keys without MFA.
- [ ] Screenshot of RDS/Database settings showing "Encryption at Rest = Enabled".
- [ ] Screenshot of Security Groups / Firewalls demonstrating no DB ports (3306/5432) are open to 0.0.0.0/0.
- [ ] Screenshot of backup configuration showing daily snapshots are active.

### Endpoint & Access Management
- [ ] Export from [Okta / Google Workspace] showing MFA is universally enforced.
- [ ] Export from [Jamf / Kandji / Intune] showing all laptops have FileVault/BitLocker turned ON.
- [ ] Copy of a Jira/Linear ticket showing a terminated employee's access being deactivated within 24 hours.

### Engineering & CI/CD ([GitHub / GitLab])
- [ ] Screenshot of branch protection rules showing "Require at least 1 pull request review before merging".
- [ ] Link to most recent 3rd party Penetration Test report.
- [ ] Sample of a Jira ticket properly linked into a merged PR.
`
    },
    {
        name: '22-system-architecture-template.md',
        content: `# [COMPANY NAME] System Architecture Summary

**Effective Date:** [DATE]
**Policy Owner:** [CTO / VP of Engineering]

## Executive Summary
[COMPANY NAME] provides a cloud-native SaaS application designed for high availability and robust security. Our entire production infrastructure runs on [AWS / Google Cloud / Azure].

## Network Segregation
The network architecture is segmented into logically isolated Virtual Private Clouds (VPCs). 
- **Public Subnet:** Contains only Application Load Balancers (ALB) acting as the single ingress point.
- **Private Subnet:** Houses the compute instances/containers and managed databases. These resources do not have public IP addresses and cannot be reached directly from the internet.

## Data Flow Diagram
\`\`\`mermaid
flowchart TD
    Client((Client Browser)) -->|TLS 1.2+ HTTPS| WAF[Web App Firewall]
    WAF --> ALB[Load Balancer - Public Subnet]
    ALB --> AppServer[App Containers - Private Subnet]
    AppServer -.->|IAM Auth| S3[(Encrypted Object Storage)]
    AppServer -.->|Encrypted Connection| DB[(Primary Database)]
    DB -.->|Replication| StandbyDB[(Failover Database in AZ2)]
\`\`\`

## Monitoring
All application and infrastructure logs are aggregated in real-time. Alerts for critical threshold breaches (e.g., CPU spikes, multiple failed login attempts) immediately page the on-call engineering team.
`
    },
    {
        name: '23-vendor-security-questionnaire.md',
        content: `# [COMPANY NAME] Vendor Security Assessment

**Sender:** [CISO / Vendor Management Team]
**Recipient:** ________________________ (Vendor Representative)
**Date:** [DATE]

*Please complete the following assessment regarding your company's security posture.*

## 1. Governance & Compliance
1. Can you provide a current SOC 2 Type II or ISO 27001 report? (If yes, please attach. If no, please explain your compliance roadmap).
2. Do you have a designated Chief Information Security Officer (CISO) or equivalent role?
3. Are all employees required to undergo criminal background checks prior to employment?

## 2. Technical Security Controls
4. Is all [COMPANY NAME] data encrypted at rest (e.g., AES-256) and in transit (TLS 1.2+)?
5. Do you enforce Multi-Factor Authentication (MFA) for all remote access and administrative tools?
6. Are routine vulnerability scans and annual external penetration tests conducted? 

## 3. Incident Response & Resiliency
7. In the event of a data breach involving our data, what is your guaranteed SLA for notifying us? (We require 72 hours max).
8. Do you maintain geographically redundant backups? How frequently are they tested?
`
    },
    {
        name: '24-incident-tracking-log.md',
        content: `# [COMPANY NAME] Incident Tracking Log

**Effective Date:** [DATE]
**Policy Owner:** [Incident Response Team Lead / CISO]

*This document serves as the official register of security incidents investigated by the IRT.*

| Incident ID | Date Detected | Severity | Description | Containment Action | Resolution / Root Cause | Closed Date |
|---|---|---|---|---|---|---|
| INC-2026-001 | 01/15/2026 | SEV-3 (Low) | Phishing campaign targeted marketing team. | Automated email filter caught the malicious domains. | Educated user on identifying spoofed domains. | 01/15/2026 |
| INC-2026-002 | 02/08/2026 | SEV-2 (High) | Misconfigured S3 bucket temporarily exposed non-sensitive metadata logs. | Block Public Access enabled at account level. | Cloudformation template error. Corrected IaC script and added automated scanner check. | 02/09/2026 |
| | | | | | | |
| | | | | | | |
`
    }
];

// Write the files
templates.forEach(t => {
    fs.writeFileSync(path.join(targetDir, t.name), t.content);
});

console.log("Successfully generated all 24 REALISTIC, multi-page SOC 2 template files in website/templates/");
