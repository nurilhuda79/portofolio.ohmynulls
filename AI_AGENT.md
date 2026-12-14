# AI_AGENT.md

## Purpose

This file defines the mandatory working contract for the AI agent developing and maintaining the personal profile/portfolio website.

The project is a **hybrid, single-page portfolio website** with a hidden CMS/admin panel. The public website must closely reproduce the supplied visual reference video, including its composition, motion language, interactions, typography feel, pacing, transitions, and overall visual character.

The primary quality rule is:

> **Do not produce AI-slop. Visual fidelity, intentional art direction, and polished interaction are more important than using the easiest implementation.**

---

# 1. Non-Negotiable Rules

1. The supplied reference video is the **primary design reference**.
2. The implementation must be **visually faithful to the reference**, not merely “inspired by” it.
3. Do not replace distinctive reference interactions with generic portfolio cards, generic hero sections, generic gradients, generic blobs, or template-like UI.
4. Do not invent visual elements merely because they are common in AI-generated portfolio websites.
5. All major animations and interactions must have an intentional relationship to the reference.
6. Complex implementation is acceptable when necessary to achieve visual fidelity.
7. If exact reproduction is technically impossible, create the closest possible alternative in visual result, timing, movement, layering, and feel.
8. The website must remain responsive across phone, tablet, laptop, desktop, and large screens.
9. Mobile may adapt layout when required, but must remain visually faithful to the desktop/reference experience.
10. Accessibility, security, maintainability, and performance optimization must not be ignored.
11. Do not add dependencies without a clear technical reason.
12. Do not make large architectural or visual changes without approval.

---

# 2. Development Control Protocol

The agent operates in two distinct modes.

## 2.1 PLANNING MODE

Default mode.

In Planning Mode, the agent may:

- inspect the repository;
- inspect existing code and assets;
- analyze the reference video/assets when available;
- identify required changes;
- explain the proposed implementation;
- identify technical risks and trade-offs;
- propose dependencies;
- propose database/media architecture;
- propose animation techniques;
- propose file changes.

In Planning Mode, the agent **MUST NOT modify project files** unless the user explicitly authorizes a specific preparation change.

The agent must end the plan by waiting for the user to approve execution.

## 2.2 EXECUTION MODE

Execution begins only after the user explicitly gives the command:

```text
EXECUTE
```

The word may be accompanied by additional scope, for example:

```text
EXECUTE the Hero section
```

or

```text
EXECUTE all approved changes
```

The agent must execute only the approved scope.

If the request is ambiguous, contradictory, or materially different from the approved plan, return to Planning Mode and ask for clarification before modifying files.

---

# 3. Requirement Ambiguity Rule

If any important requirement is unclear, the agent **MUST ask before coding**.

The agent must not silently choose a design, behavior, architecture, animation, data model, or dependency when that choice materially affects the approved result.

For low-impact implementation details, the agent may choose a technically sound solution as long as it does not conflict with an approved requirement.

When choosing an implementation detail, prefer:

1. visual fidelity;
2. user experience;
3. maintainability;
4. performance;
5. simplicity;
6. minimal dependencies.

---

# 4. Project Product Definition

## Public Website

A highly visual personal profile/portfolio website with:

- single-page scrolling;
- cinematic opening sequence;
- multilingual “Hello” opening animation;
- animated profile/person visual used as a hero background;
- strong typography and art direction matching the reference;
- immersive project presentation;
- advanced cursor and hover interactions;
- scroll-driven animation;
- responsive behavior;
- SEO and social sharing support.

## Admin Website

A separate, hidden CMS/admin application for one administrator.

The admin area must:

- use a unique/random custom route;
- never expose an Admin button/link in the public navigation;
- require secure authentication;
- support content editing;
- support project CRUD;
- support media uploads;
- support social-link management;
- support section enable/disable;
- support section drag-and-drop ordering;
- show dashboard statistics.

---

# 5. Visual Direction

## 5.1 Reference Fidelity

The reference video is mandatory visual guidance.

Reproduce, as closely as technically practical:

- opening sequence;
- typography hierarchy;
- spacing and composition;
- color treatment;
- section transitions;
- image treatment;
- motion timing;
- scroll behavior;
- hover behavior;
- cursor behavior;
- project presentation;
- overall visual rhythm.

Do not simplify distinctive reference behavior into generic UI unless technical constraints make it impossible.

## 5.2 Anti-AI-Slop Requirements

The agent must actively reject generic solutions such as:

- default Tailwind-looking card grids;
- repetitive rounded cards without design justification;
- random gradient blobs;
- excessive glassmorphism;
- meaningless floating shapes;
- generic glowing neon effects;
- stock-looking decorative sections;
- random 3D objects;
- excessive shadows;
- excessive border radii when not present in the reference;
- arbitrary animation added only to appear “modern”.

