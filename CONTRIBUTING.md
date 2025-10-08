# Contributing to VaidhID

Thank you for your interest in contributing to VaidhID! This document provides guidelines and instructions for contributing.

## 🎯 How Can I Contribute?

### Reporting Bugs
- Use the GitHub Issues tracker
- Include detailed steps to reproduce
- Specify your environment (OS, Node version, etc.)
- Include error messages and logs

### Suggesting Enhancements
- Check if the enhancement is already requested
- Provide clear use cases
- Explain why this would be useful

### Code Contributions
- Fork the repository
- Create a feature branch
- Write clean, documented code
- Add tests for new features
- Update documentation

## 🔧 Development Setup

1. **Fork and Clone**
```bash
git clone https://github.com/YOUR_USERNAME/VaidhID.git
cd VaidhID-Prototype
```

2. **Install Dependencies**
```bash
npm install
cd backend && npm install && cd ..
```

3. **Setup Environment**
```bash
cp backend/.env.example backend/.env
# Edit .env with your configuration
```

4. **Start Development**
```bash
./start-project.sh
```

## 📝 Coding Standards

### JavaScript/React Native
- Use ES6+ syntax
- Follow Airbnb style guide
- Use meaningful variable names
- Add JSDoc comments for functions
- Keep components small and focused

### File Structure
- Place components in `src/components/`
- Place screens in `src/screens/`
- Place services in `src/services/`
- Keep related files together

### Naming Conventions
- Components: PascalCase (e.g., `UserProfile.js`)
- Functions: camelCase (e.g., `getUserData()`)
- Constants: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)
- Files: Match component name (e.g., `UserProfile.js`)

## 🧪 Testing

### Before Submitting
- Run all tests: `npm test`
- Check for linting errors: `npm run lint`
- Test on both iOS and Android
- Verify backend integration

### Writing Tests
- Write unit tests for utilities
- Write integration tests for API calls
- Write E2E tests for critical flows
- Aim for 80%+ code coverage

## 📋 Pull Request Process

1. **Before Creating PR**
   - Update documentation
   - Add tests
   - Run linter
   - Test thoroughly

2. **PR Description**
   - Describe what changed
   - Reference related issues
   - Include screenshots (if UI changes)
   - List breaking changes

3. **Review Process**
   - Address review comments
   - Keep PR focused and small
   - Squash commits if needed

## 🔒 Security

### Reporting Security Issues
- **DO NOT** open public issues for security vulnerabilities
- Email security concerns privately
- Provide detailed reproduction steps
- Allow time for fixes before disclosure

### Security Best Practices
- Never commit secrets or API keys
- Use environment variables
- Validate all user inputs
- Follow OWASP guidelines
- Keep dependencies updated

## 📚 Documentation

### Code Documentation
- Add JSDoc comments to functions
- Explain complex logic
- Document API endpoints
- Keep README updated

### User Documentation
- Update guides for new features
- Include screenshots/videos
- Keep examples current
- Maintain changelog

## 🌟 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Recognized in project documentation

## 📞 Getting Help

- GitHub Discussions for questions
- Discord/Slack for real-time help
- Stack Overflow for technical issues

## 📜 Code of Conduct

### Our Pledge
We pledge to make participation in our project a harassment-free experience for everyone.

### Our Standards
- Use welcoming and inclusive language
- Respect differing viewpoints
- Accept constructive criticism
- Focus on what's best for the community
- Show empathy towards others

### Unacceptable Behavior
- Trolling or insulting comments
- Personal or political attacks
- Public or private harassment
- Publishing others' private information
- Unprofessional conduct

### Enforcement
Maintainers have the right to remove, edit, or reject contributions that violate this Code of Conduct.

## 🎓 Learning Resources

### React Native
- [React Native Docs](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)

### Blockchain
- [Hyperledger Fabric](https://hyperledger-fabric.readthedocs.io/)
- [Blockchain Basics](https://www.ibm.com/blockchain/what-is-blockchain)

### Security
- [OWASP Mobile Top 10](https://owasp.org/www-project-mobile-top-10/)
- [Secure Coding Guidelines](https://owasp.org/www-project-secure-coding-practices/)

## ✅ Checklist for Contributors

Before submitting your contribution:

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Code is commented
- [ ] Documentation updated
- [ ] Tests added/passing
- [ ] No new warnings
- [ ] Related issues linked
- [ ] Works on iOS and Android

## 🙏 Thank You!

Your contributions make VaidhID better. Thank you for taking the time to contribute!

---

**Questions?** Open a discussion on GitHub or reach out to the maintainers.
