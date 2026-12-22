export const team = [
  {
    name: 'K. V. Diwakar Reddy',
    role: 'Video Creator',
    bio: 'Leads hands-on gadget reviews, walkthroughs, and tutorial production across AIO TECH channels.',
    email: 'diwakar@aiotechkd.com',
    image: '/images/diwakar.jpeg',
    instagram: 'https://www.instagram.com/kristipatidiwakarreddy/',
  },
  {
    name: 'Mohammed Kaif',
    role: 'Web Designer',
    bio: 'Crafts visual systems, layout direction, and accessible reading experiences for the web.',
    image: '/images/kaif.jpg',
    instagram: 'https://www.instagram.com/mohammedkaifns/',
    email: 'mohammedkaifns@gmail.com',
  },
  {
    name: 'Nikhil Dalabanjan',
    role: 'Web Developer',
    bio: 'Builds and maintains the frontend architecture, performance tooling, and interactive features.',
    image: '/images/nikhil.png',
    instagram: 'https://www.instagram.com/nikhil_djn_/',
    email: 'dnikhil0306@gmail.com',
  },
  {
    name: 'Fahad Sait',
    role: 'Content Creator',
    bio: 'Breaks down tech trends, buying advice, and everyday software workflows into clear reads.',
    image: '/images/fahad.jpeg',
    instagram: 'https://www.instagram.com/fksait/',
    email: 'fksait9038@gmail.com',
  },
  {
    name: 'S. KOUSHIK',
    role: 'DevOps',
    bio: 'Manages deployments, reliability, domain infrastructure, and automation pipelines.',
    image: '/images/koushik.jpeg',
    instagram: 'https://www.instagram.com/salanki_koushik/',
    email: 'salankikoushik07@gmail.com',
  },
];

export const getMemberByName = (name) =>
  team.find((member) => member.name === name) || team[0];
