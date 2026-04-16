# Security Policy

## Reporting a Vulnerability

**Please do not open public issues for security vulnerabilities.**

If you discover a security vulnerability, please send an email to the project maintainers with:

1. Description of the vulnerability
2. Steps to reproduce
3. Potential impact
4. Your contact information (optional)

Please allow time for the maintainers to address the issue before public disclosure.

## Security Best Practices

When using this application:

- Keep your `.env` files secure and never commit them to version control
- Use strong passwords for MongoDB and admin accounts
- Run security updates for all dependencies regularly
- Use HTTPS in production environments
- Keep Node.js and npm updated
- Regularly audit dependencies: `npm audit`

## Dependencies Security

We monitor and update dependencies for security vulnerabilities. To check for vulnerabilities:

```bash
npm audit
npm audit fix    # To automatically fix vulnerabilities
```

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Security Headers

For production deployments, ensure you implement:
- Content Security Policy (CSP)
- X-Frame-Options
- X-Content-Type-Options
- Strict-Transport-Security
- X-XSS-Protection

Consider using middleware like `helmet.js` for Express.js applications.
