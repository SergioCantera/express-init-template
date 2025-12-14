# Express TypeScript API Template

A modern Express application template built with TypeScript and ES Modules, designed to help you create APIs quickly with best practices and type safety.

## Features

- ⚡ **TypeScript** - Full type safety and modern JavaScript features
- 📦 **ES Modules** - Native ES6 module system
- 🔥 **Fast Development** - Hot reload with tsx --watch
- 🎨 **ESLint Standard** - Consistent code style with Standard configuration
- 🌐 **CORS enabled** - Cross-Origin Resource Sharing configured
- 🔐 **Environment variables** - Secure configuration with dotenv
- 🏗️ **Clean architecture** - Organized folder structure

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express 5
- **Language**: TypeScript
- **Package Manager**: pnpm
- **Code Quality**: ESLint (Standard)

## Getting Started

### Prerequisites

- Node.js 18 or higher
- pnpm (install with `npm install -g pnpm`)

### Installation

1. **Clone the repository:**

```bash
git clone https://github.com/SergioCantera/express-init-template.git project-name
cd project-name
```

2. **Install dependencies:**

```bash
pnpm install
```

3. **Create environment file:**

Create a `.env` file in the root directory:

```env
PORT=3000
```

### Development

Start the development server with hot reload:

```bash
pnpm run dev
```

The server will start on the port defined in your `.env` file (default: 3000) and automatically restart on file changes.

### Production

1. **Build the project:**

```bash
pnpm run build
```

2. **Start the production server:**

```bash
pnpm start
```

### Code Quality

Run ESLint to check code quality:

```bash
pnpm run lint
```

Auto-fix linting issues:

```bash
pnpm run lint:fix
```

## Available Scripts

- **`pnpm run dev`** - Start development server with hot reload (tsx --watch)
- **`pnpm run build`** - Compile TypeScript to JavaScript
- **`pnpm start`** - Run the compiled production server
- **`pnpm run lint`** - Check code quality with ESLint
- **`pnpm run lint:fix`** - Auto-fix ESLint issues

## Project Structure

```
├── src/
│   ├── app.ts          # Express app configuration
│   ├── models/         # Data models
│   ├── controllers/    # Route controllers
│   └── routes/         # Application routes
├── dist/               # Compiled JavaScript (generated)
├── .env                # Environment variables
├── index.ts            # Server entry point
├── tsconfig.json       # TypeScript configuration
├── .eslintrc.json      # ESLint configuration
└── package.json        # Project dependencies and scripts
```

## Configuration Files

- **`tsconfig.json`** - TypeScript compiler options
- **`.eslintrc.json`** - ESLint rules and Standard config
- **`.eslintignore`** - Files to exclude from linting
- **`.env`** - Environment variables (create your own)

### Contributing

Feel free to submit issues and pull requests to improve the project. For major
changes, please open an issue first to discuss what you would like to change.

### License

This project is licensed under the ISC License - see the LICENSE file for
details.
