# Animated Portfolio

A beautiful, modern, and animated portfolio website built with React and Framer Motion.

## Features

- 🎨 **Modern UI Design** - Clean, professional interface with smooth animations
- ✨ **Smooth Animations** - Powered by Framer Motion for engaging user experience
- 📱 **Responsive Design** - Works perfectly on all device sizes
- 🎯 **Interactive Navigation** - Smooth scroll navigation with active section highlighting
- 🚀 **Fast Performance** - Built with Vite for lightning-fast development and builds

## Sections

- **Hero** - Eye-catching introduction with animated background
- **About** - Personal information and background
- **Skills** - Animated skill bars and technology tags
- **Projects** - Showcase of featured projects with hover effects
- **Contact** - Contact form and social links

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:
```bash
npm run build
```

### Preview

Preview the production build:
```bash
npm run preview
```

## Customization

- Update personal information in the component files (Hero.jsx, About.jsx, Contact.jsx)
- Add your resume PDF file to the `public` folder and name it `resume.pdf`
- Modify colors in `src/index.css` (CSS variables)
- Add your projects in `src/components/Projects.jsx`
- Update skills in `src/components/Skills.jsx`
- Customize animations by modifying Framer Motion props

## Resume Download Feature

The portfolio includes a resume download button in both the Hero section and Contact section. To add your resume:

1. Create a PDF file of your resume
2. Save it as `resume.pdf` in the `public` folder
3. The download functionality will automatically work

If your resume has a different name or location, update the `handleResumeDownload` function in `src/components/Hero.jsx` and `src/components/Contact.jsx`.

## Email Functionality

The contact form uses **Formspree** (free alternative to EmailJS) to send emails directly from the browser. To set it up:

1. **Create a free Formspree account**: Go to [https://formspree.io/](https://formspree.io/) and sign up
2. **Create a new form** in the dashboard
3. **Get your form endpoint** (looks like `https://formspree.io/f/xxxxx`)
4. **Update** `src/components/Contact.jsx`:
   - Find the line: `const formspreeEndpoint = 'https://formspree.io/f/YOUR_FORMSPREE_ID'`
   - Replace `YOUR_FORMSPREE_ID` with your actual form endpoint
5. **Detailed setup guide**: See `FORMSPREE_SETUP.md` for step-by-step instructions

**Alternative**: The guide also includes setup for **Web3Forms** (completely free, unlimited).

The form includes:
- Success/error messages
- Loading state while sending
- Automatic form reset after successful submission

## Technologies

- React 18
- Vite
- Framer Motion
- CSS3

## License

MIT
