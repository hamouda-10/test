export interface Projecttype {
  id: number;
  title: string;
  description: string;
  smallDescription: string;
  image: string;
  link: string;
  githubRepo: string;
  tools: string[]; 
  onClick?: () => void; 
}

export const projects: Projecttype[] = [
  {
    id: 5,
    title: "Pizza App",
    description:
      "This is a pizza shop application built with Next.js, Tailwind CSS, and PostgreSQL. It allows users to browse and order pizzas online. The app features a user-friendly interface, a variety of pizza options, and a secure payment system. Users can customize their orders and track their deliveries in real-time. The backend is powered by Prisma for efficient database management.",
    smallDescription: "A pizza shop app with Next.js and PostgreSQL.",
    tools: ["Next.js", "Tailwind CSS", "PostgreSQL", "Prisma", "Vite", "Redux", "Vercel"],
    image:
      "/assets/images/projec/pizzaapp.jpg",
    link: "https://pizza-shop-ruddy.vercel.app/",
    githubRepo: "https://github.com/ayaosamaramadan/Pizza-Shop",
  },
  {
    id: 3,
    title: "Landing Page",
    description:
      "This is a landing page application built with JavaScript, HTML, and CSS. It features a responsive design and smooth scrolling effects. The app is designed to showcase a product or service effectively.",
    smallDescription: "A responsive landing page with smooth scrolling effects.",
    tools: ["javaScript", "HTML", "CSS", "Tailwind CSS"],
    image:
      "/assets/images/projec/intiriordesign.jpg",
    link: "https://ayaosamaramadan.github.io/landing-page2/",
    githubRepo: "https://github.com/ayaosamaramadan/landing-page2",
  },
  {
    id: 1,
    title: "E-commerce App",
    description:
      "This is a full-stack e-commerce application built with React, Node.js, Express, and MongoDB. It features user authentication, product management, and a shopping cart system. The frontend is developed using React with TypeScript and Tailwind CSS for styling. The backend is powered by Node.js and Express, with MongoDB as the database. The app is designed to provide a seamless shopping experience.",
    smallDescription: "A full-stack e-commerce app with React, Node.js, and MongoDB.",
    tools: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Vercel",
      "Redux",
    ],
    image:
      "/assets/images/projec/ecom.jpeg",
    link: "https://ecommerce-with-ososa.vercel.app/",
    githubRepo: "https://github.com/ayaosamaramadan/MERN-Ecommerce",
  },
  {
    id: 2,
    title: "Manga Store",
    description:
      "This is a manga store application built with React, JavaScript, HTML, and CSS. It allows users to browse and purchase manga online. The app features a user-friendly interface, a variety of manga options, and a shopping cart system. The frontend is developed using React with Tailwind CSS for styling.",
    smallDescription: "A manga store app with React and Tailwind CSS.",
    tools: ["javaScript", "HTML", "CSS", "Tailwind CSS", "Vercel"],
    image:
      "/assets/images/projec/mangastore.png",
    link: "https://shopping-cart-osos.vercel.app/",
    githubRepo: "https://github.com/ayaosamaramadan/Manga-Store",
  },
  {
    id: 3,
    title: "Landing Page",
    description:
      "This is a landing page application built with JavaScript, HTML, and CSS. It features a responsive design and smooth scrolling effects. The app is designed to showcase a product or service effectively.",
    smallDescription: "A responsive landing page with smooth scrolling effects.",
    tools: ["javaScript", "HTML", "CSS"],
    image:
      "/assets/images/projec/landing.JPG",
    link: "https://ayaosamaramadan.github.io/landing-page/",
    githubRepo: "https://github.com/ayaosamaramadan/landing-page",
  },
  {
    id: 4,
    title: "Burger Quiz",
    description:
      "This is a burger quiz application built with JavaScript, HTML, and CSS. It features a fun quiz format where users can test their knowledge about burgers. The app includes interactive elements and a responsive design.",
    smallDescription: "A fun burger quiz app with interactive elements.",
    tools: ["javaScript", "HTML", "CSS", "Tailwind CSS"],
    image:
      "/assets/images/projec/burger.jpeg",
    link: "https://ayaosamaramadan.github.io/burger-quiz-js/",
    githubRepo: "https://github.com/ayaosamaramadan/burger-quiz-js",
  },

  {
    id: 6,
    title: "Image Gallery",
    description:
      "This is an image gallery application built with JavaScript, HTML, and CSS. It allows users to view and explore a collection of images. The app features a responsive design and smooth transitions between images.",
    smallDescription: "An image gallery app with smooth transitions.",
    tools: ["javaScript", "HTML", "CSS"],
    image:
      "/assets/images/projec/imgslider.jpg",
    link: "https://ayaosamaramadan.github.io/image-gallery/",
    githubRepo: "https://github.com/ayaosamaramadan/image-gallery",
  },
  {
    id: 7,
    title: "React Weather App",
    description:
      "This is a weather application built with React, TypeScript, and Tailwind CSS. It allows users to check the weather forecast for different locations. The app features a user-friendly interface, real-time weather updates, and a responsive design. The frontend is developed using React with TypeScript for type safety and Tailwind CSS for styling.",
    smallDescription: "A weather app with React and TypeScript.",
    tools: ["React", "TypeScript", "Tailwind CSS", "Vite", "Redux", "Vercel"],
    image:
      "/assets/images/projec/reactweather.JPG",
    link: "https://osos-react-weather.vercel.app/",
    githubRepo: "https://github.com/ayaosamaramadan/React-weather",
  },
  {
    id: 9,
    title: "Tic Tac Toe Game",
    description:
      "This is a Tic Tac Toe game built with React, JavaScript, and Tailwind CSS. It features a simple and interactive interface where users can play the classic game against each other. The app is designed to be responsive and user-friendly.",
    smallDescription: "A classic Tic Tac Toe game with React.",
    tools: ["React", "JavaScript", "Tailwind CSS", "Vite"],
    image:
      "/assets/images/projec/xogame.JPG",
    link: "",
    githubRepo: "https://github.com/ayaosamaramadan/xogame",
  },
  {
    id: 10,
    title: "React Todo App",
    description:
      "This is a Todo application built with React, JavaScript, and Tailwind CSS. It allows users to create, edit, and delete tasks. The app features a user-friendly interface and a responsive design. Users can manage their tasks efficiently.",
    smallDescription: "A Todo app with React and Tailwind CSS.",
    tools: ["React", "JavaScript", "Tailwind CSS", "Vite", "Context API"],
    image:
      "/assets/images/projec/reactodo.JPG",
    link: "",
    githubRepo: "https://github.com/ayaosamaramadan/React-todolist",
  },
  {
    id: 11,
    title: "JavaScript Todo App",
    description:
      "This is a Todo application built with JavaScript, HTML, and CSS. It allows users to create, edit, and delete tasks. The app features a user-friendly interface and a responsive design. Users can manage their tasks efficiently.",
    smallDescription: "A Todo app with JavaScript and CSS.",
    tools: ["javaScript", "HTML", "CSS"],
    image:
      "/assets/images/projec/jstodo.JPG",
    link: "https://ayaosamaramadan.github.io/to-do-list-js/",
    githubRepo: "https://github.com/ayaosamaramadan/to-do-list-js",
  },
  {
    id: 12,
    title: "JavaScript Weather App",
    description:
      "This is a weather application built with JavaScript, HTML, and CSS. It allows users to check the weather forecast for different locations. The app features a user-friendly interface, real-time weather updates, and a responsive design.",
    smallDescription: "A weather app with JavaScript and Tailwind CSS.",
    tools: ["javaScript", "HTML", "Tailwind CSS", "Axios", "Vercel"],
    image:
      "/assets/images/projec/jsweather.JPG",
    link: "https://weather-app-js-plum-two.vercel.app/",
    githubRepo: "https://github.com/ayaosamaramadan/Weather-App",
  },
];
