# MMS — Maryam Medical Services

MMS is a new, production-oriented digital platform for Maryam Medical Services, a medical equipment business. It will combine a public product and company website with a secure administrative workspace for managing the site's content and business inquiries. This is a new product with its own identity; any existing website is reference material only and does not define the MMS brand or implementation.

> **Project status:** The public website and design system are implemented; inquiry forms are currently frontend-only and the catalog is static. Supabase, authentication, and backend inquiry handling are not yet configured. Phase 1 backend work is authorized in the development repository, but its acceptance criteria remain incomplete until implementation and verification are finished. Roadmap checkboxes must not be marked complete based on documentation or code alone.

## Vision

Build a premium, maintainable, secure, and manageable platform that helps visitors discover medical equipment and helps the MMS team maintain accurate business content without editing source code. The system should be modular enough to grow while remaining economical during development. Free hosting tiers are development options, not an availability guarantee or an assumed production commitment.

### Objectives

- Present products, categories, brands, specifications, availability, and company services clearly on mobile and desktop.
- Help prospective customers find products and contact the company or request a quotation.
- Let authorized staff manage catalog data, site content, contact settings, inquiries, and appearance through an admin dashboard.
- Keep public presentation separate from business logic and privileged administration.
- Store the active website theme persistently and apply it through centralized design tokens.
- Build toward production with reviewed security, backups, monitoring, and a sustainable hosting plan.

### Planned platform features

**Public website:** company information and services; responsive navigation and footer; product/category/brand discovery; search, filtering, and sorting; product details, specifications, images, availability, and related products; quotation and contact forms; business contact channels including WhatsApp when configured; SEO metadata and structured data.

**Administrative workspace:** protected staff access; product, category, brand, and image management; homepage and navigation content; theme editing and preview; business settings and SEO; inquiry and lead tracking; role-based permissions; and activity history. Admin controls must be authorized on the server and in database policies, not merely hidden in the interface.

## Preferred technology and decisions

The following is the preferred stack, subject to compatibility review when implementation begins. No dependencies or versions are selected or installed in Phase 01; package versions should be checked against current official documentation before scaffolding.

| Area | Preferred choice | Reason / constraint |
| --- | --- | --- |
| Web application | Next.js App Router, React, TypeScript strict mode | Server rendering and route-level separation, with typed application code. |
| Styling and components | Tailwind CSS, shadcn/ui, Lucide React | Consistent utility styling, accessible component foundations, and a coherent icon set. |
| Motion | Framer Motion, only where useful | Use sparingly; respect reduced-motion preferences. |
| Data platform | Supabase: PostgreSQL, Auth, Storage, and Row Level Security | Managed backend with SQL migrations, relational data, identity, and private/public storage policies. |
| Forms and validation | React Hook Form and Zod | Typed form state with shared, explicit validation rules; validate again on the server. |
| Hosting and source control | Vercel-compatible deployment and GitHub | Preview/production deployment workflow and versioned source. Commercial plan terms must be checked before choosing a host. |
| Tests | Appropriate unit, integration, browser, accessibility, and security checks | Choose tools that fit the implementation when those phases begin; do not add packages without need. |

Use Server Components by default. Add Client Components for browser-side interaction. Keep privileged operations on trusted server code. Never put a Supabase service-role key, database password, or other secret in browser-visible configuration. Public browser configuration may include only values explicitly designed to be public and protected by correct RLS policies.

## Architecture overview

The application will keep route composition, presentation, domain behavior, validation, and data access distinct. Public routes and admin routes will have separate layouts and access rules. Domain features should own related schemas, types, and UI where that makes boundaries clearer. Shared components should represent actual reuse rather than create abstractions without a use case.

### Proposed directory structure

Adapt this structure to the real requirements during implementation; do not create empty folders just to match the diagram.

