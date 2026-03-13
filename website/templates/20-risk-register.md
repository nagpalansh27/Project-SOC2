# [COMPANY NAME] Risk Register 2026

**Effective Date:** [DATE]
**Policy Owner:** [CISO]

| Risk ID | Description | Likelihood | Impact | Score | Mitigation Strategy | Status |
|---|---|---|---|---|---|---|
| R-01 | Unauthorized access via compromised employee credentials. | 3 | 5 | 15 (High) | Mandatory MFA enforcement via [Okta / Google Workspace]; phishing training. | Mitigated |
| R-02 | Exploitation of unpatched software vulnerability. | 3 | 4 | 12 (Med) | Automated vulnerability scanning on CI/CD pipeline via [GitHub / GitLab]; weekly patching. | Mitigated |
| R-03 | Loss of production database data. | 1 | 5 | 5 (Low) | Automated hourly snapshots in [AWS / GCP] replicated to a secondary region. | Mitigated |
| R-04 | Malicious insider deleting cloud infrastructure. | 1 | 5 | 5 (Low) | Least privilege IAM roles; lack of persistent root access; branch protection rules. | Mitigated |
