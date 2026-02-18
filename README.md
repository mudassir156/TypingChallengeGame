# Speed Typing Challenge

A modern, high-performance typing challenge game built with **Next.js 16** and **React 19**, featuring real-time score tracking, beautiful animations with Framer Motion, and a responsive design for desktop and mobile.

## Features

✨ **Core Features**
- **60-Second Countdown Timer** - Real-time timer with visual progress circle
- **Word Generation** - 100+ curated words randomly selected for each game
- **Real-Time Tracking** - Live WPM (Words Per Minute), accuracy, and word count
- **Smart Word Validation** - Case-insensitive word matching with visual feedback
- **Responsive Design** - Fully optimized for desktop, tablet, and mobile
- **Beautiful Animations** - Smooth transitions and animations using Framer Motion
- **Gradient UI** - Modern dark theme with purple/orange color scheme

📊 **Scoring & Leaderboard**
- **WPM Calculation** - Accurate words-per-minute calculation
- **Accuracy Metrics** - Real-time accuracy percentage
- **Top 5 Leaderboard** - Persistent high scores using localStorage
- **High Score Detection** - Automatic detection and celebration of new records

🎮 **User Experience**
- **Start Screen** - Pre-game introduction with leaderboard preview
- **Active Game UI** - Real-time stats display during gameplay
- **Results Screen** - Comprehensive end-game summary with trophy animation
- **One-Click Restart** - Quick restart button for immediate replay

## Technology Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19.2** - Latest React features (React Compiler support)
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling with new @theme feature
- **Framer Motion 11** - Professional animations and interactions
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful SVG icons

### Architecture
- **Functional Components** - Modern React patterns with hooks
- **Custom Hooks** - `useTypingGame` and `useLeaderboard` for state management
- **Component Composition** - Modular, reusable components (WordList, TypingInput, Timer, Score, Results, Leaderboard)
- **Client-Side Storage** - localStorage for persistent high scores
- **Responsive Design** - Mobile-first approach with Tailwind breakpoints

## Installation

### Prerequisites
- Node.js 18+ (or 20+ recommended)
- pnpm (recommended) or npm/yarn

### Quick Start

1. **Clone or Download the Project**
   ```bash
   # If you downloaded the ZIP file
   unzip speed-typing-challenge.zip
   cd speed-typing-challenge
   ```

2. **Install Dependencies**
   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

3. **Run Development Server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Using Shadcn CLI (Alternative)

If you have Shadcn CLI installed:

```bash
npx shadcn-cli@latest init my-app
cd my-app
# Copy the project files into the generated app
pnpm install
pnpm dev
```

## Running Locally

### Development Mode
```bash
pnpm dev
```

