# Last-Mile Pharmacy Delivery Platform

## Part 1. Portfolio profile (directory listing)

The listing format is a short profile: name, title, location, years of experience, an About paragraph that names flagship work and impact, companies, and a portfolio link.

| Field | Content |
|---|---|
| **Name** | Nova B. John |
| **Title** | Product Designer |
| **Location** | India |
| **Experience** | 2+ years |
| **Experience includes** | Woodenclouds |
| **Portfolio link** | [Your portfolio URL] |
| **Skill tags** | SaaS, B2B, Enterprise, Dashboard, Mobile App, Logistics, Healthcare, Business Analysis |
| **Availability** | [Open to work / freelance / not looking] |

**About (short, for the listing)**

Nova B. John is a Product Designer with 2+ years of experience at Woodenclouds, designing business software for logistics, healthcare, retail and operations. Nova works across the whole product, from requirements and workflows to dashboards, mobile apps and AI-assisted frontend prototypes. Featured work includes a last-mile pharmacy delivery platform spanning a web portal and a driver app, and a service and e-commerce ecosystem. Known for turning complex, role-heavy workflows into products people can run their day on.

**Meta description (under 160 characters)**

Nova B. John is a Product Designer with 2+ years of experience designing SaaS, dashboards and mobile apps for logistics, healthcare and retail.

**One-line headline options**

- Product designer for complex, multi-role business software.
- I connect design, business needs and technology to turn operations into clear products.

## Part 2. Case study page (hiring-manager version)

Hiring managers skim first, then read for six things: the problem, your exact role, the decisions you made and why, how you worked with others, the impact, and what you learned. This page opens with the problem and follows that order.

# Designing a Last-Mile Delivery Platform for Pharmacies

*One order, five roles, three surfaces: a single system where every order, driver and dollar is visible to the people who need it, and to no one else.*

### The problem statement

**Pharmacy home delivery runs on calls, paper and spreadsheets, so four parties working on the same order never see the same truth.**

Medication delivery is time-sensitive and involves patient data and cash at the door, so every miss is costly: failed deliveries, unbilled fees, unreconciled collections and privacy exposure. Each party felt a different pain on the same order.

| Who | Pain |
|---|---|
| Pharmacies | No reliable way to book, see status or reconcile what they owe |
| Franchise operators | Dispatching by phone, no view of drivers, settling fees and cash by hand |
| Drivers | Missing buzzer codes and door notes, causing failed attempts and repeat trips |
| Head office | No view of revenue, dues or performance across franchises |

> How might we give every party in the delivery chain a tool that fits their context, while keeping one record they all trust?

| | |
|---|---|
| **Role** | [Your title and what you owned end to end] |
| **Platforms** | Web portal, driver mobile app (iOS and Android), marketing site |
| **Tools** | Figma, [add others] |

### 30-second summary

- **Problem:** pharmacies, franchise operators, drivers and head office coordinated one delivery through calls, paper and spreadsheets, so deliveries failed, fees went unbilled and cash went unreconciled.
- **What I did:** [Your specific contribution, e.g. mapped the order lifecycle, defined requirements and permissions, designed the web portal and driver app, and handed off to engineering.]
- **Result:** [Your headline outcome, with a number and how you measured it.]

### My role and ownership

| I owned | I contributed to | Worked with |
|---|---|---|
| [e.g. Workflows and information architecture] | [e.g. Requirements and scope] | [Product owner] |
| [e.g. UX and UI for web portal and driver app] | [e.g. Billing rules] | [Engineers] |
| [e.g. Design specs and handoff] | [e.g. Success metrics] | [Franchise operators and pharmacies] |

Beyond screens, I added value by translating business rules (fee verification, commissions, doorstep collections) into product structure and interface states, which is where this product was hardest.

### Constraints and complexity

- Five roles with strict data boundaries: a pharmacy never sees another pharmacy’s customers, and drivers cannot use the web portal.
- Money moves between pharmacy, franchise and head office, including card, cash and cheque collected at the door.
- Drivers work one-handed, in motion, outdoors.
- Sensitive data: driver licence and SIN, patient addresses, live location.
- Scope discipline: no patient app, no online payments, no automatic pricing and no route optimisation in this release.

### How I learned about users

[Add the evidence: stakeholder interviews, driver ride-alongs, workflow mapping, review of existing spreadsheets and call logs, competitor review. Hiring managers look for what you did, not only what you concluded.]

**Core insight:** every role looks at the same order but needs to decide something different next. I designed around the next action per role per status, not around data tables.

### Process

