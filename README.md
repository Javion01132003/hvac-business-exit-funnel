# Legacy Exit Pro - HVAC Business Exit Funnel

A comprehensive React TypeScript application for HVAC business owners looking to sell their companies for top dollar while protecting their employees and legacy.

## 🚀 Features

### Core Functionality
- **Interactive Valuation Calculator** - Real-time business valuation with detailed breakdowns
- **Legacy Score Quiz** - Interactive quiz to determine owner priorities beyond money
- **Lead Capture System** - Professional lead capture modal with form validation
- **Results Analysis** - Detailed valuation results with optimization recommendations
- **Call Booking System** - Integrated calendar booking with qualification forms
- **Blog System** - Complete blog with article management and search functionality

### Pages
- **Landing Page** (`/`) - Hero section with calculator and lead capture
- **Calculator Results** (`/calculator/results`) - Detailed valuation analysis and legacy quiz
- **Thank You Page** (`/thank-you`) - Post-submission page with next steps
- **Booking Page** (`/book-call`) - Calendar integration and call scheduling
- **Blog Index** (`/blog`) - Article listing with search and filtering
- **Blog Post** (`/blog/:slug`) - Individual article pages with related content

## 🛠️ Tech Stack

- **Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS v3+
- **Routing**: React Router v6
- **Forms**: React Hook Form + Zod validation
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd HVAC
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
   ```
   http://localhost:3000
   ```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── CalculatorForm.tsx
│   ├── LeadCaptureModal.tsx
│   └── Footer.tsx
├── pages/              # Page components
│   ├── LandingPage.tsx
│   ├── CalculatorResults.tsx
│   ├── ThankYouPage.tsx
│   ├── BookingPage.tsx
│   ├── BlogIndex.tsx
│   └── BlogPost.tsx
├── types/               # TypeScript type definitions
│   └── index.ts
├── utils/               # Utility functions
│   └── calculator.ts
├── App.tsx             # Main app component with routing
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## 🧮 Calculator Logic

The valuation calculator uses sophisticated algorithms to determine business value:

### Base Calculation
- **Starting Multiple**: 3.2x EBITDA for HVAC businesses
- **Revenue Range**: $100K - $50M+ annual revenue
- **EBITDA Range**: $50K - $10M+ annual EBITDA

### Value Modifiers
- **Customer Retention**: Up to +0.3x for 100% retention
- **Recurring Revenue**: Up to +0.6x for 100% recurring
- **Owner Hours**: Up to +0.3x for 0 owner hours
- **Business Maturity**: Up to +0.2x for 20+ years
- **Team Size**: Up to +0.15x for 15+ employees

### Output Ranges
- **Conservative**: Base multiple - 0.5x
- **Most Likely**: Base multiple (with modifiers)
- **Premium**: Base multiple + 0.5x

## 🎨 Design System

### Colors
- **Navy**: #0A2540 (Primary brand color)
- **Orange**: #FF6B35 (CTA and accent color)
- **Gray Scale**: 50-900 range for text and backgrounds
- **Blue Scale**: 50-900 range for secondary elements

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, navy color
- **Body**: Regular weight, gray-700
- **CTAs**: Semibold, orange or navy

### Components
- **Buttons**: Primary (orange), Secondary (white with navy border), Outline (orange border)
- **Cards**: White background, rounded corners, subtle shadows
- **Forms**: Clean inputs with orange focus states
- **Sliders**: Custom styled range inputs with orange thumbs

## 📱 Responsive Design

### Breakpoints
- **Mobile**: 320px - 640px
- **Tablet**: 640px - 1024px
- **Desktop**: 1024px+

### Mobile Optimizations
- Touch-friendly buttons (min 44px height)
- Swipeable carousels
- Hamburger menu
- Sticky CTAs
- Optimized form inputs

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_WEBHOOK_URL=https://your-webhook-url.com/submit
VITE_CALENDLY_URL=https://calendly.com/your-link
VITE_GA_ID=G-XXXXXXXXXX
VITE_SITE_URL=https://legacyexitpro.com
```

### Webhook Integration
Form submissions are sent to your webhook endpoint with the following structure:

```json
{
  "formType": "calculator" | "landing" | "booking",
  "timestamp": "2025-01-20T10:30:00Z",
  "userData": {
    "firstName": "John",
    "lastName": "Smith",
    "email": "john@example.com",
    "phone": "555-555-5555",
    "companyName": "Smith HVAC"
  },
  "calculatorData": {
    "revenue": 2500000,
    "ebitda": 500000,
    "yearsInBusiness": 18,
    "employees": 12,
    "recurringRevenue": 35,
    "customerRetention": 85,
    "ownerHours": 50
  },
  "calculations": {
    "conservative": 2450000,
    "average": 3500000,
    "premium": 4900000,
    "modifiers": 850000
  },
  "source": "website"
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deployment Checklist
- [ ] All routes working correctly
- [ ] Calculator calculations accurate
- [ ] Forms validate and submit properly
- [ ] Responsive design tested on all devices
- [ ] Performance optimized (Lighthouse score 90+)
- [ ] SEO meta tags implemented
- [ ] Analytics tracking configured

## 📊 Analytics Events

The application tracks the following events:

### Page Views
- Landing page visits
- Calculator interactions
- Results page views
- Blog article reads
- Booking page visits

### User Interactions
- Calculator field completions
- Form submissions
- Button clicks
- Modal opens/closes
- Scroll depth
- Time on page

### Conversion Tracking
- Lead capture completions
- Call bookings
- Blog engagement
- Exit intent

## 🔒 Security Features

- Form validation with Zod schemas
- Honeypot fields for spam protection
- Rate limiting on form submissions
- XSS protection with React
- CSRF protection via same-origin policy

## 🎯 Performance Targets

- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1
- **Bundle Size**: < 200KB initial

## 🧪 Testing

### Manual Testing Checklist
- [ ] Calculator calculates correctly with various inputs
- [ ] Forms validate properly and show error messages
- [ ] Modal opens/closes smoothly
- [ ] All links navigate correctly
- [ ] Responsive design works on all screen sizes
- [ ] Animations perform smoothly
- [ ] No console errors

### Browser Support
- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- iOS Safari 13+
- Android Chrome 90+

## 📈 SEO Features

- Dynamic meta tags per page
- Semantic HTML5 elements
- Alt text on all images
- Schema.org markup
- XML sitemap generation
- Canonical URLs
- OpenGraph tags
- Twitter Card tags

## 🎨 Customization

### Brand Colors
Update the color scheme in `tailwind.config.js`:

```javascript
colors: {
  navy: '#0A2540',      // Your primary brand color
  orange: '#FF6B35',    // Your accent color
  // ... other colors
}
```

### Content Updates
- **Calculator Logic**: Modify `src/utils/calculator.ts`
- **Form Fields**: Update form schemas in components
- **Blog Content**: Add articles to `src/pages/BlogIndex.tsx`
- **Testimonials**: Update testimonial data in components

## 🤝 Support

For technical support or customization requests, please contact the development team.

## 📄 License

This project is proprietary software. All rights reserved.

---

**Built with ❤️ for HVAC business owners who want to exit on their terms.**
