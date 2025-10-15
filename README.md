# 2048 Game - React Edition

A modern, responsive implementation of the popular 2048 puzzle game built with **React 18** and **Tailwind CSS** following functional programming principles.

## 🎮 Live Demo

Start the development server and play the game:

```bash
npm run dev
```

Then open http://localhost:5173/ in your web browser.

## 🎯 Game Overview

2048 is a sliding block puzzle game where the objective is to slide numbered tiles on a grid to combine them and create a tile with the number 2048. The game continues beyond 2048 for higher scores.

### How to Play

1. **Movement**: Use arrow keys (↑↓←→) or swipe gestures on mobile to move tiles
2. **Merging**: When two tiles with the same number touch, they merge into one tile with their sum
3. **New Tiles**: After each move, a new tile (2 or 4) appears at a random empty position
4. **Winning**: Reach the 2048 tile to win (but you can continue playing for higher scores)
5. **Game Over**: The game ends when no more moves are possible

## 🚀 Features

### Core Gameplay
- ✅ **Configurable Board Size**: Play on 3x3, 4x4, 5x5, or 6x6 grids
- ✅ **Smooth Animations**: Tile movements and merging with CSS transitions
- ✅ **Score Tracking**: Real-time score updates and best score persistence
- ✅ **Game State Persistence**: Automatically saves and resumes your game
- ✅ **Win/Lose Detection**: Proper game state management

### User Interface
- ✅ **Responsive Design**: Works on desktop, tablet, and mobile devices
- ✅ **Touch Controls**: Swipe gestures for mobile gameplay
- ✅ **Keyboard Controls**: Arrow keys for desktop gameplay
- ✅ **Visual Feedback**: Color-coded tiles and smooth animations
- ✅ **Game Restart**: New game button and try again functionality

### Technical Features
- ✅ **React 18**: Modern React with hooks and functional components
- ✅ **Tailwind CSS**: Utility-first CSS framework for rapid styling
- ✅ **Vite**: Fast build tool and development server
- ✅ **Functional Programming**: Pure functions with immutable state
- ✅ **Modular Architecture**: Component-based React architecture
- ✅ **Local Storage**: Persistent best scores and game state
- ✅ **TypeScript Ready**: Easy to migrate to TypeScript if needed

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16+ and npm (or yarn)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "2048 game"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to http://localhost:5173/
   - Start playing immediately!

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
2048 game/
├── index.html              # Main HTML entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.js       # PostCSS configuration
├── src/
│   ├── main.jsx            # React app entry point
│   ├── App.jsx             # Main app component
│   ├── index.css           # Global styles and Tailwind imports
│   ├── components/
│   │   ├── GameBoard.jsx   # Game board component
│   │   ├── Tile.jsx        # Individual tile component
│   │   └── GameOver.jsx    # Game over modal component
│   └── utils/
│       └── gameLogic.js    # Core game logic (functional programming)
└── README.md               # This documentation
```

## 🏗️ Architecture & Implementation

### React Architecture

The game follows modern React patterns:

- **Functional Components**: All components use React hooks
- **State Management**: useState and useEffect for local state
- **Performance Optimization**: useCallback for event handlers
- **Component Composition**: Modular, reusable components
- **Props Interface**: Clean data flow between components

### Key Components

#### 1. App Component (`src/App.jsx`)
- **Main Game Controller**: Manages overall game state
- **Event Handling**: Keyboard and touch input management
- **State Management**: Game state, scores, and UI state
- **Component Orchestration**: Renders and coordinates child components

#### 2. GameBoard Component (`src/components/GameBoard.jsx`)
- **Board Rendering**: Dynamic grid layout based on board size
- **Tile Management**: Renders individual tiles with proper positioning
- **Responsive Design**: Adapts to different screen sizes
- **Animation Support**: Handles tile appearance and merge animations

#### 3. Tile Component (`src/components/Tile.jsx`)
- **Tile Rendering**: Individual tile with value and styling
- **Dynamic Styling**: Color and size based on tile value
- **Animation Classes**: Supports appear and merge animations
- **Accessibility**: Proper semantic structure

#### 4. GameOver Component (`src/components/GameOver.jsx`)
- **Modal Overlay**: Game end state display
- **Conditional Rendering**: Shows/hides based on game state
- **User Actions**: Restart game functionality

#### 5. Game Logic (`src/utils/gameLogic.js`)
- **Pure Functions**: All game logic functions are pure with no side effects
- **Immutable State**: Game state is never mutated directly
- **Function Composition**: Complex operations built from simple functions
- **Separation of Concerns**: Game logic separated from UI rendering

### Tailwind CSS Implementation

The styling uses Tailwind's utility-first approach:

- **Custom Color Palette**: Defined in `tailwind.config.js` for game-specific colors
- **Responsive Design**: Built-in responsive utilities
- **Component Variants**: Hover states, focus states, and animations
- **Custom Animations**: Tile appear and merge animations
- **Grid Layouts**: CSS Grid utilities for flexible board layouts

## 🎮 Controls

### Desktop
- **Arrow Keys**: ↑ ↓ ← → to move tiles
- **New Game Button**: Restart the game
- **Board Size Dropdown**: Change grid size (3x3 to 6x6)

### Mobile/Tablet
- **Swipe Gestures**: Swipe in any direction to move tiles
- **Touch Controls**: Tap buttons for game controls
- **Responsive Layout**: Optimized for touch devices

## 🔧 Configuration

### Board Sizes
The game supports multiple board sizes:
- **3x3**: Quick games, easier to reach 2048
- **4x4**: Classic 2048 experience (default)
- **5x5**: More challenging, longer games
- **6x6**: Expert mode, very challenging

### Customization

#### Tailwind Configuration
Modify `tailwind.config.js` to customize:
- **Colors**: Update the color palette
- **Animations**: Add new animation keyframes
- **Breakpoints**: Adjust responsive breakpoints

#### Game Logic
Modify `src/utils/gameLogic.js` to customize:
- **Tile Values**: Edit the `addRandomTile()` function
- **Win Conditions**: Modify the `hasWon()` function
- **Board Behavior**: Adjust merging and movement logic

#### Component Styling
Update individual components to customize:
- **Tile Appearance**: Modify `Tile.jsx` styling classes
- **Board Layout**: Adjust `GameBoard.jsx` grid classes
- **UI Elements**: Update `App.jsx` layout and styling

## 🧪 Testing & Development

### Development Tools
- **React DevTools**: Browser extension for React debugging
- **Vite HMR**: Hot module replacement for instant updates
- **Console Debugging**: Access game state via browser console

### Manual Testing Checklist
- [ ] Arrow key movements work correctly
- [ ] Touch/swipe gestures work on mobile
- [ ] Tiles merge correctly when matching
- [ ] Score updates properly
- [ ] Game over detection works
- [ ] Win condition (2048) triggers correctly
- [ ] Board size changes work
- [ ] Game state persists across browser sessions
- [ ] Responsive design works on different screen sizes
- [ ] New Game button resets properly
- [ ] Component re-renders are optimized

## 🚀 Deployment

### Production Build

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Preview the build**
   ```bash
   npm run preview
   ```

### Deployment Options

#### Static Hosting
- **Vercel**: Connect GitHub repo for automatic deployments
- **Netlify**: Drag and drop `dist` folder or connect repo
- **GitHub Pages**: Deploy from `dist` folder
- **Firebase Hosting**: Use Firebase CLI to deploy

#### Example Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

#### Example Netlify Deployment
```bash
# Build the project
npm run build

