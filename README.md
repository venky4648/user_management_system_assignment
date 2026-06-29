# User Management System

A modern React-based application for managing user data, built with Vite and Tailwind CSS.

## 🚀 Technologies Used

- **Framework**: [React](https://react.dev/) (v19)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Routing**: [React Router](https://reactrouter.com/)
- **State & Forms**: [React Hook Form](https://react-hook-form.com/)
- **API Client**: [Axios](https://axios-http.com/)
- **Icons & UI**: [React Icons](https://react-icons.github.io/react-icons/), [React Toastify](https://fkhadra.github.io/react-toastify/)

## 📁 Project Structure

The project follows a modular structure based on features and responsibilities:

- `/src/components`: Reusable UI components (Buttons, Tables, Modals, Forms)
- `/src/pages`: Top-level routing components (like the Dashboard)
- `/src/services`: API service layers for interacting with backend endpoints
- `/src/hooks`: Custom React hooks for logic and state management
- `/src/constants`: Application-wide constants
- `/src/api`: Axios instance and interceptor configuration

## 🛠️ Getting Started

### Prerequisites

Make sure you have Node.js installed on your machine.

### Installation

1. Clone the repository and navigate to the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Building for Production

To create an optimized production build:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```

## 📝 Scripts

- `npm run dev`: Starts the Vite development server
- `npm run build`: Builds the app for production
- `npm run lint`: Runs ESLint to check for code quality issues
- `npm run preview`: Locally previews the production build
