# [COMPANY NAME] Cryptography & Encryption Policy

**Effective Date:** [DATE]
**Policy Owner:** [CTO / VP of Engineering]
**Version:** 1.0

## 1. Data in Transit
All traffic transmitting over public networks, including traffic between load balancers and clients, must be encrypted using Transport Layer Security (TLS) version 1.2 or higher. SSL and TLS versions 1.0/1.1 are explicitly disabled across the [AWS / GCP] environment.

## 2. Data at Rest
All databases, object storage buckets (e.g., S3), and block storage volumes containing Confidential or Restricted data must be encrypted at rest using Advanced Encryption Standard (AES) with 256-bit keys.

## 3. Key Management
Cryptographic keys are managed using the cloud provider's native Key Management Service (KMS). Access to KMS keys is tightly restricted via IAM policies, and key rotation is enabled automatically on an annual basis.