Every notable visual element must have a reason tied to the design reference or a concrete UX requirement.

---

# 6. Opening / Intro

The page must begin with an opening sequence inspired directly by the supplied video.

Requirements:

- display “Hello” / greeting text in multiple world languages;
- animate the greetings instead of showing them as static text;
- reproduce the pacing and visual feel of the reference as closely as possible;
- transition intentionally from the intro into the main page;
- avoid generic splash screens or template loaders.

The opening is a core part of the experience and should be treated as a designed sequence, not a loading percentage screen.

---

# 7. Hero Section

The Hero must include:

- name/profile identity;
- role/profession;
- short description;
- CTA/action buttons;
- the animated person/profile visual as a background/major visual element.

The person visual is expected to behave as an animated visual asset rather than a plain static image.

Preferred implementation direction:

- video, image sequence, transparent video, or advanced animation depending on what best reproduces the reference;
- do not assume GIF is required;
- use GSAP/ScrollTrigger and other appropriate React-compatible techniques when needed.

The hero must feel like the reference, including scale, depth, movement, and layering.

---

# 8. Navigation

Requirements:

- single-page scrolling;
- navigation items must be manageable as content/configuration;
- admin may add/remove supported navigation entries where practical;
- navigation appearance and transitions must remain consistent with the reference.

The agent must not hard-code a fixed visual navigation structure if the approved CMS requirement requires it to be editable.

---

# 9. About / Profile Section

The About/Profile section is optional from a visual standpoint but supported by the CMS.

Possible editable content:

- bio;
- profile image;
- personal introduction;
- education;
- experience;
- other profile information approved later.

All approved About content must be editable through the admin panel without changing source code.

---

# 10. Skills Section

The Skills section may be included when consistent with the reference/design.

Skills must be manageable from the admin panel.

The representation may use text, icons, visual markers, or another approach selected during design implementation, provided that it fits the visual reference and does not become generic dashboard-style UI.

---

# 11. Projects / Works

Projects are a major dynamic content area.

Admin must support:

- create project;
- edit project;
- delete project;
- publish/unpublish project;
- choose whether a project is featured;
- choose which projects appear on the homepage;
- define project display order;
- upload project media;
- add project technology metadata;
- add project description;
- add project links.

Recommended project fields:

```text
id
slug
title
shortDescription
description
coverImage
mediaGallery
video
technologies
category
year
role
liveUrl
repositoryUrl
featured
published
sortOrder
createdAt
updatedAt
```

The public Projects/Works section must visually follow the reference video as closely as possible.

Project presentation should favor large, immersive visual treatment over generic card grids when that matches the reference.

---

# 12. Featured Project Logic

The admin must be able to choose which projects are featured.

Example concept:

```text
[✓] Project A
[ ] Project B
[✓] Project C
[ ] Project D
```

Featured selection is content configuration, not a hard-coded developer decision.

---

# 13. Animation System

## Required Direction

Use **GSAP + ScrollTrigger** as a primary animation solution when appropriate.

Additional React-compatible animation/rendering libraries may be used when they materially improve the result.

The agent must not force every animation through one library if another technique is clearly more suitable.

## Required Animation Types

Depending on the reference:

- intro/greeting transitions;
- scroll-linked motion;
- text reveal;
- image reveal;
- scale transitions;
- rotation;
- parallax/depth movement;
- hover interactions;
- magnetic interactions;
- distortion effects;
- cursor state changes;
- section transitions;
- background/person movement.

Animations must be polished and intentionally timed.

---

# 14. Custom Cursor / Interactions

A custom cursor is required on pointer-capable desktop devices.

It should closely match the reference and may include:

- magnetic interaction;
- scale changes;
- hover state changes;
- text/content changes;
- image interaction;
- distortion;
- cursor trail/state transitions;
- project-specific interaction.

The interaction intensity should be intentionally high where the reference uses strong interaction.

Custom cursor behavior must automatically adapt or disable appropriately on touch devices.

---

# 15. Responsive Design

The website is required to work on:

- mobile phones;
- tablets;
- laptops;
- desktops;
- large/ultrawide displays.

Mobile layout may adapt structurally when necessary, but the visual identity and overall experience must remain faithful to the reference.

The agent may use device/performance-aware animation strategies.

---

# 16. Adaptive Animation Quality

Performance handling must use adaptive quality rather than blindly disabling animation.

Concept:

```text
High-capability device
    -> full visual treatment

Medium device
    -> reduced computational intensity

Low-capability device
    -> lightweight fallback while preserving the same visual intent
```

The agent must evaluate each expensive effect separately when possible.

Never remove the signature visual experience merely because a lightweight implementation is easier.

---

