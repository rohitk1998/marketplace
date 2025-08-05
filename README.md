# Vite + React + Redux Toolkit Boilerplate

This is a modern React application boilerplate using Vite, Redux Toolkit, and TypeScript.

## Features

- ⚡️ Vite for fast development and building
- 🔥 React 18 with TypeScript
- 📦 Redux Toolkit for state management
- 🎯 TypeScript for type safety
- 🚀 Axios for API requests
- 🔒 Authentication setup with JWT

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory with the following content:
   ```
   VITE_API_BASE_URL=http://localhost:3000
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── store/              # Redux store configuration
│   ├── store.ts       # Store setup
│   └── slices/        # Redux slices
├── services/          # API services
│   └── api.ts         # Axios instance and interceptors
├── components/        # React components
└── App.tsx           # Root component
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Redux Toolkit Setup

The project uses Redux Toolkit for state management. The store is configured in `src/store/store.ts`, and slices are located in `src/store/slices/`.

## API Services

API services are configured using Axios in `src/services/api.ts`. The configuration includes:
- Base URL configuration
- Request/Response interceptors
- Authentication token handling
- Error handling

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request 