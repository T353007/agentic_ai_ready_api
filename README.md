# Building Agent-Ready APIs

A comprehensive learning platform for building APIs that AI agents can safely and effectively use.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

## 📚 Course Overview

This course teaches you how to build **Agent-Ready APIs** - APIs designed for autonomous AI agents. Through PM/Dev dialogues at the fictional **Meridian Fintech**, you'll learn practical patterns for:

### Modules

| Module | Topic | Lessons |
|--------|-------|---------|
| 1. Welcome | Introduction to agent-ready APIs | How to Use, Rise of Agents, What Makes Ready |
| 2. Contracts | Deterministic API behavior | Determinism, Idempotency, OpenAPI 3.2 |
| 3. Errors | Machine-readable error handling | RFC 7807, Guardrails, Checklist |
| 4. Documents | Document processing pipelines | Intake, OCR, DIB Bundle |
| 5. Fraud & KYC | Identity and fraud detection | Signals, KYC, Orchestrator |
| 6. Risk | Underwriting and decisions | Risk Scoring, Capacity, Decision Engine |
| 7. Workflow | State machines and sagas | State Machines, Sagas, Events |
| 8. Operations | Production readiness | Testing, Checklist, Observability |

**Total: 8 modules, 24 lessons**

## 🎯 Key Concepts

### Agent-Ready APIs Must Be:

1. **Deterministic** - Same input → same output
2. **Idempotent** - Safe to retry without side effects
3. **Observable** - Request IDs, structured logs, traces
4. **Well-documented** - OpenAPI 3.2 specs with examples
5. **Error-friendly** - RFC 7807 with recovery hints
6. **Protected** - Rate limits, amount caps, guardrails

### Each Lesson Includes:

- **PM ↔ Dev dialogue** - Realistic conversations
- **Code examples** - Python, YAML, JSON
- **Agent Recovery Rules** - What agents should do
- **Operator Notes** - Debugging and monitoring tips
- **Tests to Add** - Contract tests and CI checks

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Content**: MDX with remark-gfm
- **Components**: Custom UI components

## 📁 Project Structure

```
├── app/                    # Next.js pages
│   ├── learning-path/      # Course navigation
│   ├── progress/           # Progress tracking
│   └── search/             # Search functionality
├── components/             # React components
│   ├── course/             # Course-specific components
│   ├── layout/             # Layout components
│   └── ui/                 # UI primitives
├── content/modules/        # MDX content
│   ├── module-1-welcome/
│   ├── module-2-contracts/
│   ├── module-3-errors/
│   ├── module-4-documents/
│   ├── module-5-fraud/
│   ├── module-6-risk/
│   ├── module-7-workflow/
│   └── module-8-operations/
├── lib/                    # Utilities
│   ├── content/            # Content loaders
│   └── progress/           # Progress tracking
└── types/                  # TypeScript types
```

## 🎨 Features

- **Dark/Light Mode** - Theme toggle support
- **Progress Tracking** - Track completed lessons
- **Responsive Design** - Works on all devices
- **Fast Navigation** - Client-side routing
- **Search** - Find content quickly

## 📖 Adding Content

Lessons are written in MDX format:

```mdx
---
id: "lesson-1-example"
slug: "example"
title: "Example Lesson"
description: "Learn about examples"
order: 1
chapterId: "chapter-1-examples"
moduleId: "module-1-examples"
estimatedMinutes: 10
tags: ["example"]
difficulty: "beginner"
---

# Example Lesson

**PM:** Question about the topic?

**Dev:** Answer with explanation.

## Agent Recovery Rules

| Scenario | Agent Action |
|----------|--------------|
| Error X | Do Y |

## Operator Notes

> Debugging tips here

## Tests to Add

- [ ] Test case 1
- [ ] Test case 2
```

## 🚢 Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📝 License

MIT

---

Built with ❤️ for the AI-powered future of software development.
