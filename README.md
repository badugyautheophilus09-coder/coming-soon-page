# TechStart - Coming Soon Landing Page

A modern, animated "Coming Soon" landing page built with Next.js, React, and Tailwind CSS. Features email capture, smooth animations, and a professional startup aesthetic.

## 🚀 Features

- **Modern Design**: Clean, minimal startup-style aesthetic with soft gradients
- **Email Capture**: Functional waitlist signup with form validation
- **Animated Product Showcase**: Interactive feature carousel with smooth animations
- **Fully Responsive**: Optimized for desktop and mobile devices
- **Production Ready**: Clean component structure and production-ready code
- **Vercel Optimized**: Ready for instant deployment to Vercel

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom reusable components
- **Animations**: Tailwind CSS animations + custom keyframes
- **Deployment**: Optimized for Vercel

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd coming-soon
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Branding
Update the branding in `src/app/page.tsx`:
- Change "TechStart" to your brand name
- Update the logo in the header
- Modify colors in `tailwind.config.ts`

### Email Service Integration
The current setup uses a mock API. To integrate with a real email service:

1. **MailerLite**:
```bash
npm install @mailerlite/mailerlite-nodejs
```

2. **ConvertKit**:
```bash
npm install @convertkit/js-sdk
```

3. **Resend**:
```bash
npm install resend
```

Then update `src/app/api/waitlist/route.ts` with your service's API integration.

### Environment Variables
Create a `.env.local` file for your API keys:

```env
# Email Service API Keys
MAILERLITE_API_KEY=your_api_key_here
MAILERLITE_GROUP_ID=your_group_id_here

# Or for other services
CONVERTKIT_API_KEY=your_api_key_here
CONVERTKIT_FORM_ID=your_form_id_here

RESEND_API_KEY=your_api_key_here
RESEND_FROM_EMAIL=your_email@domain.com
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

The project is optimized for Vercel with:
- Automatic builds on git push
- Edge optimization
- Built-in analytics

### Other Platforms

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── waitlist/
│   │       └── route.ts      # Email capture API
│   ├── page.tsx              # Main landing page
│   └── layout.tsx            # Root layout
├── components/
│   ├── ui/
│   │   ├── Button.tsx        # Reusable button component
│   │   ├── Input.tsx         # Reusable input component
│   │   └── index.ts          # UI exports
│   ├── EmailSignup.tsx       # Email signup form
│   └── ProductShowcase.tsx   # Animated product showcase
├── lib/
│   └── utils.ts              # Utility functions
└── styles/
    └── globals.css           # Global styles
```

## 🎯 Customization Tips

### Colors
Modify the color scheme in `tailwind.config.ts`:
- `primary`: Main brand color (blue by default)
- `neutral`: Text and background colors

### Animations
Add new animations in `tailwind.config.ts`:
- `fade-in`: Smooth opacity transition
- `slide-up`: Upward slide animation
- `pulse-slow`: Gentle pulsing effect
- `float`: Floating animation
- `bounce-gentle`: Subtle bouncing

### Features
Update the product features in `src/components/ProductShowcase.tsx`:
- Add new features to the `features` array
- Customize icons, colors, and descriptions
- Adjust animation timing

## 📱 Responsive Design

The landing page is fully responsive with:
- Mobile-first approach
- Adaptive typography
- Touch-friendly interactions
- Optimized layouts for all screen sizes

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you have any questions or need help with customization, feel free to open an issue in the repository.

---

Built with ❤️ using Next.js and Tailwind CSS