```text
src/
  app/
    (public)/
    (auth)/
    admin/
    api/                 # only when a route handler is needed
  components/
    ui/
    layout/
    shared/
    public/
    admin/
  features/
    products/
    categories/
    brands/
    inquiries/
    theme/
    content/
    settings/
    users/
  lib/
    supabase/
    auth/
    security/
    validations/
    utils/
  services/              # server-side use cases and integrations
  hooks/                 # client hooks only where appropriate
  types/
  config/
  styles/                # global CSS and semantic tokens
supabase/
  migrations/
  seed/                  # development-only, non-sensitive seed data
public/
tests/
```

### Data and backend strategy

PostgreSQL will be the source of truth for products, categories, brands, published content, business settings, theme versions, users/roles, and customer inquiries. Relational constraints and indexes should reflect actual query patterns. Schema changes will be committed as reviewed, ordered Supabase migrations. Seed data is for local/development use only and must not masquerade as production content.

Supabase Auth will establish identity. Application roles and permissions will be enforced in trusted server code and by least-privilege PostgreSQL Row Level Security policies. Public read access should be limited to intentionally published data. Inquiry data and administrative records must not be publicly readable. Storage buckets will have explicit visibility, size, and MIME-type rules; uploads need server-side validation and safe handling. External integrations such as email require configured credentials and documented setup; credentials must never be invented or committed.

### Dashboard-controlled theme architecture

The final MMS brand palette and typography will be decided in Phase 02. Components must use semantic tokens rather than scattered literal brand colors. The intended flow is:

1. Keep a safe, version-controlled default theme as a fallback.
2. Store validated theme settings and draft/published state in PostgreSQL.
3. Load the published theme through a server-side data service with a safe fallback on unavailable or invalid settings.
4. Apply the theme as centralized CSS custom properties/design tokens, consumed throughout the UI.
5. Restrict draft changes and publication to authorized administrators; validate values server-side and enforce database policies.
6. Provide preview, save-draft, publish, and restore-default workflows in the future theme editor.

Theme settings will cover primary, secondary, accent, background, surface, text and muted text colors, button colors, typography, and border radius. Previewing a draft must not silently change the public theme. Color values and other settings require validation; user-provided values must not be interpolated into unsafe CSS or markup.

## Security and privacy principles

- Use strict TypeScript and validate all untrusted input at server boundaries (Zod where appropriate).
- Enforce authentication and authorization on the server and in RLS; interface visibility is not an access-control boundary.
- Use least privilege for database roles, storage policies, and staff permissions.
- Keep secrets in local environment files excluded from Git and in the deployment provider's secret manager. Commit only a documented `.env.example` containing placeholder names, never real values.
- Use secure session handling, safe redirects, and generic external error messages; do not return secrets or stack traces to visitors.
- Protect inquiry data as personal/contact information: collect only necessary fields, limit access and retention, and establish an appropriate privacy notice and operational process before launch.
- Do not store patient medical records or clinical data as part of the planned catalog/inquiry scope. If that scope changes, pause to assess legal, security, hosting, and contractual requirements before implementation.
- Validate image type, size, and ownership; restrict uploads and serve them according to explicit storage policy.
- Add rate limiting and abuse controls to public forms before production. Use CSRF protections where the chosen request/session design requires them.
- Review dependencies, permissions, logs, backups, and recovery procedures before launch. Never weaken controls to make an integration work.

## Environment and configuration

Use separate local, preview, and production configuration. Keep secrets out of source control, browser bundles, screenshots, logs, and error responses. Document required variable names and where each is used as integrations are added. Validate required server variables at startup or at the boundary where they are needed; fail clearly without exposing values. Use separate Supabase projects/environments where practical and never point development tools at production by accident.

## Hosting, cost, and continuity

The app must run on managed hosting and must not depend on a developer's computer staying online. Vercel and Supabase are preferred starting points, but final providers and tiers require a commercial-use, privacy, region, quota, and reliability review before production.

