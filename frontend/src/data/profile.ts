export const languages = ['fr', 'en'] as const;
export type Lang = (typeof languages)[number];
export const profile = {
  name: 'Issam Lammri',
  email: 'issamlammri5@gmail.com',
  github: 'https://github.com/IssamLammri',
  linkedin: 'https://www.linkedin.com/in/issam-lammri-2a3174163/',
};

export const copy = {
  fr: {
    langName: 'Français',
    nav: ['Accueil', 'Expertises', 'Parcours', 'Projets', 'Blog'],
    role: 'Responsable des solutions techniques & DPO',
    intro: 'Chez Live Session, je pilote l’ensemble des projets web et IA, de la conception UI/UX à la mise en production. J’intègre le RAG aux applications métier et j’utilise l’IA pour accélérer le développement.',
    description: 'Issam Lammri, responsable des solutions techniques et DPO chez Live Session. Pilotage de projets web et IA, conception UI/UX, applications RAG et automatisation.',
    available: 'À l’écoute de nouvelles opportunités',
    contact: 'Me contacter',
    career: 'Mon parcours',
    seeCareer: 'Découvrir mon parcours',
    read: 'Lire le blog',
    expertise: 'Mes expertises',
    projects: 'Projets sélectionnés',
    categories: ['Expérience', 'Formation', 'Certifications'],
    recent: 'Derniers articles',
    all: 'Tous les articles',
    blogTitle: 'Le blog d’Issam Lammri',
    blogIntro: 'Des méthodes et des exemples pour développer des applications web, piloter un projet et intégrer l’IA au quotidien.',
    back: 'Retour au blog',
    top: 'Retour en haut',
    skip: 'Aller au contenu',
    footer: 'Portfolio d’Issam Lammri',
  },
  en: {
    langName: 'English',
    nav: ['Home', 'Expertise', 'Experience', 'Projects', 'Blog'],
    role: 'Technical Solutions Manager & DPO',
    intro: 'I lead all web and AI projects at Live Session, from UI/UX design to production. I integrate retrieval-augmented generation (RAG) into business applications and use AI to speed up development.',
    description: 'Issam Lammri, Technical Solutions Manager and Data Protection Officer (DPO) at Live Session. Web and AI projects, UI/UX design, RAG applications and automation.',
    available: 'Open to new opportunities',
    contact: 'Contact me',
    career: 'My background',
    seeCareer: 'Explore my background',
    read: 'Read the blog',
    expertise: 'My expertise',
    projects: 'Selected projects',
    categories: ['Experience', 'Education', 'Certifications'],
    recent: 'Latest articles',
    all: 'All articles',
    blogTitle: 'Issam Lammri’s blog',
    blogIntro: 'Practical examples and techniques for building web applications, managing projects and putting AI to work.',
    back: 'Back to the blog',
    top: 'Back to top',
    skip: 'Skip to content',
    footer: 'Issam Lammri’s portfolio',
  },
};

export function localDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}
