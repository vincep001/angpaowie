# 🧧 ANGPAO-WIE

A fun and interactive Christmas-themed web application that brings an unexpected twist to the Filipino tradition of *pamamasko* through personalized digital angpaos.

## Live Website

[Visit ANGPAO-WIE](https://angpaowie.merryxmas.workers.dev/)

## Project Status

- Version: v1.0.0-beta.1
- Status: Initial Public Beta
- Initial public release: December 23, 2026

## About

ANGPAO-WIE is a personal side project inspired by Filipino Christmas traditions. It aims to make digital angpao sharing more entertaining through personalized messages, images, and interactive animations.

This is my first full-stack personal project, developed through hands-on learning and AI-assisted programming.

## Features

- Personalized digital angpaos
- Custom messages and image uploads
- Unique shareable links
- Animated angpao opening experience
- Interactive card-flipping animation
- Full-image preview
- Desktop and mobile support
- Automatic 10-day expiration and scheduled cleanup
- Server-side validation and rate limiting

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML | Website structure |
| CSS | Design, responsiveness, and animations |
| JavaScript | Frontend and backend logic |
| Node.js and npm | Development and package management |
| Supabase | PostgreSQL database and image storage |
| Cloudflare Workers | Backend runtime and hosting |
| Wrangler | Local development |
| Git and GitHub | Version control |
| Figma | UI/UX design |
| VS Code | Code development |

## Project Structure

```text
Angpaowie/
├── PUBLIC/
│   ├── CSS/
│   ├── JS/
│   ├── img-src/
│   ├── _headers
│   ├── index.html
│   ├── open.html
│   └── terms-policies.html
├── backend/
│   ├── workers.js
│   ├── createAngpao.js
│   ├── getAngpao.js
│   ├── cleaningExpiredAngpaos.js
│   └── schema.sql
├── .gitignore
├── package.json
├── package-lock.json
├── wrangler.jsonc
└── README.md
```

## Privacy and Security

ANGPAO-WIE does not process or verify financial transactions.

Uploaded content is accessible to anyone with its shared link.
Angpaos expire after 10 days, with expired data removed through
scheduled cleanup.

Never upload confidential information or unauthorized personal data.

## Future Improvements

- UI/UX refinements
- Additional customization options
- Performance improvements
- Further security and accessibility enhancements
- Complete database documentation

## Feedback

Constructive feedback, bug reports, and feature suggestions
are welcome.

## Developer

Developed by Vince Punzalan.

A personal project built for Christmas 2026. 🎄