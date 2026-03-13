const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, 'website', 'templates');

if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
}

const templates = [
    {
        name: '01-information-security-policy.md',
        content: `# [COMPANY NAME] - Information Security Policy
**Date:** [DATE]
**Owner:** [CISO]

## 1. Purpose
The purpose of this Information Security Policy is to define the baseline security requirements for [COMPANY NAME]. It ensures the confidentiality, integrity, and availability of customer data hosted on [AWS / GCP].

## 2. Scope
This policy applies to all employees, contractors, and third-party vendors accessing [COMPANY NAME] systems.

## 3. Roles and Responsibilities
- **[CISO]:** Responsible for the annual review and enforcement of this policy.
- **Employees:** Responsible for adhering to Acceptable Use guidelines and reporting incidents.
`
    },
    {
        name: '02-access-control-policy.md',
        content: `# [COMPANY NAME] - Access Control Policy
**Date:** [DATE]
**Owner:** [CISO]

## 1. Access Provisioning
All access to [COMPANY NAME] production systems ([AWS / GCP]) and corporate applications ([Okta / Google Workspace]) must be provisioned using Role-Based Access Control (RBAC).

## 2. Authentication
- Multi-Factor Authentication (MFA) is mandatory for all system access.
- Passwords must be at least 12 characters and changed annually.

## 3. Access Reviews
[CISO] must conduct a quarterly review of all privileged access rights.
`
    },
    {
        name: '03-incident-response-plan.md',
        content: `# [COMPANY NAME] - Incident Response Plan
**Date:** [DATE]
**Owner:** [Incident Response Team Lead / CISO]

## 1. Phases of Incident Response
1. **Preparation:** Annual table-top exercises and training.
2. **Identification:** Monitoring alerts via Datadog and AWS GuardDuty.
3. **Containment:** Isolating affected instances in [AWS / GCP].
4. **Eradication:** Removing malware or closing vulnerabilities.
5. **Recovery:** Restoring services from clean backups.
6. **Lessons Learned:** Post-mortem document completion within 72 hours.
`
    },
    {
        name: '04-vendor-risk-management-policy.md',
        content: `# [COMPANY NAME] - Vendor Risk Management Policy
**Date:** [DATE]
**Owner:** [CISO \/ Vendor Management Team]

## 1. Vendor Classification
- **Critical:** Vendors processing customer data (e.g., [AWS / GCP]). Requires annual SOC 2 review.
- **High:** Tools with internal data access (e.g., [GitHub \/ GitLab], [Okta \/ Google Workspace]).
- **Low:** Standard operational tools.
`
    },
    {
        name: '05-change-management-policy.md',
        content: `# [COMPANY NAME] - Change Management Policy
**Date:** [DATE]
**Owner:** [CTO \/ VP of Engineering]

## 1. Software Development Life Cycle (SDLC)
All code changes hosted in [GitHub \/ GitLab] must follow these rules before deployment to [AWS / GCP]:
- Must have an associated Jira/Linear ticket.
- Must pass automated CI/CD pipeline tests.
- **Segregation of Duties:** Must receive at least one peer review approval; the developer who authored the code cannot deploy it to production.
`
    },
    {
        name: '06-data-retention-policy.md',
        content: `# [COMPANY NAME] - Data Retention & Disposal Policy
**Date:** [DATE]
**Owner:** [CISO]

## 1. Retention Schedule
- Customer Data: Retained for the life of the contract, deleted within 30 days of termination.
- Audit Logs: Retained for 1 year in cold storage.

## 2. Disposal
Physical and logical media must be securely wiped using industry-standard methods before disposal.
`
    },
    {
        name: '07-disaster-recovery-plan.md',
        content: `# [COMPANY NAME] - Disaster Recovery Plan
**Date:** [DATE]
**Owner:** [CTO \/ VP of Engineering]

## 1. Recovery Objectives
- **Recovery Time Objective (RTO):** 4 hours
- **Recovery Point Objective (RPO):** 1 hour

## 2. Backup Strategy
Database backups in [AWS / GCP] are performed daily and replicated across multiple availability zones.
`
    },
    {
        name: '08-risk-assessment-template.md',
        content: `# [COMPANY NAME] - Risk Assessment Template
**Date:** [DATE]
**Owner:** [CISO]

This document outlines the methodology for identifying, scoring (Likelihood x Impact), and mitigating risks to [COMPANY NAME] operations and data.
`
    },
    {
        name: '09-security-awareness-training-policy.md',
        content: `# [COMPANY NAME] - Security Training Policy
**Date:** [DATE]
**Owner:** [CISO]

All employees must complete security awareness training upon hire and annually thereafter. Phishing simulations will be conducted quarterly.
`
    },
    {
        name: '10-asset-management-policy.md',
        content: `# [COMPANY NAME] - Asset Management Policy
**Date:** [DATE]
**Owner:** [CISO]

All corporate devices must be tracked and managed via [Jamf \/ Kandji \/ Intune]. Endpoints must have encrypted hard drives and screen locks enabled.
`
    },
    {
        name: '11-business-continuity-plan.md',
        content: `# [COMPANY NAME] - Business Continuity Plan
**Date:** [DATE]
**Owner:** [CTO \/ VP of Engineering]

This plan ensures critical business functions can continue during a major disruption, focusing on redundant cloud infrastructure in [AWS / GCP].
`
    },
    {
        name: '12-acceptable-use-policy.md',
        content: `# [COMPANY NAME] - Acceptable Use Policy
**Date:** [DATE]
**Owner:** [CISO]

Outlines what employees can and cannot do with company-issued laptops and software licenses.
`
    },
    {
        name: '13-data-classification-policy.md',
        content: `# [COMPANY NAME] - Data Classification Policy
**Date:** [DATE]
**Owner:** [CISO]

Data is classified into 4 tiers: Public, Internal, Confidential, and Restricted. Processing Restricted data requires explicit [CISO] approval.
`
    },
    {
        name: '14-encryption-policy.md',
        content: `# [COMPANY NAME] - Encryption Policy
**Date:** [DATE]
**Owner:** [CTO \/ VP of Engineering]

- Data at Rest: Encrypted using AES-256.
- Data in Transit: Encrypted using minimum TLS 1.2 across all [AWS / GCP] perimeters.
`
    },
    {
        name: '15-password-policy.md',
        content: `# [COMPANY NAME] - Password Policy
**Date:** [DATE]
**Owner:** [CISO]

Requires complex passwords (12+ chars), prohibits password sharing, and mandates MFA via [Okta \/ Google Workspace].
`
    },
    {
        name: '16-physical-security-policy.md',
        content: `# [COMPANY NAME] - Physical Security Policy
**Date:** [DATE]
**Owner:** [CISO]

Defines access badge requirements and visitor logs for corporate office locations.
`
    },
    {
        name: '17-network-security-policy.md',
        content: `# [COMPANY NAME] - Network Security Policy
**Date:** [DATE]
**Owner:** [CTO \/ VP of Engineering]

Defines VPC architecture, firewall rules, and VPN requirements for accessing [AWS / GCP] production environments.
`
    },
    {
        name: '18-employee-security-handbook.md',
        content: `# [COMPANY NAME] - Employee Security Handbook
**Date:** [DATE]
**Owner:** [CISO]

A quick-reference guide for all employees summarizing clear desk policies, phishing spotting, and how to report incidents.
`
    },
    {
        name: '19-security-questionnaire-answers.md',
        content: `# [COMPANY NAME] - Standard Security Questionnaire Answers
**Date:** [DATE]
**Owner:** [CISO]

Pre-filled answers to the top 50 security questions asked by enterprise buyers regarding [AWS / GCP] hosted environments.
`
    },
    {
        name: '20-risk-register.md',
        content: `# [COMPANY NAME] - Risk Register
**Date:** [DATE]
**Owner:** [CISO]

A log of identified risks (e.g., unauthorized access, data loss), their impact scores, and corresponding mitigation tasks.
`
    },
    {
        name: '21-evidence-collection-tracker.md',
        content: `# [COMPANY NAME] - Evidence Collection Tracker
**Date:** [DATE]
**Owner:** [CISO \/ CTO \/ Head of Security]

Centralized checklist for gathering compliance evidence (screenshots of [AWS / GCP], [GitHub \/ GitLab\/ Bitbucket], and [Jamf \/ Kandji \/ Intune] configs).
`
    },
    {
        name: '22-system-architecture-template.md',
        content: `# [COMPANY NAME] - System Architecture Template
**Date:** [DATE]
**Owner:** [CTO \/ VP of Engineering]

Detailed document outlining the [AWS / Google Cloud / Azure] environment, security boundaries, and data flows.
`
    },
    {
        name: '23-vendor-security-questionnaire.md',
        content: `# [COMPANY NAME] - Vendor Security Questionnaire
**Date:** [DATE]
**Owner:** [CISO \/ Vendor Management Team]

Standardized assessment form sent out to critical third-party vendors and sub-processors.
`
    },
    {
        name: '24-incident-tracking-log.md',
        content: `# [COMPANY NAME] - Incident Tracking Log
**Date:** [DATE]
**Owner:** [Incident Response Team Lead \/ CISO]

The official log for recording suspected and confirmed security incidents, severity levels, and resolution status.
`
    }
];

templates.forEach(t => {
    fs.writeFileSync(path.join(targetDir, t.name), t.content);
});

console.log("Successfully generated all 24 template files in website/templates/");
