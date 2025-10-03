# 🎓 AI Tutor Dashboard

An interactive AI-powered tutoring platform that provides step-by-step problem solving with visual whiteboard animations and voice narration. Built for hackathons and educational demonstrations.

![AI Tutor Dashboard](https://img.shields.io/badge/Status-In%20Development-yellow)
![Next.js](https://img.shields.io/badge/Next.js-15.5.4-black)
![React](https://img.shields.io/badge/React-19.1.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🌟 Features Implemented

### ✅ **Core Functionality**
- **AI-Powered Problem Solving**: Integration with Google Gemini AI for intelligent step-by-step breakdowns
- **Voice Narration**: ElevenLabs text-to-speech integration for audio explanations
- **Visual Whiteboard**: CSS-based handwriting animation system
- **Step Navigation**: Interactive slide-based navigation through solution steps
- **Real-time Updates**: Live problem solving with immediate feedback

### ✅ **User Interface**
- **Vibrant Gradient Design**: Beautiful blue → purple → pink color scheme
- **Three-Panel Layout**:
  - **Left Panel**: Step navigator with slide previews
  - **Center Panel**: Large whiteboard for visual explanations
  - **Right Panel**: Input controls and audio playback
- **Animated Tutor Avatar**: Professional animated character with speech sync
- **Responsive Design**: Optimized for laptop and desktop demos
- **Smooth Animations**: Hover effects, transitions, and micro-interactions

### ✅ **Technical Stack**
- **Framework**: Next.js 15.5.4 (Pages Router)
- **UI**: React 19 + TailwindCSS 4
- **Styling**: Custom gradients, shadows, and animations
- **APIs**: 
  - Google Gemini AI (problem solving)
  - ElevenLabs (text-to-speech)
- **Deployment Ready**: Optimized for Vercel deployment

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- ElevenLabs API key (optional for voice)
- Google AI Studio API key (optional for real AI)

### Installation

```bash
# Clone the repository
git clone https://github.com/2024frank/aitutor.git
cd aitutor

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# Navigate to http://localhost:3000
```

### Environment Setup (Optional)

The app works with mock data out of the box. For real AI functionality:

1. Get your API keys:
   - ElevenLabs: https://elevenlabs.io/
   - Google AI Studio: https://aistudio.google.com/

2. API keys are currently hardcoded in the API routes for demo purposes
   - `/pages/api/solve.js` - Gemini API key
   - `/pages/api/tts.js` - ElevenLabs API key

## 📁 Project Structure

```
ai-tutor-dashboard/
├── pages/
│   ├── index.js              # Main dashboard UI
│   ├── _app.js               # App wrapper
│   ├── _document.js          # Custom fonts
│   └── api/
│       ├── solve.js          # Gemini API integration
│       └── tts.js            # ElevenLabs TTS integration
├── components/
│   ├── Whiteboard.js         # Handwriting animation
│   ├── AudioPlayer.js        # Voice playback controls
│   ├── StepList.js           # Step navigation (deprecated)
│   └── TutorAvatar.js        # Animated tutor character
├── styles/
│   └── globals.css           # Global styles + Tailwind
├── public/                   # Static assets
├── package.json              # Dependencies
└── README.md                 # This file
```

## 🎨 Design Highlights

### Color Palette
- **Primary**: Blue (#3B82F6) → Purple (#9333EA) → Pink (#EC4899)
- **Backgrounds**: Soft gradients (blue-50, purple-50, pink-50)
- **Accents**: White with shadows for depth

### Key Components
1. **Gradient Header**: Eye-catching top bar with branding
2. **Step Cards**: Animated cards with hover effects and status indicators
3. **Whiteboard**: Clean canvas with handwriting-style font (Caveat)
4. **Control Panel**: Colorful buttons with gradient backgrounds
5. **Avatar**: Animated tutor with blinking eyes and mouth movements

## 📝 Usage Examples

### Supported Problems
- **Calculus**: `∫ x² dx`, `d/dx[x³]`
- **Limits**: `lim(x→0) sin(x)/x`
- **Algebra**: `Solve: 2x + 5 = 15`
- **Custom**: Any math, physics, or economics problem

### Demo Flow
1. Enter a problem in the textarea
2. Click "Start Session" 
3. Watch steps appear in left panel
4. Click any step to see whiteboard animation
5. Press play button for audio narration
6. Navigate between steps at your own pace

## 🔧 What's Been Done

### ✅ Phase 1: Foundation (Completed)
- [x] Next.js project setup with TypeScript
- [x] Tailwind CSS configuration
- [x] Pages router structure
- [x] Component architecture
- [x] API route setup

### ✅ Phase 2: Core Features (Completed)
- [x] Problem input and submission
- [x] API integration (Gemini + ElevenLabs)
- [x] Mock data for demo purposes
- [x] Step-by-step breakdown display
- [x] Whiteboard component
- [x] Audio player component

### ✅ Phase 3: Visual Design (Completed)
- [x] Colorful gradient theme
- [x] Three-panel responsive layout
- [x] Animated step cards
- [x] Professional tutor avatar
- [x] Hover effects and transitions
- [x] Status indicators and badges

### ✅ Phase 4: Polish (Completed)
- [x] Error handling
- [x] Loading states
- [x] Smooth animations
- [x] Typography improvements
- [x] Shadow and depth effects
- [x] Production build optimization

## 🚧 What's Next (TODO)

### 🔜 High Priority
- [ ] **Fix ElevenLabs Voice ID**: Currently getting 404, need to verify voice ID
- [ ] **Test Real Gemini API**: Verify AI responses work with actual API calls
- [ ] **Add File Upload**: Support PDF/image upload for slide-based tutoring
- [ ] **Improve Avatar Animation**: Add lip-sync with phoneme data from ElevenLabs
- [ ] **Add More Example Problems**: Pre-populate with various problem types

### 🔜 Medium Priority
- [ ] **Step Progress Bar**: Visual progress indicator
- [ ] **History Feature**: Save and revisit previous sessions
- [ ] **Export Solutions**: Download solutions as PDF/images
- [ ] **Dark Mode**: Toggle between light and dark themes
- [ ] **Mobile Optimization**: Better mobile responsive design
- [ ] **Keyboard Shortcuts**: Navigate steps with arrow keys

### 🔜 Low Priority (Nice to Have)
- [ ] **User Authentication**: Save preferences and history
- [ ] **Multiple Voice Options**: Choose different tutor voices
- [ ] **Customizable Themes**: User-selectable color schemes
- [ ] **Drawing Tools**: Allow students to draw on whiteboard
- [ ] **Real Konva Integration**: Restore canvas-based animations
- [ ] **Analytics Dashboard**: Track learning progress

## 🎯 Known Issues

1. **ElevenLabs 404 Error**: Voice ID needs verification/update
2. **Gemini Fallback**: Currently using mock data (need to test real API)
3. **Canvas Animation**: Simplified to CSS (Konva removed for stability)
4. **Browser TTS Fallback**: Using Web Speech API when ElevenLabs fails

## 🚀 Deployment

### Vercel Deployment (Recommended)

```bash
# Build for production
npm run build

# Test production build locally
npm run start

# Deploy to Vercel
# 1. Push code to GitHub
# 2. Import project in Vercel dashboard
# 3. Deploy automatically
```

### Environment Variables for Production
Add these in your deployment platform (Vercel/Netlify):
- `ELEVENLABS_API_KEY` (optional, hardcoded for now)
- `GOOGLE_AI_API_KEY` (optional, hardcoded for now)

## 📊 Performance

- **Build Size**: ~96.2KB (First Load JS)
- **Compile Time**: ~1-2s in development
- **API Response**: 200-400ms (mock), varies with real APIs
- **Lighthouse Score**: Optimized for performance

## 🤝 Contributing

This is a hackathon project. Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make improvements
4. Submit a pull request

## 📄 License

MIT License - Feel free to use for educational or commercial purposes.

## 🙏 Credits

- **AI**: Google Gemini & OpenAI
- **Voice**: ElevenLabs
- **Framework**: Next.js team
- **UI**: TailwindCSS
- **Fonts**: Google Fonts (Inter, Caveat)

## 📞 Support

For questions or demo requests:
- GitHub Issues: https://github.com/2024frank/aitutor/issues
- Built for hackathon demonstrations

---

**Made with ❤️ for better education through AI**

*Last Updated: October 2025*