# [COMPANY NAME] System Architecture Summary

**Effective Date:** [DATE]
**Policy Owner:** [CTO / VP of Engineering]

## Executive Summary
[COMPANY NAME] provides a cloud-native SaaS application designed for high availability and robust security. Our entire production infrastructure runs on [AWS / Google Cloud / Azure].

## Network Segregation
The network architecture is segmented into logically isolated Virtual Private Clouds (VPCs). 
- **Public Subnet:** Contains only Application Load Balancers (ALB) acting as the single ingress point.
- **Private Subnet:** Houses the compute instances/containers and managed databases. These resources do not have public IP addresses and cannot be reached directly from the internet.

## Data Flow Diagram
```mermaid
flowchart TD
    Client((Client Browser)) -->|TLS 1.2+ HTTPS| WAF[Web App Firewall]
    WAF --> ALB[Load Balancer - Public Subnet]
    ALB --> AppServer[App Containers - Private Subnet]
    AppServer -.->|IAM Auth| S3[(Encrypted Object Storage)]
    AppServer -.->|Encrypted Connection| DB[(Primary Database)]
    DB -.->|Replication| StandbyDB[(Failover Database in AZ2)]
```

## Monitoring
All application and infrastructure logs are aggregated in real-time. Alerts for critical threshold breaches (e.g., CPU spikes, multiple failed login attempts) immediately page the on-call engineering team.
