# Portfolio Worklog

## v0.0 - Setup

### Development environment

- Installed Node.js 26.15.1 (LTS). An LTS release gives long-term support and stays within the range Astro requires.
- Installed the GitHub CLI and set Git to authenticate through it, so repository creation and pushes share one login.

### Astro project

- Scaffolded the project from Astro's minimal template. Starting nearly empty keeps every layout and style decision deliberate, with no starter code to remove later.
- Named the package `portfolio-website`.
- Confirmed the development server responds at http://localhost:4321.

### Git ignore rules

- Kept the entries Astro provides and extended them to cover every log file, every environment file variant, and Windows system files.
- Kept personal, machine-specific exclusions in `.git/info/exclude` instead, so the shared rules only hold what applies to everyone. That file is never pushed, so it has to be set up again in each new clone.
- The repository is public, so these rules were in place before the first commit.

### Worklog

- Added this file to record each version's work and the reasoning behind it, updated with every commit.
