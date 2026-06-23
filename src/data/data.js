import netflix from '../assets/Netflix.png'
import chatApp from '../assets/ChatApp.png'
import foodie from '../assets/Foodie.png'
import coding from '../assets/Coding.png'
export const skills = {
  frontend: [
    "React",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Redux"
  ],

  tools: [
    "Git",
    "GitHub",
    "Vite",
    "VS Code"
  ],

  design: [
    "UI/Ux",
    "Responsive Design",
  ]
};

export const projects = [
  {
    title: "Basic Web Chat-App",
    description:
      "A basic web chat app for online real time communication with your friends",

    image:chatApp,

    tech: ["React", "Tailwind", "Node.jS","MongoDb","Express.js"],

    github: "https://github.com/Anujgit2004/ChatApp.git",

    demo: "https://chatapp-frontend-nv7c.onrender.com",
  },

  {
    title: "Food Ordering Site Clone",

    description:
      "This site has delicious food options form different cousine in the world",

    image:
      foodie,

    tech: ["Html", "Css", "Javascript"],

    github: "https://github.com/Anujgit2004/Foodie_-Food-ordering-website-.git",

    demo: "https://foodies-yngj.onrender.com",
  },

  {
    title: "Netflix Clone",

    description:
      "This is a clone of netflix, a streaming site which allow you to experience amazing movies,shows etc. around the world",

    image:
     netflix,

    tech: ["React", "Tailwind" ,"API"],

    github: "https://github.com/Anujgit2004/Projects.git",

    demo: "https://netflix-clone-1jel.onrender.com",
  },
  {
    title: "Coding Ninja Clone",

    description:
      "This is a clone of Coding Ninja Bootcamp, an educational platform which provide market demanding knowledge",

    image:
     coding,

    tech: ["React", "Tailwind"],

    github: "https://github.com/Anujgit2004/Coding-Ninja-Clone.git",

    demo: "#",
  },
];