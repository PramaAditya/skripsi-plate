<p align="center">
  <samp><b>Plate Playground Template with Gemini Copilot</b></samp>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.0--beta-000000?style=flat-square&logo=nextdotjs" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react" alt="React" />
  <img src="https://img.shields.io/badge/Plate.js-49.2-0080FF?style=flat-square" alt="Plate.js" />
  <img src="https://img.shields.io/badge/Gemini_AI-2.5--flash-ea4335?style=flat-square&logo=google" alt="Gemini" />
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" alt="License" />
</p>

# Plate Playground Template

<p align="center">
  <b>The ultimate Next.js boilerplate for modern rich-text editors.</b>
  <br>
  Pre-configured with 30+ Slate-based plugins, AI Copilot autocompletions, and Google Gemini.
</p>

---

```text
┌──────────────────────────────────────────────────────────────────────────┐
│  File: editor/page.tsx (Plate AI Rich-Text Playground)                   │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  # Plate Playground Template                                             │
│                                                                          │
│  This is a production-ready WYSIWYG editor built using Plate.js,         │
│  featuring real-time AI assistance and inline collaboration.             │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │ AI Copilot Suggestions                                              │  │
│  ├────────────────────────────────────────────────────────────────────┤  │
│  │ "Based on your context, would you like to autocomplete this section │  │
│  │  or add a code block?"                                             │  │
│  │  [Tab] Accept   [Esc] Dismiss   [/] Commands                       │  │
│  └────────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  Collaborative Review Comments:                                          │
│  - [Alice (Suggestion)]: Add suggestion-tracking for changes.            │
│  - [Bob (Comment)]: "Should we add Excalidraw here?"                    │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## Why this Playground over DIY Scaffolding?

- ✅ **Pre-integrated AI Gateway**: Ready to stream Gemini responses with zero configuration.
- ✅ **Collab-Ready Features**: Full-featured Suggestions, Comments, and Discussions out of the box.
- ✅ **Next.js 16 + React 19 Support**: Uses the latest features (React Compiler, App Router, Tailwind PostCSS 4).
- ✅ **Zero to Editor in 30 Seconds**: Skip hours of manually importing and configuring 30+ separate Plate.js plugins.

<br>

| Feature / Characteristic | DIY Plate.js Setup | This Playground Template |
| :--- | :--- | :--- |
| **Plugin Setup Time** | ~4 hours (30+ separate packages) | **Zero (Pre-configured)** |
| **AI Copilot & Streaming** | Manual API & middleware routing | **Built-in Vercel AI SDK Integration** |
| **Styling & Theme** | Complex CSS overrides | **Seamless Tailwind CSS + shadcn/ui** |
| **Collab Features** | Manual state synchronization | **Pre-wired Suggestions & Comments** |

---

## Minimum Viable Knowledge

- ✓ **Customizing Plugins**: Edit `src/components/editor/editor-kit.tsx` to add or remove Plate plugins.
- ✓ **AI Integration**: Provide `GOOGLE_GENERATIVE_AI_API_KEY` to enable the Gemini copilot.
- ✓ **Custom Prompts**: Tune AI actions (comment, edit, generate) directly in `src/app/api/ai/command/prompts.ts`.
- ✓ **File Uploads**: Add an `UPLOADTHING_TOKEN` to easily upload and insert images or files into the editor.

---

## Quick Start

### 1. Install Dependencies

```bash
git clone https://github.com/PramaAditya/skripsi-plate.git && cd skripsi-plate && pnpm install
```

### 2. Configure Environment

Copy the example environment file:
```bash
cp .env.example .env.local
```
Add your API keys to `.env.local`:
```env
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
UPLOADTHING_TOKEN=your_uploadthing_token
```

### 3. Launch the Application

```bash
pnpm dev
```
Visit [localhost:3000/editor](http://localhost:3000/editor) to see the interactive editor.

---

## Architecture Overview

```text
                     ┌───────────────────────────┐
                     │     Next.js 16 Client     │
                     └─────────────┬─────────────┘
                                   │
              ┌────────────────────┴────────────────────┐
              ▼                                         ▼
   ┌─────────────────────┐                   ┌─────────────────────┐
   │  Plate.js WYSIWYG   │                   │  shadcn/ui Toolbar  │
   │  Editor Container   │                   │    & Component UI   │
   └──────────┬──────────┘                   └─────────────────────┘
              │ (AI Commands & Copilot)
              ▼
   ┌─────────────────────┐
   │ /api/ai Route (SDK) ├───────────► Google Gemini API
   └─────────────────────┘
```

---

<p align="center">
  <a href="https://platejs.org/docs">Documentation</a> · <a href="https://github.com/PramaAditya/skripsi-plate/issues">Issues</a> · <a href="https://github.com/PramaAditya/skripsi-plate">GitHub</a>
</p>

<p align="center">
  <sub>Released under the MIT License</sub>
</p>
