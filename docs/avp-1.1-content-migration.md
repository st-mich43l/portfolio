# AVP-1.1 content migration

What changed when the site moved to the 2026-12-16 résumé, so that each change can be checked. “Before” is the content in commit `68897e8`.

## Identity

| Item | Before | After |
| --- | --- | --- |
| Headline | DevOps & Platform Engineer | unchanged |
| Disciplines | none | Cloud Architecture · Distributed Systems · Infrastructure Automation |
| Tagline | a slogan | From infrastructure to architecture. From code to production. |
| GitHub | `mach1el` (returned 404) | `st-mich43l`, as in the résumé |
| Hack The Box | `users/83903` | `profile/83903`, as in the résumé |
| HackerRank | missing | added |

## Employment titles

| Employer | Before | After |
| --- | --- | --- |
| Home Credit Vietnam | DevOps Engineer | unchanged |
| INCEPTIONLABS | Operation Engineer | DevOps Engineer |
| PLS | Sysadmin / Operations | System / Operation Engineer |

Dates are unchanged, including the overlap between PLS and INCEPTIONLABS.

## Figures removed

The new résumé does not state these, so they are no longer published.

| Removed claim | Replaced by |
| --- | --- |
| 70% higher operational throughput | nothing |
| 90% fewer IT support tickets (CCSS) | 80% |
| 65% shorter testing and deployment cycles (CallCraft) | “No more manual console changes” |
| 75% less manual setup time | 70% shorter infrastructure deployment |
| 90% faster root-cause analysis | nothing |
| More than 100 microservices | centralized logging across 100+ workloads |
| 2,000+ concurrent calls / CPS | nothing |
| 99.99% availability SLA | nothing (99.95% is for Amazon EKS at INCEPTIONLABS) |
| 50% shorter server setup | Debian provisioning 40 → 8 minutes |

## Figures on the site now

| Figure | Attributed to |
| --- | --- |
| 8 years of engineering career, since December 2018 | career |
| 99.95% service availability | Amazon EKS, INCEPTIONLABS |
| 80% fewer IT support tickets; 20+ users | CCSS, Home Credit Vietnam |
| ~12% monthly infrastructure cost savings | INCEPTIONLABS |
| 90% fewer manual errors; 90% fewer manual operational steps | INCEPTIONLABS |
| 100+ workloads with centralized logging | INCEPTIONLABS |
| Scale-up 30 → 7 minutes; onboarding 1 day → 2 hours | INCEPTIONLABS |
| 20% better utilization; CPU −25%, memory −17%, error rates −30% | INCEPTIONLABS |
| 70% shorter infrastructure deployment | INCEPTIONLABS |
| Debian 40 → 8 minutes; drift 6 → 0 a month; dev environment 1 hour → 5 minutes | PLS |
| 40% better performance after SIP modernization | FE Credit |

## Projects

Order on the home page: ApexVoid Trading Platform (new), CCSS, Infomart Data Stream (new), AWS Kubernetes Modernization, CallCraft, Contact Center Infrastructure Modernization (new). Zalo–Genesys, VPBank and FE Credit are in the full list on `/portfolio/`.

- ApexVoid Trading Platform: architecture and safeguards only, with source and website links. No trading results.
- Infomart Data Stream: three technology labels, because the résumé supports no more.
- CallCraft: the date is omitted; earlier sources disagree (January 2025 and January 2026).
- The customer named on the Kubernetes migration in the résumé is not published.

## Skills removed

Not in the new résumé: Bash, Vagrant, Git, Apache, F5, NoSQL, Kamailio, CEH, Penetration Testing, Selenium, DevSecOps, Ubuntu, CentOS, HTTP/HTTPS, DNS, VPN. Restore any of these only with the owner's confirmation.

## Résumé download

`/resume.pdf` keeps its URL and its previous file. The new source PDF was not copied into the repository.

## Architecture drawings

The CCSS, Zalo–Genesys and OpenSIPS drawings from the old site are shown on the portfolio page again, at the owner's request. Two screenshots from the old site are not restored: the CCSS device mock-up, whose interface text is garbled, and the cluster dashboard, where account and image identifiers can be made out despite the blur.