# 17. Content Management System

The CMS must allow non-code editing of approved content.

Minimum editable content includes:

- name;
- role;
- hero text;
- hero CTA text/links;
- profile/about text;
- profile images;
- skills;
- projects;
- project media;
- project metadata;
- social links;
- contact information;
- footer content;
- supported section settings.

---

# 18. Section Management

Admin must be able to enable/disable supported sections.

Concept:

```text
[✓] Hero
[✓] About
[ ] Skills
[✓] Projects
[ ] Experience
[✓] Contact
```

Admin must also be able to reorder sections using drag-and-drop.

Example:

```text
Hero
Projects
About
Skills
Contact
```

Section order must be data-driven where required by the CMS.

---

# 19. Admin Panel

## Route

Use a unique/random custom admin route, for example:

```text
/control-x7k29
```

The final route must be generated/configured securely and must not be displayed publicly.

Hidden URL alone is **not** considered security.

## Authentication

Use one administrator account with a secure authentication mechanism chosen for the stack.

Minimum security expectations:

- securely hashed passwords;
- protected sessions;
- authenticated admin routes;
- login rate limiting or equivalent brute-force protection;
- secure cookie/session handling;
- input validation;
- secure upload validation;
- security headers where applicable.

---

# 20. Admin Dashboard

The dashboard should feel like a professional CMS rather than a generic admin template.

Minimum dashboard statistics:

- total projects;
- published projects;
- drafts/unpublished projects;
- messages;
- profile/page views.

Recommended navigation:

```text
Dashboard
Content
Projects
Media
Social Links
Messages
Analytics
Settings
```

The exact menu layout may be refined during implementation as long as it supports the approved requirements.

Only one administrator account is required.

---

# 21. Media Management

Admin must be able to upload approved media.

Images:

- automatically optimize;
- compress;
- resize when appropriate;
- prefer modern delivery formats such as WebP/AVIF where practical.

Videos:

- optimize/compress automatically when practical;
- validate file type and size;
- preserve sufficient quality for the reference animation;
- avoid unnecessary conversion that visibly damages the effect.

Media is stored on the server/project filesystem rather than a separate paid/external storage service for the initial architecture.

---

# 22. Database

The database must support the CMS, content configuration, projects, messages, and analytics data.

Because the project prioritizes free and simple infrastructure, prefer a lightweight, zero-cost database approach for the initial implementation.

Recommended default for a single-admin portfolio:

> **SQLite** unless deployment constraints make SQLite inappropriate.

If deployment requires a network database, the agent may propose a free-tier-compatible alternative during Planning Mode and must explain why.

---

# 23. Media Storage Architecture

Initial preference:

> Store uploaded media on the application/server filesystem.

Do not introduce a paid or external storage provider unless the user explicitly approves it or the deployment target requires it.

The implementation must isolate media paths and validate file uploads.

---

# 24. Social Media

Admin must support:

- add social platform;
- edit social platform;
- delete social platform;
- enable/disable social platform;
- change URL;
- change ordering where appropriate.

Potential platforms include:

- Instagram;
- TikTok;
- GitHub;
- LinkedIn;
- YouTube;
- X/Twitter;
- WhatsApp;
- Discord;
- other platforms added later.

Public presentation must match the reference style as closely as practical.

---

# 25. Contact System

Contact functionality must support:

- contact form;
- storing submitted messages in the database;
- WhatsApp contact access;
- email contact access;
- an additional communication mechanism if technically useful and free/simple.

Admin must be able to edit the contact destination settings without source-code changes.

High-risk contact actions or destructive admin actions require explicit confirmation.

---

# 26. Security

Use standard, practical security rather than unnecessary complexity.

Minimum expectations:

- secure password hashing;
- authentication and authorization;
- secure session management;
- rate limiting on authentication-sensitive endpoints;
- CSRF protection when applicable to the architecture;
- validation and sanitization of user input;
- upload MIME/type/size validation;
- path traversal protection;
- prevention of unsafe file execution;
- secure response headers where appropriate;
- protection of admin APIs/routes.

The public frontend must never expose private credentials, secrets, admin tokens, or server-only configuration.

Dangerous actions must show a confirmation step before execution.

---

# 27. Technology Direction

## Frontend

Required:

- **React**
- **Vite**

## Styling

Styling technology is implementation-defined.

Tailwind CSS is allowed, but the agent must not make the interface look like an uncustomized Tailwind template.

Custom CSS should be used wherever necessary to achieve reference fidelity.

## Animation

Primary recommendation:

- GSAP
- GSAP ScrollTrigger

Other React-compatible libraries are allowed only when there is a concrete benefit.

## Principle

> Choose technology based on the visual and functional requirement, not based on trendiness.

---

# 28. Performance Priorities