| Stage | What I did | Evidence to show |
|---|---|---|
| Discover | Mapped the booking-to-settlement journey and each role’s pain | Journey map, stakeholder notes |
| Define | Set goals, non-goals, personas, permissions and success metrics | Personas, scope slide |
| Design | Order status model, flows, web portal, driver app | Flows, wireframes, key screens |
| Validate | [Reviews, prototype tests, field feedback] | Findings and what changed |
| Deliver | Specs and handoff, acceptance criteria | Spec excerpt, QA notes |

### Key decisions and trade-offs

#### 1. Status-driven actions, not a generic order menu

- **Decision:** each role sees only the actions valid for the order’s current status.
- **Why:** it prevents costly mistakes, such as reassigning a delivered order, and keeps screens small.
- **Trade-off:** more state logic to design and test; I documented a status-by-role matrix with engineering.

#### 2. Fee verification stays a human step

- **Options:** price automatically from plan area rates, or let the franchise verify each fee.
- **Decision:** manual verification. One confirmation updates dues, both commission records and collections.
- **Why:** franchises keep control over exceptions, and every invoice figure traces to a deliberate action.
- **Trade-off:** more manual work; automatic pricing is a later candidate once rules are proven.

#### 3. Evidence is mandatory at the door

- **Decision:** delivery needs a signature or photo, and an attempt needs a photo. One adaptive screen changes its requirements by outcome.
- **Why:** it gives pharmacies and franchises a defensible record when a delivery is disputed.
- **Trade-off:** slightly slower stops, offset by a prompt when the driver is within about 100 m of the destination.

#### 4. A check-in gate before any delivery action

- **Decision:** drivers check in at shift start before pickup or delivery.
- **Why:** keeps attendance and availability accurate for dispatch.
- **Trade-off:** one extra step, kept to a single action.

### The solution

[Insert annotated screens for each highlight. Annotate the decision, not just the interface.]

- **Pharmacy booking:** patient records matched by phone inside the pharmacy, duplicate merge, nightly repeat orders.
- **Franchise dispatch:** assign or bulk-assign drivers, delivery managers and drivers claim unassigned orders older than five minutes, live driver tracking on a map.
- **Driver app:** four tabs (Home, Map, Report, Profile), route and one-tap navigation, adaptive delivery update screen.
- **Billing:** dues, invoices and settlements as visible states, PDF invoices, payment-method filters, 1.2% card fee applied to card collections only.
- **Roles:** head office sees all, franchises their network, pharmacies their own data, drivers their assigned orders, delivery managers franchise-wide.

### Impact

[Add measured results. Show baseline, change and how you measured it. If you do not have production data, say so and show how success was defined.]

| Metric | Before | After | How measured |
|---|---|---|---|
| Time to book an order | [ ] | [ ] | [ ] |
| Order-to-assignment time | [ ] | [ ] | [ ] |
| First-attempt delivery rate | [ ] | [ ] | [ ] |
| Fee verification lag | [ ] | [ ] | [ ] |
| Unreconciled collections after 7 days | [ ] | [ ] | [ ] |

Success metrics were defined up front, including 100% proof-of-delivery coverage (enforced by the product), dispatch time, pharmacy adoption (weekly active pharmacies) and driver adoption (check-ins on shift days).

### Collaboration and leadership

[Add 3 to 4 lines: how you worked with the product owner and engineers, a disagreement you resolved with evidence, how you handled feedback from franchises and pharmacies, and anything you led.]

### Reflection

- **What went well:** [e.g. a shared status model kept five roles consistent.]
- **What I would do differently:** settle open product questions (automatic pricing, patient tracking, unused leave screens) before design, define baselines from day one so impact is provable, and test the delivery screen with real drivers earlier.
- **What I learned:** in multi-role products, the hard design problem is the shared model underneath, not any single screen.
- **What is next:** complete push-notification handling, connect website forms, correct marketing copy that mentions patient tracking, and add success-metric reporting.

### What this project demonstrates

| Hiring-manager question | Evidence in this project |
|---|---|
| Can you frame ambiguous problems? | Turned a four-party coordination problem into one order lifecycle |
| Do you think in systems? | Status model, permissions matrix and billing states shared across web and mobile |
| Can you make and defend trade-offs? | Manual fee verification, mandatory proof, check-in gate |
| Do you understand the business? | Commissions, dues, doorstep collections, HST, subscription plans |
| Can you design across devices? | Desk-based web portal and one-handed driver app |
| Do you work with engineers and stakeholders? | [Add your evidence] |
| Can you prove impact? | Defined metrics and targets; [add measured results] |

### Visuals checklist

| Section | Visual to include |
|---|---|
| Problem | Before-state workflow or sketch of the call and spreadsheet process |
| Journey | Six-stage journey with the gate at each stage |
| Decisions | Annotated screens, option sketches, status-by-role matrix |
| Driver app | Home, Map, delivery update in sequence, plus a short screen recording |
| Billing | Fee verification screen and the resulting dues and invoice views |
| Impact | Charts or before and after numbers |
