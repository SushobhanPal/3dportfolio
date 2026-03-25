# Sushobhan Pal - 3D Portfolio

A futuristic, highly professional 3D portfolio website built with Next.js, Three.js, and React Three Fiber. This portfolio showcases AI & ML projects, hackathon achievements, and technical expertise with stunning 3D animations and cyberpunk aesthetics.

## 🚀 Features

### 🎯 Core Features
- **Immersive 3D Experience**: Full 3D neural network in the hero section with mouse-controlled camera
- **Interactive 3D Components**: Floating cards, skill spheres, and animated project displays
- **Professional Design**: Clean, futuristic cyberpunk theme with glassmorphism and neon accents
- **Performance Optimized**: Lazy loading, dynamic imports, and performance fallbacks
- **Responsive Design**: Fully responsive across all devices

### 🎨 Visual Features
- **Neural Network Visualization**: Animated 3D neural network with particle connections
- **3D Skill Sphere**: Interactive rotating sphere with skill tags
- **Floating 3D Cards**: Project cards with hover effects and 3D transformations
- **Glitch Text Effects**: Holographic text animations with cyberpunk aesthetics
- **Neon Lighting**: Dynamic lighting with blue, purple, and cyan neon accents

### 📊 Sections
1. **Hero Section**: 3D neural network with animated name and description
2. **About Section**: 3D floating card with personal information and stats
3. **Skills Section**: Interactive 3D skill sphere with categorized skills
4. **Projects Section**: 3D tilt cards for featured and additional projects
5. **Achievements Section**: Timeline with 3D trophy icons and category breakdown
6. **Contact Section**: Minimal form with animated inputs and contact information

## 🛠️ Tech Stack

### Core Technologies
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **React Three Fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for R3F

### Animation & Interaction
- **Framer Motion** - Smooth animations and transitions
- **GSAP** - Advanced animation capabilities
- **React Intersection Observer** - Scroll-triggered animations

### Styling & Design
- **Glassmorphism** - Modern frosted glass effects
- **Neon Aesthetics** - Cyberpunk color scheme
- **CSS-in-JS** - Component-level styling

## 📦 Installation

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-3d
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000) to view the portfolio

## 🚀 Deployment

### Vercel Deployment (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [Vercel](https://vercel.com/)
   - Connect your GitHub repository
   - Vercel will automatically detect the Next.js project
   - Click "Deploy" and wait for the build to complete

3. **Environment Variables**
   No environment variables are required for this project.

### Other Deployment Options

#### Netlify
```bash
npm run build
npm run start
```
Deploy the `out` directory to Netlify.

#### Docker
```bash
docker build -t portfolio-3d .
docker run -p 3000:3000 portfolio-3d
```

## 🎯 Performance Optimization

### Built-in Optimizations
- **Lazy Loading**: 3D components are loaded only when needed
- **Dynamic Imports**: Heavy components are dynamically imported
- **Suspense Boundaries**: Graceful loading states
- **Performance Detection**: Automatic quality reduction on low-end devices
- **Memory Management**: Proper cleanup of Three.js objects

### Performance Tips
1. **Browser Compatibility**: The site includes fallbacks for browsers without WebGL support
2. **Mobile Optimization**: Reduced animations and effects on mobile devices
3. **Bundle Size**: Tree-shaking and code splitting minimize bundle size
4. **Image Optimization**: Automatic image optimization via Vercel

### Performance Monitoring
- Use Chrome DevTools Performance tab to monitor frame rates
- Check Lighthouse scores for performance metrics
- Monitor bundle size with `npm run build` output

## 🎨 Customization

### Color Scheme
Edit `tailwind.config.js` to customize the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      neon: {
        blue: '#00f0ff',
        cyan: '#00ffff',
        purple: '#a020f0',
        // Add your colors
      }
    }
  }
}
```

### 3D Components
Modify 3D components in `src/components/three/`:
- `NeuralNetwork.tsx` - Hero section 3D network
- `SkillSphere.tsx` - Skills visualization
- `CanvasWrapper.tsx` - Three.js setup and optimization

### Content
Update content in `src/lib/data.ts`:
- Personal information
- Projects and descriptions
- Skills and proficiency levels
- Achievements and timeline

## 🔧 Development

### Project Structure
```
portfolio-3d/
├── src/
│   ├── app/                    # Next.js App Router
│   ├── components/
│   │   ├── sections/          # Main page sections
│   │   ├── three/             # 3D components
│   │   ├── ui/                # Reusable UI components
│   │   └── common/            # Shared components
│   ├── lib/                   # Utilities and data
│   └── styles/               # Global styles
├── public/                   # Static assets
└── src/app/
    ├── layout.tsx            # Root layout
    ├── page.tsx              # Home page
    └── globals.css           # Global styles
```

### Adding New Sections
1. Create a new component in `src/components/sections/`
2. Add the section to `src/app/page.tsx`
3. Update navigation if needed
4. Add corresponding data to `src/lib/data.ts`

### Adding New 3D Components
1. Create the component in `src/components/three/`
2. Use React Three Fiber and Drei for 3D functionality
3. Implement performance optimizations
4. Add fallbacks for low-performance devices

## 🐛 Troubleshooting

### Common Issues

**WebGL Not Supported**
- The site includes fallbacks for browsers without WebGL
- Static backgrounds will be shown instead of 3D content

**Performance Issues**
- Reduce animation complexity in `CanvasWrapper.tsx`
- Enable performance mode in 3D components
- Check browser console for memory warnings

**Build Errors**
- Ensure all dependencies are installed: `npm install`
- Check TypeScript configuration in `tsconfig.json`
- Verify Next.js version compatibility

### Browser Support
- **Chrome/Edge**: Full 3D support
- **Firefox**: Full 3D support
- **Safari**: Full 3D support
- **Mobile Browsers**: Optimized 3D with reduced effects

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Contact

For questions or collaboration:
- **Email**: 24cseaiml022.sushobhanpal@giet.edu
- **LinkedIn**: [Sushobhan Pal](https://www.linkedin.com/in/sushobhan-pal-970a35317/)

---

**Built with ❤️ using Next.js, Three.js, and React Three Fiber**