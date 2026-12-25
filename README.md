# BrillSign — Homepage Redesign

A minimalist, gradient-free homepage redesign of [brillsign.com](https://www.brillsign.com/) built with **HTML5**, **Tailwind CSS**, and vanilla JavaScript.

## Design Direction

- **Swiss Architectural Minimalism**: High-contrast gallery white (`#FFFFFF`), architectural concrete (`#F4F4F2`), carbon black (`#0E0E0E`), and a restrained vermilion accent (`#D9381E`).
- **Strictly Zero Gradients**: Depth and hierarchy rely on solid flat surfaces, `1px` hairline borders, typography scale (`Inter` + `JetBrains Mono`), and generous whitespace.
- **Minimal Copy**: Short, direct headlines paired with custom flat SVG architecture diagrams instead of heavy marketing paragraphs.

## Core Pillars

The homepage is structured around BrillSign's four security pillars in an interactive tab stage:

1. **Zero-Knowledge Mode** — Client-side `AES-256-GCM` encryption; BrillSign servers never hold decryption keys.
2. **Decentralised Storage** — Encrypted documents split into shards across independent storage nodes.
3. **Document Privacy** — End-to-end access restricted strictly to senders and signers.
4. **Security** — Immutable `SHA-256` cryptographic seals and verifiable audit trails (`ESIGN · UETA · eIDAS`).

## Project Structure

```text
brillSign/
├── index.html   # Semantic HTML5 homepage with Tailwind CSS utilities
├── style.css    # Typography, blueprint grid pattern, focus & motion rules
├── script.js    # Accessible pillar tabs, navbar sync, and mobile drawer
└── README.md
```

## Run Locally

No build step is required. Open `index.html` directly in your browser, or run a local static server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.
