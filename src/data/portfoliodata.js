import socialDashboardImage from '../assets/social-dashboard.svg';
import quizStudioImage from '../assets/little-quiz-studio.svg';
import paintAndDrawImage from '../assets/paint-and-draw.svg';
import pokedexImage from '../assets/pokedex-app.svg';
import wolfpackImage from '../assets/wild-wolfpack-foundation.svg';
import passwordManagerImage from '../assets/password-manager.svg';

// Keep portfolio content separate from the components so projects and achievements can be updated in one place.
export const projects = [
  {
    id: 'social-dashboard',
    title: 'Social Media Dashboard',
    category: 'Web',
    tech: ['JavaScript', 'Node.js', 'Express', 'HTML', 'CSS'],
    summary: 'A Node.js dashboard that combines sample and live social feed data, displays engagement metrics, and provides platform and sentiment analytics.',
    images: [socialDashboardImage],
    repoUrl: 'https://github.com/jwatkinsm/app-aggetator',
  },
{
    id: 'little-quiz-studio',
    title: 'Little Quiz Studio',
    category: 'Web',
    tech: ['TypeScript', 'Vite', 'CSS', 'Jest', 'ESLint'],
    summary: 'A browser-based quiz and survey builder with typed form models, reusable question types, local storage, partial-credit scoring, and downloadable responses.',
    images: [quizStudioImage],
    repoUrl: 'https://github.com/jwatkinsm/quiz-typescript',
  },
  {
    id: 'paint-and-draw',
    title: 'Paint and Draw',
    category: 'Mobile',
    tech: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Android Canvas', 'MediaStore'],
    summary: 'An Android drawing app with custom canvas strokes, preset and custom colors, brush and eraser controls, undo and redo, and PNG export to the device gallery.',
    images: [paintAndDrawImage],
    repoUrl: 'https://github.com/jwatkinsm/paintanddrawkotlin',
  },
    {
        id: 'pokedex-app',
        title: 'Pokedex App',
        category: 'Web',
        tech: ['JavaScript', 'HTML', 'CSS', 'PokeAPI'],
        summary: 'A searchable Pokemon directory that loads PokeAPI data and filters entries across generations, with dedicated detail views for individual Pokemon.',
        images: [pokedexImage],
        repoUrl: 'https://github.com/jwatkinsm/pokedex-app',
    },
    {
        id: 'wild-wolfpack-foundation',
        title: 'Wild Wolfpack Research Foundation',
        category: 'Web',
        tech: ['HTML', 'CSS', 'Font Awesome'],
        summary: 'A responsive informational website for a fictional wolf research and conservation nonprofit, covering research, sanctuary, donations, and conservation.',
        images: [wolfpackImage],
        repoUrl: 'https://github.com/jwatkinsm/wild-wolfpack-reseach-foundation',
    },
    {
        id: 'password-manager',
        title: 'Password Manager',
        category: 'Mobile',
        tech: ['Kotlin', 'Jetpack Compose'],
        summary: 'A secure password manager for Android with encryption, biometric authentication, and seamless integration with the device\'s keychain.',
        images: [passwordManagerImage],
        repoUrl: 'https://github.com/jwatkinsm/kotlin_pratice/tree/master/password_manager_final',
    }
];
export const achievements = [
  {
    id: 'ach-1',
    year: '2026',
    title: 'Full-Stack Web Development Module',
    detail: 'Built responsive web applications using React, Node.js, and automated testing suites.',
  },
  {
    id: 'ach-2',
    year: '2026',
    title: 'Modern Android Development Projects',
    detail: 'Developed Kotlin applications with Jetpack Compose, custom canvas interactions, Material 3 interfaces, and Android storage APIs.',
  },
  {
    id: 'ach-3',
    year: '2026',
    title: 'TypeScript Application Engineering',
    detail: 'Created typed browser applications with Vite, reusable modules, browser storage, automated Jest tests, and ESLint validation.',
  },
  {
    id: 'ach-4',
    year: '2024',
    title: 'API-Driven Web Development',
    detail: 'Built a PokeAPI-powered Pokedex with generation filtering, search, responsive layouts, and dynamic Pokemon detail views.',
  }
];