# 🎵 Harmonix - AI-Powered Music Collaboration Platform

[![Next.js](https://img.shields.io/badge/Next.js-15.0-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.0-2D3748)](https://prisma.io/)
[![SQLite](https://img.shields.io/badge/SQLite-3.0-003B57)](https://sqlite.org/)

Harmonix is a comprehensive, professional-grade music collaboration platform that brings together musicians, producers, and creators in a unified ecosystem. Create, collaborate, and share music with AI-powered tools, real-time collaboration features, and advanced audio production capabilities.

![Harmonix Logo](./public/logo.svg)

## ✨ Features

### 🎛️ **Professional Audio Production**
- **Advanced Studio**: Multi-track audio production with layering and mixing
- **Real-time Effects**: Professional audio effects (Reverb, Delay, EQ, Compressor)
- **MIDI Integration**: Virtual instruments and external MIDI controller support
- **Audio Effects Chain**: Web Audio API-powered real-time processing
- **Waveform Visualization**: Interactive audio waveform display

### 🤖 **AI-Powered Tools**
- **Voice Cloning**: Create and use AI-generated voice clones
- **Music Generation**: AI-assisted melody, chord, and arrangement suggestions
- **Lyrics Generation**: Smart lyrics creation with genre-specific suggestions
- **Harmony Detection**: Automatic harmony and arrangement recommendations

### 👥 **Real-Time Collaboration**
- **Live Jam Sessions**: Synchronized audio collaboration
- **Video Chat**: Integrated video communication for remote sessions
- **Shared Workspaces**: Real-time project collaboration
- **Version Control**: Git-like project versioning with branching
- **Direct Messaging**: Built-in messaging and group chats

### 🏆 **Community & Competition**
- **Music Challenges**: Time-limited creation contests with prizes
- **Social Features**: Like, comment, and share music
- **Discovery Feed**: AI-powered music discovery and recommendations
- **Artist Profiles**: Showcase portfolios and connect with creators

### 📚 **Learning Platform**
- **Music Theory Courses**: Structured learning paths
- **Production Tutorials**: Step-by-step production guides
- **Skill Assessment**: Progress tracking and certifications
- **Interactive Lessons**: Video tutorials with hands-on exercises

### 📊 **Analytics & Insights**
- **Performance Metrics**: Detailed analytics for tracks and artists
- **Audience Insights**: Demographic and engagement data
- **Growth Tracking**: Performance trends and optimization suggestions
- **Export Reports**: Generate comprehensive analytics reports

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Animations**: Framer Motion

### **Backend & Database**
- **Database**: SQLite with Prisma ORM
- **Authentication**: JWT-based auth with bcryptjs
- **API Routes**: Next.js API routes
- **Validation**: Server-side data validation

### **Audio & Real-time**
- **Audio Processing**: Web Audio API
- **Real-time Communication**: WebRTC (architecture ready)
- **MIDI Support**: Web MIDI API
- **Audio Visualization**: Canvas-based waveform rendering

### **Development Tools**
- **Package Manager**: npm
- **Version Control**: Git
- **Code Quality**: ESLint, TypeScript
- **Testing**: Jest (setup ready)
- **Deployment**: Vercel/Netlify ready

## 🚀 Quick Start

### Prerequisites

- **Node.js**: Version 18.0 or higher
- **npm**: Version 8.0 or higher
- **Git**: For version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/harmonix.git
   cd harmonix
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your configuration:
   ```env
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npx prisma generate

   # Run database migrations
   npx prisma db push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**

   Visit [http://localhost:3000](http://localhost:3000) to see Harmonix in action!

## 📁 Project Structure

```
harmonix/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Authentication pages
│   │   ├── api/               # API routes
│   │   ├── analytics/         # Analytics dashboard
│   │   ├── challenges/        # Music challenges
│   │   ├── collaboration/     # Collaboration features
│   │   ├── discover/          # Discovery feed
│   │   ├── learn/             # Learning platform
│   │   ├── messages/          # Direct messaging
│   │   ├── profile/           # User profiles
│   │   ├── projects/          # Project management
│   │   ├── studio/            # Audio production studio
│   │   ├── voice-cloning/     # AI voice cloning
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Dashboard
│   ├── components/            # Reusable components
│   │   ├── ui/                # Base UI components
│   │   ├── layout/            # Layout components
│   │   ├── studio/            # Studio-specific components
│   │   ├── collaboration/     # Collaboration components
│   │   └── ...
│   ├── contexts/              # React contexts
│   ├── lib/                   # Utility libraries
│   │   ├── auth.ts            # Authentication utilities
│   │   ├── database.ts        # Database client
│   │   ├── midi.ts            # MIDI integration
│   │   ├── audio-effects.ts   # Audio processing
│   │   └── utils.ts           # General utilities
│   └── types/                 # TypeScript type definitions
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── migrations/            # Database migrations
├── public/                    # Static assets
│   ├── logo.svg              # Harmonix logo
│   └── favicon.svg           # Favicon
├── .env.local                # Environment variables
├── tailwind.config.ts        # Tailwind configuration
├── next.config.js            # Next.js configuration
├── package.json              # Dependencies and scripts
└── README.md                 # This file
```

## 🎯 Available Scripts

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run preview      # Preview production build
```

### Database
```bash
npx prisma studio    # Open Prisma Studio (database GUI)
npx prisma db push   # Push schema changes to database
npx prisma generate  # Generate Prisma client
npx prisma migrate dev # Create and apply migrations
```

### Code Quality
```bash
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript type checking
```

### Testing (when implemented)
```bash
npm run test         # Run test suite
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate test coverage report
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="file:./dev.db"

# Authentication
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Application
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Optional: External Services
# OPENAI_API_KEY="your-openai-api-key"          # For AI features
# CLOUDINARY_URL="your-cloudinary-url"          # For file uploads
# STRIPE_SECRET_KEY="your-stripe-secret-key"    # For payments
```

### Database Schema

The application uses Prisma with SQLite. The schema includes:

- **Users**: Authentication and profiles
- **Projects**: Music projects with versioning
- **Tracks**: Individual audio tracks
- **Collaborations**: Real-time collaboration sessions
- **Messages**: Direct messaging system
- **Voice Clones**: AI voice cloning data
- **Challenges**: Competition system
- **Lessons**: Learning platform content

## 🎨 Design System

Harmonix uses a modern, music-focused design system:

### **Color Palette**
- **Primary**: Purple gradient (#9333ea to #ec4899)
- **Background**: Dark theme optimized for music production
- **Accent Colors**: Blue, green, orange, and pink for different states

### **Typography**
- **Primary Font**: Geist Sans (modern, clean)
- **Mono Font**: Geist Mono (for code and technical elements)

### **Components**
- **Button Variants**: Default, outline, music (gradient), destructive
- **Form Elements**: Custom styled inputs, selects, and controls
- **Audio Controls**: Professional mixing console aesthetics

## 🚀 Deployment

### Vercel (Recommended)

For complete deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

#### Quick Vercel Setup

1. **Connect Repository**
   ```bash
   # Install Vercel CLI
   npm install -g vercel

   # Login and deploy
   vercel login
   vercel
   ```

2. **Set Environment Variables in Vercel Dashboard**
   ```env
   DATABASE_URL=your_production_database_url
   JWT_SECRET=your_secure_jwt_secret
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ```

3. **Deploy to Production**
   ```bash
   vercel --prod
   ```

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](./CONTRIBUTING.md) for details.

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/your-feature`
3. **Make your changes** and test thoroughly
4. **Commit with clear messages**: `git commit -m "Add: feature description"`
5. **Push to your branch**: `git push origin feature/your-feature`
6. **Create a Pull Request**

### Code Standards

- **TypeScript**: Strict type checking enabled
- **ESLint**: Airbnb config with custom rules
- **Prettier**: Automated code formatting
- **Conventional Commits**: Structured commit messages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Prisma Team** for the excellent ORM
- **Tailwind CSS** for the utility-first styling
- **Radix UI** for accessible component primitives
- **Lucide** for beautiful icons
- **Vercel** for hosting and deployment

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/your-username/harmonix/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/harmonix/discussions)
- **Email**: support@harmonix.com

## 🎵 What's Next?

We're continuously improving Harmonix. Upcoming features include:

- **Mobile App**: React Native companion app
- **Advanced AI**: More sophisticated music generation
- **Live Streaming**: Real-time concert streaming
- **Plugin System**: Third-party integrations
- **Advanced Analytics**: Machine learning insights
- **Cloud Storage**: Enhanced file management

---

**Made with ❤️ for musicians, by musicians**

*Harmonix - Where music creation meets collaboration*
