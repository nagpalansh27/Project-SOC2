# [COMPANY NAME] Information Security Policy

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
