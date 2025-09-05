# Mohamed Adel Youssef - Portfolio Website

A modern, responsive one-page portfolio website built with React.js, Vite, and TailwindCSS. This portfolio showcases my skills, projects, and professional experience as a Junior Software Engineer.

## 🚀 Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Smooth Navigation**: Navbar with smooth scrolling to different sections
- **Interactive Components**: Animated cards, hover effects, and transitions
- **Contact Form**: Functional contact form with JavaScript validation
- **Modern UI/UX**: Clean design with gradient backgrounds and professional styling
- **Performance Optimized**: Built with Vite for fast development and production builds

## 📋 Sections

1. **About**: Personal introduction, role, and contact information
2. **Skills**: Technical skills with proficiency levels and certifications
3. **Projects**: Featured projects including IoT and Data Science work
4. **Contact**: Contact form and social media links

## 🛠️ Technologies Used

- **Frontend**: React.js 18.2.0
- **Build Tool**: Vite 5.2.0
- **Styling**: TailwindCSS 3.4.3
- **Icons**: Heroicons (SVG)
- **Fonts**: Inter (Google Fonts)

## 📦 Installation & Setup

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/mohamedadel-17/portfolio_maim.git
   cd portfolio_maim
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the portfolio

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🏗️ Project Structure

```
portfolio_maim/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎨 Customization

### Colors
The color scheme can be customized in `tailwind.config.js`:
```javascript
colors: {
  primary: '#3B82F6',    // Blue
  secondary: '#1E40AF',  // Dark Blue
  accent: '#F59E0B',     // Amber
}
```

### Content
Update personal information in the respective component files:
- **About.jsx**: Personal info, bio, contact details
- **Skills.jsx**: Technical skills and certifications
- **Projects.jsx**: Project details and descriptions
- **Contact.jsx**: Contact information and social links

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Form Validation

The contact form includes client-side validation for:
- **Name**: Required, minimum 2 characters
- **Email**: Required, valid email format
- **Message**: Required, minimum 10 characters

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the deployment prompts

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Mohamed Adel Youssef**
- Email: mohamedadelq17@gmail.com
- LinkedIn: [Mohamed Adel](https://www.linkedin.com/in/dula-jr)
- GitHub: [mohamedadel-17](https://github.com/mohamedadel-17)
- Location: Alexandria, Egypt

## 🙏 Acknowledgments

- Built with [React.js](https://reactjs.org/)
- Styled with [TailwindCSS](https://tailwindcss.com/)
- Icons from [Heroicons](https://heroicons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)

---

**Note**: This portfolio is part of a web development assignment demonstrating proficiency in HTML, CSS, JavaScript, and React.js with modern development practices.
