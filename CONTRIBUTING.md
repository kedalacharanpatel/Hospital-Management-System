# Contributing to Hospital Management System

Thank you for your interest in contributing! Please follow these guidelines:

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/hospital-management.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`

## Setup Development Environment

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your MongoDB URI
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Code Standards

- Use meaningful commit messages
- Follow the existing code style
- Add comments for complex logic
- Test your changes before submitting a PR

## Making Changes

1. Create a feature branch from `main`
2. Make your changes with clear commit messages
3. Ensure your code doesn't break existing functionality
4. Submit a pull request with a detailed description

## Pull Request Process

1. Update documentation if needed
2. Ensure all tests pass
3. Provide a clear PR title and description
4. Reference any related issues

## Issues and Bug Reports

- Use the issue tracker for bugs and feature requests
- Provide as much detail as possible
- Include steps to reproduce for bugs

## Questions?

Feel free to open an issue for any questions or discussions.
