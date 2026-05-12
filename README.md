# Whisper — Frontend-only React Native Chat UI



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
