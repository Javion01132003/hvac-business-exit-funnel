#!/bin/bash

# Quick Deployment Script for HVAC Business Exit Funnel
# Run this script to deploy to multiple platforms

echo "🚀 HVAC Business Exit Funnel - Quick Deploy"
echo "=========================================="

# Build the project
echo "📦 Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    echo ""
    echo "🌐 Deployment Options:"
    echo "1. Vercel (Already deployed): https://legacy-exit-otv40c446-genzinvestorr-8816s-projects.vercel.app"
    echo "2. Netlify: Run 'netlify deploy --prod --dir=dist'"
    echo "3. GitHub Pages: Push dist/ folder to gh-pages branch"
    echo "4. Surge.sh: Run 'surge dist/'"
    echo "5. Firebase: Run 'firebase deploy'"
    
    echo ""
    echo "📁 Build files are in the 'dist' folder"
    echo "You can upload the contents of 'dist' to any static hosting service"
    
else
    echo "❌ Build failed. Please check the errors above."
fi
