import { copy } from './profile';

export const expertise = [
  {
    fr: ['Développement full stack', 'Je conçois les parcours utilisateurs et les interfaces (UI/UX), puis je développe les applications web avec Vue.js, Symfony et MySQL.'],
    en: ['Full-stack development', 'I design user flows and interfaces (UI/UX), then build web applications with Vue.js, Symfony and MySQL.'],
  },
  {
    fr: ['Gestion de projet', 'En tant que Scrum Master, j’aide les équipes à définir les priorités et à livrer par étapes.'],
    en: ['Project management', 'As a Scrum Master, I help teams set priorities and ship working software in small increments.'],
  },
  {
    fr: ['IA & automatisation', 'J’utilise le RAG pour générer des réponses à partir de documents métier. J’automatise aussi les tâches répétitives des équipes.'],
    en: ['AI & automation', 'I use RAG to generate answers based on relevant passages in business documents. I also automate repetitive tasks for teams.'],
  },
];

export const experiences = [
  {
    company: 'Live Session', location: 'Crolles',
    fr: ['Nov. 2025 – aujourd’hui', copy.fr.role, 'Je coordonne les choix techniques pour nos applications web et IA, des plateformes de formation en ligne aux outils métier. En tant que délégué à la protection des données (DPO), je conseille les équipes sur l’utilisation des données personnelles.'],
    en: ['Nov 2025 – present', copy.en.role, 'I guide technical decisions for our web and AI applications, from online learning platforms to business tools. As Data Protection Officer (DPO), I advise teams on how to handle personal data.'],
  },
  {
    company: 'Live Session', location: 'Crolles',
    fr: ['Sept. 2022 – nov. 2025', 'Développeur full stack & Scrum Master', 'Développement de la plateforme de classes virtuelles MyLiveSessionManager et accompagnement de l’équipe Scrum.'],
    en: ['Sep 2022 – Nov 2025', 'Full-stack developer & Scrum Master', 'Developed the MyLiveSessionManager virtual classroom platform and supported the Scrum team.'],
  },
  {
    company: 'Live Session', location: 'Crolles',
    fr: ['Oct. 2020 – sept. 2022', 'Développeur web en alternance', 'Conception des interfaces et de l’architecture applicative de MyLiveSessionManager en parallèle de mes études à l’EPSI.'],
    en: ['Oct 2020 – Sep 2022', 'Web developer apprentice', 'Worked on the interfaces and application architecture of MyLiveSessionManager while studying at EPSI.'],
  },
  {
    company: 'ABGi France', location: 'Grenoble',
    fr: ['Mai 2020 – août 2020', 'Développeur web en stage', 'Refonte de tableaux de bord statistiques pour le suivi financier de projets sur NetboardProjet.'],
    en: ['May 2020 – Aug 2020', 'Web development intern', 'Redesigned statistical dashboards for tracking project finances in NetboardProjet.'],
  },
  {
    company: 'FlexUp', location: 'Paris',
    fr: ['Avr. 2019 – juil. 2019', 'Développeur web et Android en stage', 'Développement d’une place de marché de services sur le web et des premières interfaces de l’application Android.'],
    en: ['Apr 2019 – Jul 2019', 'Web and Android development intern', 'Built a services marketplace for the web and worked on the first screens of the Android app.'],
  },
];

export const education = [
  { date: '2020 – 2022', school: 'EPSI', fr: 'Diplôme d’ingénieur en informatique', en: 'Engineering degree in computer science' },
  { date: '2019 – 2020', school: 'Université Grenoble Alpes', fr: 'Master 1 en informatique', en: 'First year of a master’s in computer science' },
  { date: '2018 – 2019', school: 'Université Le Havre Normandie', fr: 'Licence informatique', en: 'Bachelor’s degree in computer science' },
  { date: '2015 – 2018', school: 'Université Mohamed El Bachir El Ibrahimi, Bordj Bou Arreridj', fr: 'Licence informatique', en: 'Bachelor’s degree in computer science' },
  { date: '2014 – 2015', school: 'Université Ferhat Abbas, Sétif', fr: 'Optique et mécanique de précision', en: 'Optics and precision engineering' },
];

export const certifications = [
  { date: '12/2023', school: 'M2i', fr: 'Gestion de projet', en: 'Project management' },
  { date: '04/2022', school: 'Scrum.org', fr: 'Professional Scrum Master I', en: 'Professional Scrum Master I' },
  { date: '06/2021', school: 'ENI École Informatique', fr: 'Administration d’un système Linux', en: 'Linux system administration' },
];

export const projects = [
  {
    name: 'MyLiveSessionManager', stack: 'Symfony, Vue.js, MySQL, Docker',
    fr: ['Gestion de classes virtuelles', 'Chez Live Session, j’ai contribué à l’architecture de la plateforme, développé les interfaces et les services web, puis accompagné l’équipe en tant que Scrum Master.', 'Pour faire évoluer une même fonctionnalité côté serveur et côté navigateur, nous combinions des tests unitaires avec PHPUnit et des scénarios fonctionnels avec Behat.'],
    en: ['Virtual classroom management', 'At Live Session, I contributed to the platform architecture, built interfaces and web services, and later supported the team as Scrum Master.', 'To cover features that spanned both the browser and the server, we used PHPUnit for unit tests and Behat for functional scenarios.'],
  },
  {
    name: 'NetboardProjet', stack: 'PHP, JavaScript, MySQL, MDBootstrap',
    fr: ['Suivi financier de projets', 'J’ai retravaillé les tableaux de bord statistiques de cette plateforme de gestion financière pour faciliter la lecture des données par projet.', 'Mon intervention couvrait aussi bien les requêtes et les API en PHP que la présentation des indicateurs en JavaScript.'],
    en: ['Project finance dashboards', 'I redesigned the statistical dashboards of this financial management platform to make individual project data easier to read.', 'My work covered the PHP queries and APIs as well as the presentation of metrics in JavaScript.'],
  },
  {
    name: 'FlexUp', stack: 'Symfony, MySQL, Java, Android Studio',
    fr: ['Place de marché de services', 'J’ai développé le site de la place de marché, qui met en relation les personnes qui proposent des services et celles qui les recherchent.', 'J’ai aussi travaillé sur les premières interfaces Android pour adapter le parcours d’achat et de vente à un écran mobile.'],
    en: ['Services marketplace', 'I developed the website for a marketplace that connects service providers with people looking to hire them.', 'I also worked on the first Android screens to adapt buying and selling services to a mobile display.'],
  },
];
