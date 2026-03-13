# [COMPANY NAME] Evidence Collection Master List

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