# Deploy dist folder to Netlify
# Or connect your GitHub repository
```

## 🔄 State Management

### React State
- **Game State**: Managed with useState hook
- **UI State**: Component-level state for animations and interactions
- **Persistence**: localStorage integration for game state and scores

### State Flow
1. User input triggers event handlers
2. Game logic functions process the move
3. New state is calculated immutably
4. React re-renders affected components
5. State is persisted to localStorage

## 🎨 Styling with Tailwind

### Custom Theme
The game uses a custom Tailwind theme defined in `tailwind.config.js`:

```javascript
// Custom colors for game tiles
colors: {
  'tile-2': '#eee4da',
  'tile-4': '#ede0c8',
  'tile-8': '#f2b179',
  // ... more tile colors
}
```

### Responsive Design
Tailwind's responsive utilities ensure the game works on all devices:

```jsx
// Example responsive classes
className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-4"
```

### Animations
Custom animations are defined for tile interactions:

```css
/* Custom animations in index.css */
.tile-appear {
  animation: appear 0.2s ease-in-out;
}
```

## 🐛 Troubleshooting

### Common Issues

**Development server won't start:**
- Ensure Node.js 16+ is installed
- Delete `node_modules` and run `npm install`
- Check for port conflicts (default: 5173)

**Build fails:**
- Check for TypeScript errors if using TS
- Ensure all imports are correct
- Verify Tailwind configuration

**Game state not saving:**
- Check if localStorage is enabled in browser
- Clear browser cache and try again
- Verify localStorage keys in browser dev tools

**Touch controls not working:**
- Ensure you're testing on a touch device
- Check if touch events are being prevented
- Verify touch event handlers in App.jsx

**Styling issues:**
- Ensure Tailwind CSS is properly configured
- Check if PostCSS is processing styles correctly
- Verify custom colors are defined in tailwind.config.js

## 📱 Browser Compatibility

**Fully Supported:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**React & Vite Requirements:**
- Modern browsers with ES6+ support
- No Internet Explorer support

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Clone your fork
3. Install dependencies: `npm install`
4. Create a feature branch
5. Make your changes
6. Test thoroughly
7. Submit a pull request

### Code Style
- Use functional components with hooks
- Follow React best practices
- Use Tailwind utilities over custom CSS
- Maintain functional programming principles in game logic
- Add TypeScript types if migrating to TS

### Potential Enhancements
- [ ] TypeScript migration
- [ ] Unit tests with Jest and React Testing Library
- [ ] E2E tests with Playwright or Cypress
- [ ] PWA features (service worker, offline support)
- [ ] Multiplayer mode with WebSockets
- [ ] Different game modes (time attack, limited moves)
- [ ] Sound effects and music
- [ ] Particle effects for merging
- [ ] Leaderboard system with backend
- [ ] Undo functionality
- [ ] Hint system
- [ ] Dark mode toggle
- [ ] Accessibility improvements

## 📦 Dependencies

### Production Dependencies
- **react**: ^18.2.0 - UI library
- **react-dom**: ^18.2.0 - DOM rendering

### Development Dependencies
- **@vitejs/plugin-react**: ^4.2.1 - Vite React plugin
- **vite**: ^5.0.8 - Build tool and dev server
- **tailwindcss**: ^3.4.0 - CSS framework
- **autoprefixer**: ^10.4.16 - CSS vendor prefixes
- **postcss**: ^8.4.32 - CSS processing

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Original 2048 game by Gabriele Cirulli
- Inspired by 1024 by Veewo Studio
- Built with React, Tailwind CSS, and Vite
- Follows modern web development best practices

---

**Enjoy playing 2048 with React! 🎮⚛️**

For questions or issues, please check the troubleshooting section or create an issue in the repository.