**Free tiers are for development or evaluation, not a 24/7 production promise.** As checked on 2026-12-05, Supabase documents Free-plan usage quotas, automatic pausing of low-activity projects after about a week, and no automatic database backups on Free. Its current published examples include 500 MB database size per project, 1 GB file storage, and 5 GB egress; limits and plan terms can change. Manual database exports and off-site copies are required if using Free, and restoration must be periodically rehearsed. See [Supabase pricing](https://supabase.com/pricing), [project pausing](https://supabase.com/docs/guides/platform/free-project-pausing), and [database backups](https://supabase.com/docs/guides/platform/backups).

Vercel's Hobby terms are for personal, non-commercial use. MMS is a business platform, so do not assume Hobby is suitable for its production deployment; select a commercially permitted Vercel plan or evaluate another provider. Usage limits, available features, pricing, and terms can change. See [Vercel pricing](https://vercel.com/pricing), [Hobby plan](https://vercel.com/docs/plans/hobby), and [platform limits](https://vercel.com/docs/limits).

Before launch, establish a budget owner and alerts, estimate image/database/bandwidth and function usage, document quotas, schedule database and media backups, test restores, and choose a paid/alternate tier before free limits threaten service. Confirm the provider's current availability commitments and data handling terms; do not promise guaranteed uptime without a contractual basis. Upgrade when commercial terms, required availability, backups, support, compliance, traffic, or storage exceed free-tier suitability. Exact prices and limits must be rechecked during deployment planning.

## Development conventions and workflow

- Follow the existing architecture and naming conventions; keep changes focused on the active phase.
- Prefer small, typed modules and server-side business logic. Avoid duplicating validation or embedding privileged operations in UI components.
- Keep secrets and customer data out of fixtures, logs, and commits. Use clearly labeled, synthetic development data only when needed.
- Add or update documentation when configuration or operation changes.
- For each phase: read this README, inspect current work, define the phase scope, implement only that phase, run relevant checks, fix introduced issues, verify its acceptance criteria, then request/record acceptance before checking its box.
- Never mark a phase complete because code exists alone. Do not start a later phase until explicitly authorized.
- Preserve working implementations. Ask before destructive changes or removing existing features.

## 10-phase roadmap and acceptance criteria

### [ ] Phase 01 — Project Foundation & Architecture

**Scope:** Define project vision and requirements; document architecture, technology decisions, project structure, coding and security standards, environment strategy, backend and theme architecture, development workflow, infrastructure constraints, roadmap, and phase acceptance criteria.

**Acceptance criteria:** Root README covers the vision and features, preferred stack and boundaries, proposed structure, database/backend approach, database-driven theme approach, security/privacy principles, environment handling, honest hosting and backup limitations, phase workflow, and all ten phases with explicit acceptance criteria. Workspace has been inspected. No later-phase implementation has started. README has been reviewed for consistency. Phase checkbox is checked only after verification and acceptance.

### [x] Phase 02 — Design System & Brand Identity

**Scope:** Establish a new MMS brand direction, logo direction, final palette, typography, spacing/layout tokens, responsive rules, reusable UI foundations, navigation/footer patterns, and theme customization design.

**Acceptance criteria:** Brand and design decisions are documented; accessible semantic tokens and reusable foundations are implemented; responsive rules and reduced-motion behavior are defined; a centralized theme architecture is demonstrated; no unexplained per-component brand color duplication remains; desktop, tablet, and mobile layouts receive a design review.

### [ ] Phase 03 — Database, Backend & Authentication

**Scope:** Configure Supabase environments, relational schema and migrations, Auth, authorization, RLS, safe storage, backend services, and required environment variables.

**Acceptance criteria:** Reviewed migrations create the agreed schema; relationships, constraints, and indexes support defined queries; authentication and role authorization work; RLS tests prove public, staff, and unauthorized access boundaries; storage policies and upload validation are verified; secrets are absent from client bundles and Git; setup and recovery instructions are documented.

### [ ] Phase 04 — Public Website & Homepage

**Scope:** Build responsive navigation, homepage hero, company introduction, featured products, categories, services, trusted brands, contact section, and reusable footer; connect approved content sources.

**Acceptance criteria:** Homepage sections render from the intended content source with clear loading, empty, and error behavior; navigation and contact links work; key layouts are reviewed on phone, tablet, and desktop; keyboard and accessibility checks find no blocking issues; public theme tokens are applied consistently.

### [ ] Phase 05 — Product Management & Catalog

**Scope:** Implement product listing/details, categories, search, filters, sorting, specifications, multiple images, related products, availability, and SEO-friendly URLs.

**Acceptance criteria:** Catalog pages use persisted product data; search/filter/sort and product navigation work; unavailable or missing data is handled clearly; product images and specifications are accessible and responsive; stable, unique URLs and metadata are generated; database queries and public read policies are reviewed.

### [ ] Phase 06 — Admin Dashboard & CMS

**Scope:** Implement secure admin access and overview; product/category/brand/image/content/navigation/settings CRUD; database-backed theme editor; roles and permissions; and activity history.

**Acceptance criteria:** Unauthorized users cannot access admin pages or sensitive operations; authorized roles have only their granted permissions; CRUD changes persist and validate; theme draft preview, save, publish, and restore-default flows work without unsafe CSS; business settings persist; important actions are audited; operational error and confirmation states are present.

### [ ] Phase 07 — Business Operations & Inquiry System

**Scope:** Implement quotation and customer inquiry submission/tracking, inquiry status/history, contact records and leads, WhatsApp links, and configured email notifications.

**Acceptance criteria:** Public forms validate and provide success/error states; submissions are stored privately with abuse controls; staff can search and update allowed inquiry states; status/history are auditable; notification integrations use real configured credentials and handle failures safely; privacy and retention behavior is documented.

### [ ] Phase 08 — Advanced Features & Integrations

**Scope:** Add advanced SEO, analytics, structured data, sitemap/robots behavior, email service integration, extended settings/activity monitoring, and measured performance improvements.

**Acceptance criteria:** SEO outputs (metadata, structured data, sitemap, robots) are valid and reflect publish state; analytics respects the selected privacy approach; email and other integrations are configured and failure-tested; monitoring is actionable without leaking sensitive data; performance work is supported by measurements and does not regress core behavior.

### [ ] Phase 09 — Security, Testing & Optimization

**Scope:** Complete unit, integration, end-to-end, authz, database-security, form, responsive, accessibility, and performance validation; error handling; backup/recovery; and production-readiness review.

**Acceptance criteria:** Relevant automated suites pass; security checks demonstrate authentication, authorization, and RLS boundaries; critical forms and failure states are exercised; accessibility and responsive reviews have no unresolved launch-blocking findings; performance is measured against agreed targets; backup restoration is rehearsed; production risks and resolutions are recorded.

### [ ] Phase 10 — Deployment & Production Launch

**Scope:** Configure production hosting/domain/environment, apply migrations, configure storage/auth, monitoring and backups, run acceptance checks, and complete operational documentation.

**Acceptance criteria:** Production environment uses commercial-appropriate terms and reviewed settings; migrations and storage policies are applied; domain, TLS, auth redirects, secrets, monitoring, backup schedule, and tested restore process are verified; final mobile and desktop acceptance checks pass; launch runbook and rollback/recovery steps are documented; launch is explicitly approved.

## External dependencies and open decisions

- Final MMS logo, palette, typography, and brand voice: decided in Phase 02.
- Supabase project/organization and deployment accounts, domains, and credentials: supplied/configured by the project owner when the relevant phase begins; never commit secrets.
- Production hosting tier/provider, data region, budget, uptime needs, and backup retention: decide before production deployment.
- Email provider and sending domain; privacy notice, data retention, and applicable jurisdictional requirements: decide before enabling production inquiry handling.
- Product catalog content, approved product images, business contact details, and final copy: supplied/approved before publishing.

---

This README is the source of truth for the project roadmap. Keep phase checkboxes unchecked until the phase is implemented, verified against its acceptance criteria, and accepted. When updating status, change only that phase's checkbox; keep the roadmap intact and do not add progress essays or changelogs here.
#   M a r y a m - M e d i c a l - S e r v i c e s  
 
