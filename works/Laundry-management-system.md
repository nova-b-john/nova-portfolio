# Laundry Management System for Multi-Store Businesses

*One system from counter to doorstep, plus a simple way for customers to track their laundry.*

### Problem

**A laundry order crosses billing, processing, payment and delivery, and nobody can see where it is or what is still owed.**

Staff lose time billing at the counter, the floor cannot see basket capacity, managers cannot see pending payments across stores, and customers phone to ask if their clothes are ready. [Validate with your research notes.]

> How might we run a whole laundry from one system, with every order's status, balance and next step clear to the people who need it?

### Overview

| | |
|---|---|
| **Role** | [Your title and what you owned] |
| **Team and timeline** | [Team size, duration] |
| **Platforms** | Desktop and tablet admin system, customer web app (mobile, tablet, desktop) |
| **Users** | Owner, store manager, employee, delivery staff, customer |
| **Tools** | Figma, [add others] |

### Constraints

- Walk-in and pickup orders share one lifecycle.
- Part payment is allowed, but an order closes only when payment rules are met.
- Owner sees all stores; staff see only their own.
- Customers use the web app without an account, and do not pay online.
- Laundry only: no cleaning services or product sales.

### Research and insight

[Add what you did: observation, interviews, process review, competitor review.]

**Insight:** an order is a promise with a state. I designed each role's view around the order's stage and the balance due, not around separate modules.

### Process

Mapped the order journey, defined roles and permissions, designed flows and screens, [validated with ...], then handed off with acceptance criteria.

### Key decisions

| Decision | Why | Trade-off |
|---|---|---|
| Counter billing in one short flow: customer, category, service, bill, receipt with barcode | Speed at a busy counter | Larger price list to set up |
| Baskets grouped by process, with item limits and full warnings | Floor staff think in loads, not orders | One more concept to learn |
| Payment tied to status: auto-moves to ready when paid, cannot close with a balance | Staff never calculate handover eligibility | Less counter flexibility |
| Store-scoped access and role-fit dashboards | Focus and protection of finance and settings | More role variations |
| Customer web app with no login: track by order ID, send pickup enquiry | Removes status calls without accounts | No online payment this release |

### Solution

[Insert 3 to 5 annotated screens: billing, baskets, order detail, customer tracking, finance.]

Also covers stock, purchasing, deliveries, ledgers and GST reports.

### Impact

[Add before and after numbers and how you measured them. If none, state the acceptance criteria met.]

| Metric | Before | After |
|---|---|---|
| Time to bill an order | [ ] | [ ] |
| Status enquiry calls | [ ] | [ ] |
| Enquiry-to-order conversion | [ ] | [ ] |

### Collaboration

[2 to 3 lines: who you worked with, a disagreement resolved with evidence.]

### Reflection

- **Learned:** in operations software, the best interface tells people the next step.
- **Next time:** settle currency, tax and role questions earlier, validate baskets with floor staff, and set baselines before launch.
