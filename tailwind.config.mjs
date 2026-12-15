/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Charte graphique Yummy v2 — logo "sticker" + remorque vert émeraude.
        // Refonte 2026-11 : vert profond #083E23 dominant, fond crème chaud, accent citron.
        primary: {
          DEFAULT: '#0C7C5E', // Vert émeraude (remorque) — liens et boutons secondaires (contraste 4,9:1 sur crème)
          dark: '#083E23', // Vert profond (corps du logo) — header, footer, titres, boutons principaux
        },
        // Jetons « thémés » : fond blanc par défaut, vert foncé dans les zones .sur-vert / .fond-hero (voir global.css).
        page: 'rgb(var(--c-bg) / <alpha-value>)', // Fond de page : vert très pâle
        alt: 'rgb(var(--c-alt) / <alpha-value>)', // Fond de section alterné : vert pâle un cran plus soutenu
        card: 'rgb(var(--c-card) / <alpha-value>)',
        field: 'rgb(var(--c-field) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)', // Kickers, liens : vert émeraude profond sur vert pâle, citron sur vert
        ink: '#083E23', // Vert profond pour le TEXTE posé sur du citron
        lime: '#BED70B', // Vert citron ("Street Food" du logo) — accent : CTA sur fond vert, surbrillances (jamais en texte sur fond clair)
        leaf: '#5FB98A', // Vert feuille moyen — décor
        mint: 'rgb(var(--c-body) / <alpha-value>)', // Texte courant (vert très foncé sur blanc, menthe sur vert)
        cream: 'rgb(var(--c-text) / <alpha-value>)', // Texte principal et titres (vert profond sur blanc, crème sur vert) ; filets en transparence
        paper: '#FFFDF8', // Blanc chaud — cartes
        anthracite: '#303030', // Texte courant
        muted: 'rgb(var(--c-muted) / <alpha-value>)', // Texte secondaire
      },
      fontFamily: {
        // Fredoka (titres, lettrage rond dans l'esprit du logo) + Lato (texte courant).
        heading: ['Fredoka', 'sans-serif'],
        body: ['Lato', 'Open Sans', 'sans-serif'],
      },
      maxWidth: {
        prose: '62ch',
      },
    },
  },
  plugins: [],
};