The app will start on [http://localhost:3000](http://localhost:3000) with Hot Module Replacement (HMR) enabled. Changes will reflect instantly without page reload.

### Production Build
```bash
pnpm build
pnpm start
```

### Linting
```bash
pnpm lint
```

## Project Structure

```
speed-typing-challenge/
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Main game page
│   └── globals.css          # Global styles and design tokens
├── components/
│   ├── WordList.tsx         # Display words with status
│   ├── TypingInput.tsx      # Input field component
│   ├── Timer.tsx            # 60-second countdown timer
│   ├── Score.tsx            # Real-time stats display
│   ├── Results.tsx          # End-game summary
│   ├── Leaderboard.tsx      # Top 5 high scores
│   └── ui/                  # Shadcn UI components
├── hooks/
│   ├── useTypingGame.ts     # Game state management
│   └── useLeaderboard.ts    # High scores management
├── lib/
│   ├── gameUtils.ts         # Game utilities and calculations
│   └── utils.ts             # General utilities
└── public/                  # Static assets
```

## Game Rules

1. **Start** - Click "Start Game" to begin
2. **Type Words** - Type the displayed words as fast and accurately as possible
3. **Submit** - Press SPACE to submit each word
4. **Timer** - You have 60 seconds to type as many words as you can
5. **Scoring** - WPM and accuracy are calculated in real-time
6. **Results** - View your final score and leaderboard position when time runs out

## Deployment

### Deploy to Vercel (Recommended)

Vercel is the optimal platform for Next.js applications with zero-config deployment.

#### Option 1: Using Vercel Dashboard

1. **Create Vercel Account**
   - Visit [vercel.com](https://vercel.com)
   - Sign up with GitHub, GitLab, or Bitbucket

2. **Connect Repository**
   - Push your project to GitHub: 
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/your-username/speed-typing-challenge.git
     git push -u origin main
     ```
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your repository

3. **Configure Project**
   - Framework: Next.js (auto-detected)
   - Build Command: Auto-detected
   - Output Directory: Auto-detected
   - Environment Variables: None required (localStorage handles high scores)

4. **Deploy**
   - Click "Deploy"
   - Your app will be live in seconds

#### Option 2: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy from project directory
vercel

# For production deployment
vercel --prod
```

### Deploy to Other Platforms

#### Netlify
```bash
# Build the project
pnpm build

# Deploy using Netlify CLI
npm i -g netlify-cli
netlify deploy --prod --dir=.next
```

#### Traditional VPS/Server
```bash
# Build for production
pnpm build

# Start production server
pnpm start

# The app runs on port 3000 by default
# Use a reverse proxy (nginx/Apache) for port 80/443
```

## Performance Optimizations

- **Code Splitting** - Automatic via Next.js
- **Image Optimization** - Optimized CSS and JavaScript
- **Responsive Images** - Tailwind CSS responsive breakpoints
- **Animations** - GPU-accelerated with Framer Motion
- **Client-Side Caching** - localStorage for instant leaderboard loads
- **No External APIs** - Self-contained game with local data

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| SPACE | Submit current word |
| ESC | Clear input |
| Any letter | Start typing |

## Customization

### Change Game Duration
Edit `GAME_DURATION` in `/hooks/useTypingGame.ts`:
```typescript
const GAME_DURATION = 60; // Change to desired seconds
```

### Add More Words
Edit the `WORD_LIST` in `/lib/gameUtils.ts`:
```typescript
export const WORD_LIST = [
  // Add your words here
];
```

### Modify Colors
Edit the CSS variables in `/app/globals.css`:
```css
:root {
  --primary: oklch(0.75 0.15 280);    /* Purple */
  --accent: oklch(0.7 0.18 30);       /* Orange */
  /* Modify other colors as needed */
}
```

### Change Initial Word Count
Edit `INITIAL_WORD_COUNT` in `/hooks/useTypingGame.ts`:
```typescript
const INITIAL_WORD_COUNT = 50; // Change to desired count
```

## Troubleshooting

### High Scores Not Saving
- Check that localStorage is enabled in your browser
- Check browser console for errors (press F12)
- Clear browser cache and reload

### Game Not Starting
- Ensure JavaScript is enabled
- Try a different browser
- Clear browser cache and refresh

### Slow Performance
- Close other browser tabs
- Disable browser extensions
- Update to latest browser version

## Future Enhancements

- [ ] Multiplayer mode
- [ ] Difficulty levels
- [ ] Word categories
- [ ] Sound effects
- [ ] Dark/light theme toggle
- [ ] Export results as image
- [ ] Cloud-based leaderboard
- [ ] User accounts and profiles
- [ ] Custom word lists
- [ ] Game statistics dashboard

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## License

MIT License - Free to use for personal and commercial projects

## Support

For issues or questions:
1. Check existing documentation
2. Review code comments
3. Open an issue with detailed description
4. Contact project maintainer

## Credits

- Built with [Next.js](https://nextjs.org)
- UI Components from [shadcn/ui](https://ui.shadcn.com)
- Animations with [Framer Motion](https://www.framer.com/motion)
- Icons from [Lucide React](https://lucide.dev)
- Styling with [Tailwind CSS](https://tailwindcss.com)

---

**Enjoy the Speed Typing Challenge!** Test your skills, improve your typing speed, and compete for the top score. 🚀
