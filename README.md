# 🎮 2048 Game - Modern React Implementation

A beautifully crafted implementation of the classic 2048 puzzle game, built with React, TypeScript, and modern web technologies. Features stunning glassmorphism UI, smooth animations, and a score history tracking system.

## ✨ Features

- **Modern UI Design**: Glassmorphism effects with gradient backgrounds and smooth animations
- **Score History**: Track your gaming progress with a persistent sidebar showing all previous scores
- **Responsive Design**: Seamlessly adapts to different screen sizes
- **Keyboard Controls**: Use arrow keys for smooth gameplay
- **Touch Support**: Swipe gestures for mobile devices
- **Persistent State**: Game state and score history saved locally
- **Visual Feedback**: Dynamic animations for tile spawns, merges, and game over states
- **High Score Highlighting**: Special styling for your best performances

## 🚀 Live Demo

Visit the live game: [https://sriharshams.github.io/game-2048](https://sriharshams.github.io/game-2048)

## 🛠️ Tech Stack

- **React 19.2.0** - Modern UI library with latest features
- **TypeScript 5.9.3** - Type-safe development
- **Vite 7.3.1** - Lightning-fast build tool and dev server
- **Jest 30.2.0** - Comprehensive testing framework
- **Testing Library** - React component testing
- **CSS Modules** - Scoped styling with modern CSS features
- **ESLint & Prettier** - Code quality and formatting

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/sriharshams/game-2048.git

# Navigate to project directory
cd game-2048

# Install dependencies
npm install
```

## 🎯 Development

```bash
# Start development server (http://localhost:3000)
npm run dev

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Type checking
npm run typecheck

# Lint code
npm run lint

# Format code
npm run lint:fix
```

## 🏗️ Build & Deploy

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to GitHub Pages
npm run deploy
```

## 🎮 How to Play

1. Use **arrow keys** (↑ ↓ ← →) or **swipe** on mobile to move tiles
2. Tiles with the same number **merge** when they collide
3. Create a tile with the number **2048** to win
4. Game ends when no valid moves remain
5. Press **New Game** to restart at any time

## 📊 Project Structure

```
src/
├── components/          # React components
│   ├── Grid/           # Game grid component
│   ├── Tile/           # Individual tile component
│   ├── Header/         # Score and controls
│   ├── GameOver/       # Game over modal
│   └── ScoreHistory/   # Score tracking sidebar
├── hooks/              # Custom React hooks
│   ├── useGameLogic    # Core game logic
│   └── useScoreHistory # Score persistence
├── utils/              # Utility functions
│   ├── gameUtils       # Game mechanics
│   └── tileHelpers     # Tile operations
├── types/              # TypeScript definitions
└── styles/             # Global styles and animations
```

## 🧪 Testing

The project includes comprehensive test coverage:

```bash
# Run all tests
npm test

# Run with coverage report
npm test -- --coverage

# Run specific test file
npm test Grid.test
```

Test files are located alongside their components with `.test.tsx` extension.

## 🎨 Design Features

### Visual Elements
- **Glassmorphism**: Frosted glass effect with backdrop blur
- **Gradient Tiles**: Each tile value has a unique gradient
- **Smooth Animations**:
  - Tile spawn with rotation and scale
  - Merge animations with bounce effect
  - 2048 tile glowing effect
  - Modal slide-in animations

### Color Scheme
- Purple-blue gradient background
- Warm gradient tiles (2-2048)
- Glass-effect containers with subtle borders
- High contrast text for accessibility

## 📝 Code Quality

- **Type Safety**: 100% TypeScript with strict mode
- **Code Style**: Airbnb style guide with Prettier formatting
- **Testing**: Unit and integration tests with Jest
- **Linting**: ESLint with TypeScript rules
- **Git Hooks**: Pre-commit checks for code quality

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Sriharsha MS**
- GitHub: [@sriharshams](https://github.com/sriharshams)

## 🙏 Acknowledgments

- Inspired by the original [2048 game](https://github.com/gabrielecirulli/2048) by Gabriele Cirulli
- Built with modern web development best practices
- Designed with attention to user experience and visual appeal

---

**Enjoy the game! 🎉**
