# CSP451 CheckPoint 1 — Version Control and GitHub

## Project Title
CSP451 Version Control and GitHub — CheckPoint 1

## Description
This project demonstrates proficiency in Git version control and GitHub repository management
as part of CSP451 (DevOps and Cloud-Adjacent Topics) at Seneca College.

It includes a basic static web application built with HTML, CSS, and JavaScript, showcasing:
- Proper Git workflows (init, stage, commit, branch, merge)
- Conventional Commits message style (`feat:`, `fix:`, `docs:`, `style:`, `refactor:`)
- Feature-branch workflow with pull requests
- Professional open-source documentation

**Technologies used:** Git, GitHub CLI (`gh`), HTML5, CSS3, JavaScript (ES6)

**Author:** Alireza Mirzaei (`amirzaei7`) — Seneca College, Summer 2026

---

## Installation

### Prerequisites
- [Git](https://git-scm.com/) installed on your system
- A modern web browser (Chrome, Firefox, Edge, Safari)
- (Optional) [GitHub CLI](https://cli.github.com/) for repo management

### Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/amirzaei7/CSP451-CheckPoint1-Mirzaei.git
   cd CSP451-CheckPoint1-Mirzaei
   ```

2. Open `index.html` in your web browser:
   ```bash
   # macOS
   open index.html
   # Linux
   xdg-open index.html
   # Windows
   start index.html
   ```

---

## Usage

### Viewing the Project
Open `index.html` directly in any web browser. The landing page links to `about.html`.

### Helpful Git Commands
```bash
# View commit history
git log --oneline --graph --all --decorate

# Check working tree status
git status

# View unstaged changes
git diff

# View staged changes
git diff --staged
```

---

## Contributing

### Branching Model
- `main` — stable, production-ready code only
- `feature/<short-description>` — one branch per feature or fix

### Commit Message Convention (Conventional Commits)
| Prefix | When to use |
|--------|-------------|
| `feat:` | A new feature |
| `fix:` | A bug fix |
| `docs:` | Documentation changes only |
| `style:` | Formatting, whitespace (no logic change) |
| `refactor:` | Code restructuring without behavior change |

### Workflow
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Make changes and commit with Conventional Commits messages
4. Push: `git push origin feature/my-feature`
5. Open a Pull Request with a descriptive title and checklist body

---

## License

MIT License

Copyright (c) 2026 Alireza Mirzaei

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
