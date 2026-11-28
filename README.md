# Overview

Joshua Watkins' Developer Portfolio is a responsive React single-page application that presents my development projects, software skills, and technical milestones. The app is designed to make it easy to explore my work by filtering projects by category and opening individual project details in an interactive modal.

The portfolio is available online at [jwatkinsm.github.io/my-portfolio](https://jwatkinsm.github.io/my-portfolio/).

To run the app locally:

1. Install Node.js and npm.
2. From the project directory, run `npm install`.
3. Start the development server with `npm start`.
4. Open [http://localhost:3000](http://localhost:3000).

I built this portfolio to strengthen my front-end development skills, practice organizing a React application, and create a clear presentation of the projects and technologies I have learned.

[Software Demo Video] [https://youtu.be/eB2EHr1oBVs](https://youtu.be/eB2EHr1oBVs)

# Web Pages

This React application uses one main page with navigation links that scroll to the following sections:

- **About** provides my developer introduction and a dynamically rendered list of software skills.
- **Projects** dynamically filters the project cards by All, Web, or Mobile. Selecting a card opens a modal containing the project's description, technologies, repository link, and image navigation when multiple screenshots are available.
- **Achievements** displays milestones generated from the portfolio data module.

The header and footer provide links to my GitHub and LinkedIn profiles. The navigation uses in-page anchors, so the project is a single interactive experience rather than a set of separately loaded pages.

# Development Environment

- **Editor:** Visual Studio Code
- **Runtime and package manager:** Node.js and npm
- **Build tools:** Webpack and Babel
- **Framework:** React
- **Languages:** JavaScript, JSX, HTML, and CSS
- **Libraries:** React DOM, React Testing Library, Jest, CSS Loader, Style Loader, and HTML Webpack Plugin
- **Deployment:** GitHub Actions and GitHub Pages

# Useful Websites

* [React Documentation](https://react.dev/)
* [Webpack Documentation](https://webpack.js.org/)
* [MDN Web Docs](https://developer.mozilla.org/)
* [GitHub Pages Documentation](https://docs.github.com/en/pages)
* [GitHub Actions Documentation](https://docs.github.com/en/actions)

# AI Disclousure

I used AI tools as a learning and reference resource during this project. I used them mainly to brainstorm design ideas, clarify syntax questions, review logic, API data retrieiving and point me toward useful documentation when I got stuck.

When I received suggestions, I did not rely on them blindly. I reviewed the ideas carefully, rewrote code in my own style, adjusted variable and method names to match my project, and made sure the final solution fit naturally into my existing structure.

Using AI in this way helped me better understand programming concepts while still making sure I could explain the code, justify my design choices, and demonstrate my understanding during the video walkthrough.

# Future Work

* Replace placeholder project images with screenshots or recorded demonstrations.
* Add real project detail and screenshot data for every project.
* Improve accessibility with stronger focus management and additional modal keyboard navigation.
* Add a contact section or direct email link.