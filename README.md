# Whisper — Frontend-only React Native Chat UI

![App Demo on iPhone 12 Pro](link-to-your-gif)

## Overview

A polished, portfolio-ready chat application UI built with **React Native** and **Expo**. This project was originally a tutorial-based chat app connected to a live backend with authentication, WebSockets, and database integration. It has been completely refactored into a **self-contained, frontend-only prototype** that runs without any server dependencies.

### What was done

| Area | Before | After |
|------|--------|-------|
| **Auth** | Clerk OAuth (Google, Apple) | Removed — app boots directly into the main UI |
| **Backend** | Express + MongoDB REST API | Mock API layer (`src/mocks/`) with simulated latency |
| **Real-time** | Socket.IO WebSockets | Zustand store with simulated typing indicators & bot replies |
| **Monitoring** | Sentry crash reporting | Removed entirely |
| **HTTP Client** | Axios with auth interceptors | Replaced by local mock service |
| **Types** | Partial TypeScript | Full TypeScript with strict types for all entities & props |
| **Architecture** | Flat structure (tutorial-style) | Clean `src/` directory with `components`, `hooks`, `store`, `mocks`, `types` |
| **UI/UX** | Warm orange palette (`#F4A261`) | Modern teal/emerald palette (`#6EE7B7`) with darker surfaces |

## Tech Stack

- **React Native** `0.81` + **Expo** `SDK 54`
- **TypeScript** (strict mode)
- **Expo Router** v6 (file-based routing)
- **NativeWind** v4 (Tailwind CSS for RN)
- **React Query** v5 (data fetching & cache)
- **Zustand** v5 (state management)
- **React Native Reanimated** v4 (animations)
- **date-fns** (date formatting)

## Project Structure

```
mobile/
├── app/                    # Expo Router screens
│   ├── (tabs)/             # Tab navigator (Chats, Profile)
│   ├── chat/[id].tsx       # Chat detail screen
│   └── new-chat/           # New chat modal
├── src/
│   ├── components/         # Reusable UI components
│   ├── hooks/              # React Query hooks
│   ├── mocks/              # Mock data (users, chats, messages) + API service
│   ├── store/              # Zustand store (chat state)
│   └── types/              # TypeScript interfaces
├── assets/                 # Images and icons
└── global.css              # Tailwind directives
```

## Features

- **Chat list** with online indicators, unread badges, and typing animations
- **Chat detail** screen with message bubbles, timestamps, and auto-scroll
- **Simulated bot replies** — send a message and receive an automated response after a realistic delay
- **Typing indicators** — simulated incoming typing animation
- **New chat modal** with user search and filtering
- **Profile screen** with menu sections and mock user data
- **Network latency simulation** — all mock API calls include 300–800ms random delay

## Getting Started

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** on your device, or press `i` for iOS Simulator / `a` for Android Emulator.

## Limitations

- This is a **frontend-only prototype** — no real backend, authentication, or persistent data storage
- Messages are stored in React Query cache and will reset on app reload
- Bot replies are randomly selected from a fixed pool of responses
- Online status is simulated (hardcoded user IDs)

## License

MIT
