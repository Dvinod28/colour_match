# MindMatch Web (v1.0)

A modern memory card matching game built with **React**, **Vite**, and **Tailwind CSS**.

## Features
- 🎮 **Classic Gameplay**: Find all matching pairs to win.
- 🎨 **Modern UI**: Dark theme, rounded corners, and hover effects.
- ✨ **Animations**: Smooth 3D card flips.
- 🔊 **Sound Effects**: Procedural audio for flips, matches, and victory.
- 🏆 **High Score**: Tracks your best time locally.
- 📱 **Responsive**: Works on desktop and mobile.

## Tech Stack
- **Framework**: React + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Audio**: Web Audio API (No external assets)

## How to Run
1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

## Project Structure
This project follows a **Feature-Based Architecture** for scalability:
- `src/features/game`: Contains all game logic and components.
- `src/components/ui`: Shared UI components.
- `src/hooks`: Shared hooks.