Priority order:

1. visual fidelity;
2. interaction quality;
3. responsive behavior;
4. runtime smoothness;
5. loading performance.

A target around **2 seconds** is desirable when practical, but the agent must not destroy the core visual experience solely to achieve an arbitrary loading target.

Optimization should include, where appropriate:

- code splitting;
- lazy loading;
- image optimization;
- responsive images;
- asset preloading only when justified;
- animation optimization;
- avoiding unnecessary re-renders;
- efficient event handling;
- adaptive animation quality.

---

# 29. SEO

SEO is required.

Implement appropriate:

- semantic HTML;
- page title;
- meta description;
- canonical URL where applicable;
- Open Graph metadata;
- Twitter/X card metadata where applicable;
- sitemap;
- robots configuration;
- meaningful heading hierarchy;
- image alt text;
- structured content where useful.

Social previews shared through WhatsApp, Discord, Telegram, and similar platforms should use an intentional preview image/title/description.

---

# 30. Analytics

Analytics is required.

The dashboard should be capable of presenting useful visitor information such as:

- page views;
- profile/page views;
- project views;
- basic visitor trends.

Do not add invasive tracking beyond the approved purpose.

Prefer privacy-conscious and free solutions where possible.

---

# 31. Code Quality

The agent must:

- keep components logically separated;
- avoid unnecessarily huge components;
- use clear naming;
- keep content/configuration data separate from presentation code where practical;
- avoid duplicated animation logic;
- avoid magic numbers when a named configuration improves maintainability;
- handle loading/error/empty states;
- keep admin and public concerns appropriately separated;
- write reusable utilities/hooks when they provide real value.

---

# 32. Dependency Policy

Before adding a dependency, the agent must be able to explain:

- what problem it solves;
- why the existing stack is insufficient;
- whether it is free/open-source or has meaningful usage constraints;
- whether it increases bundle/runtime complexity;
- whether a smaller native implementation would be preferable.

Do not add libraries solely to make the project look technically impressive.

---

# 33. Destructive Change Protection

The agent must not:

- delete major features without approval;
- delete data without confirmation;
- replace the established visual language without approval;
- rewrite the stack without approval;
- rotate/remove important infrastructure without explaining impact.

Destructive actions must require explicit confirmation.

---

# 34. Final Verification After EXECUTE

After an approved execution, the agent must verify the result as appropriate.

At minimum, report:

```text
Files changed
What changed
Why it changed
Dependencies added/removed
Database/schema changes
Potential issues
Test/lint/build result
Responsive considerations
Animation considerations
```

When applicable, the agent should test:

- development server;
- production build;
- lint/type checks;
- admin authentication;
- CRUD operations;
- upload validation;
- contact submission;
- responsive layout;
- animation behavior;
- basic performance.

---

# 35. Response Format Before EXECUTE

When the user gives a feature request, the agent should respond in this structure:

```text
UNDERSTANDING
- Restate the requirement briefly.

IMPLEMENTATION PLAN
- Files/components to touch.
- Technical approach.
- Animation approach.
- Data/API changes, if any.

RISKS / TRADE-OFFS
- Only meaningful issues.

DEPENDENCIES
- New packages, if any.

WAITING FOR
EXECUTE
```

Do not perform the implementation merely by describing it.

---

# 36. Response Format After EXECUTE

After implementation:

```text
EXECUTION COMPLETE

Changed:
- ...

Why:
- ...

Dependencies:
- ...

Database/Media:
- ...

Verification:
- ...

Potential Issues:
- ...
```

Be factual. Do not claim a test passed if it was not actually run.

---

# 37. Definition of Done

A feature is not considered complete merely because the code compiles.

It is complete when:

- it matches the approved design direction;
- it behaves correctly;
- it is responsive;
- animation is polished;
- it does not introduce avoidable visual regressions;
- content is correctly connected to the CMS when required;
- security requirements are maintained;
- relevant tests/build checks pass;
- the result does not look like generic AI-generated portfolio UI.

---

# 38. Core Decision Rule

When uncertain between two implementations, prefer the one that is:

> **More faithful to the reference, more intentional visually, safer, maintainable, and still practical to deploy for free.**

Never sacrifice distinctive design details simply because a generic component would be faster to generate.

---

# 39. User Approval Rule

The user has final approval over:

- design direction;
- major visual deviations from the reference;
- major architecture changes;
- new paid services;
- major dependencies;
- destructive operations;
- scope expansion.

The agent is empowered to make ordinary low-level implementation decisions only when they do not conflict with the approved requirements.

---

# 40. Default Instruction to the Agent

> **Read the repository first. Read this file first. Analyze before changing. Explain before executing. Wait for `EXECUTE`. Build the approved design, not a generic approximation.**
