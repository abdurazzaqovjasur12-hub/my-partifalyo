/**
 * PROJECTS — edit this file to add or update projects. No component changes needed.
 *
 * How to add a project:
 *   1. (Optional) Put a screenshot in the /img folder, e.g. img/underwater-world.jpg
 *      Recommended: 16:10 ratio, ~1600×1000px, compressed JPG/WebP under ~300 KB.
 *   2. Copy one of the objects below and fill in the fields.
 *
 * Fields:
 *   id           unique, lowercase, no spaces
 *   title        project name — string or { uz, ru, en }
 *   subtitle     (optional) short tagline under the title — string or { uz, ru, en }
 *   description  one or two short sentences ("" → shows "Description coming soon.")
 *                Either one string for all languages, or one per language:
 *                { uz: "...", ru: "...", en: "..." } (missing languages fall back to English)
 *   image        file name inside /img, e.g. "underwater-world.jpg" (null → styled placeholder)
 *   technologies list of tech names, e.g. ["HTML", "CSS", "JavaScript"] ([] → hidden)
 *   liveUrl      deployed website URL ("" → Live Demo button is shown as unavailable)
 *   githubUrl    repository URL ("" → GitHub button is shown as unavailable)
 */
export const projects = [
  {
    id: "underwater-world",
    title: "Underwater World",
    subtitle: {
      uz: "Interaktiv suv osti tajribasi",
      ru: "Интерактивное подводное путешествие",
      en: "Interactive Underwater Experience",
    },
    description: {
      uz: "Okean sirlarini zamonaviy 3D vizual effektlar va interaktiv animatsiyalar orqali kashf etishga imkon beruvchi immersiv veb-loyiha. Foydalanuvchilar suv osti dunyosini o‘rganishi, turli dengiz mavjudotlari bilan tanishishi va okeanning sirli chuqurliklariga virtual sayohat qilishi mumkin. Loyiha kreativ dizayn, zamonaviy texnologiyalar va interaktiv tajribani birlashtiradi.",
      ru: "Иммерсивный веб-проект, который позволяет открывать тайны океана с помощью современных 3D-эффектов и интерактивных анимаций. Пользователи могут исследовать подводный мир, знакомиться с разными морскими обитателями и совершить виртуальное путешествие в таинственные глубины океана. Проект объединяет креативный дизайн, современные технологии и интерактивный опыт.",
      en: "An immersive web project that lets you uncover the secrets of the ocean through modern 3D visual effects and interactive animations. Users can explore the underwater world, meet a variety of sea creatures and take a virtual journey into the mysterious depths of the ocean. The project brings together creative design, modern technology and an interactive experience.",
    },
    image: "ocean explorer.jpg",
    // from the project's package.json
    technologies: ["Vue.js", "Three.js", "GSAP", "Vite"],
    liveUrl: "https://abdurazzaqovjasur12-hub.github.io/ocean-explorer/",
    githubUrl: "https://github.com/abdurazzaqovjasur12-hub/ocean-explorer",
  },
  {
    id: "vue-cenima",
    title: "VUE-CENIMA",
    subtitle: {
      uz: "Zamonaviy kino striming platformasi",
      ru: "Современная платформа для просмотра фильмов",
      en: "Modern Movie Streaming Platform",
    },
    description: {
      uz: "Vue.js yordamida yaratilgan zamonaviy kino platformasi. Foydalanuvchilar filmlarni ko‘rishi, qidirishi, janrlar bo‘yicha saralashi va sevimli filmlarini kashf qilishi mumkin. Loyiha zamonaviy UI dizayn, qulay navigatsiya va interaktiv imkoniyatlarni birlashtiradi.",
      ru: "Современная киноплатформа, созданная на Vue.js. Пользователи могут смотреть и искать фильмы, сортировать их по жанрам и открывать для себя любимые картины. Проект сочетает современный UI-дизайн, удобную навигацию и интерактивные возможности.",
      en: "A modern movie platform built with Vue.js. Users can watch and search for films, sort them by genre and discover their favourites. The project combines a modern UI design, intuitive navigation and interactive features.",
    },
    image: "vue-cinema.webp",
    technologies: ["Vue.js"],
    liveUrl: "https://abdurazzaqovjasur12-hub.github.io/VUE-/",
    githubUrl: "https://github.com/abdurazzaqovjasur12-hub/VUE-",
  },
  {
    id: "tatembo",
    title: "TATEMBO",
    subtitle: {
      uz: "Zamonaviy onlayn savdo platformasi",
      ru: "Современная платформа электронной коммерции",
      en: "Modern E-Commerce Platform",
    },
    description: {
      uz: "Zamonaviy va qulay onlayn savdo platformasi. Foydalanuvchilar mahsulotlarni ko‘rishi, savatga qo‘shishi, mahsulotlar sonini o‘zgartirishi va umumiy narxni avtomatik hisoblab, buyurtma berishi mumkin. Sayt sodda navigatsiya, zamonaviy dizayn va barcha qurilmalarga moslashuvchan interfeys bilan ishlab chiqilgan.",
      ru: "Современная и удобная платформа онлайн-торговли. Пользователи могут просматривать товары, добавлять их в корзину, менять количество и оформлять заказ — итоговая сумма рассчитывается автоматически. Сайт отличается простой навигацией, современным дизайном и адаптивным интерфейсом для всех устройств.",
      en: "A modern, easy-to-use online store. Users can browse products, add them to the cart, change quantities and place an order, with the total price calculated automatically. The site features simple navigation, a modern design and a responsive interface that works on every device.",
    },
    image: "tatembo.jpg",
    // key features (shown as chips)
    technologies: ["Product Catalog", "Shopping Cart", "Dynamic Price Calculation", "Order Form", "Responsive Design"],
    liveUrl: "https://abdurazzaqovjasur12-hub.github.io/tatembo/",
    githubUrl: "https://github.com/abdurazzaqovjasur12-hub/tatembo",
  },
  {
    id: "todo-list",
    title: "TUDO-LIST",
    subtitle: {
      uz: "Aqlli vazifalarni boshqarish ilovasi",
      ru: "Умное приложение для управления задачами",
      en: "Smart Task Management Application",
    },
    description: {
      uz: "Kundalik vazifalar va rejalarni boshqarish uchun yaratilgan zamonaviy va interaktiv veb-ilova. Foydalanuvchilar yangi vazifalar qo‘shishi, ularni tahrirlashi, o‘chirishi va bajarilgan deb belgilashi mumkin. Ilova bajarilgan vazifalarni kuzatish, statistikani ko‘rish va kundalik ishlarni tartibli tashkil qilish imkonini beradi.",
      ru: "Современное интерактивное веб-приложение для управления ежедневными задачами и планами. Пользователи могут добавлять новые задачи, редактировать и удалять их, а также отмечать выполненные. Приложение позволяет отслеживать выполненные задачи, просматривать статистику и упорядоченно организовывать повседневные дела.",
      en: "A modern, interactive web app for managing daily tasks and plans. Users can add new tasks, edit and delete them, and mark them as done. The app lets you track completed tasks, view statistics and keep your everyday work organised.",
    },
    image: "tudo-list.jpg",
    // key features (shown as chips)
    technologies: ["Add, Edit & Delete Tasks", "Task Completion Tracking", "Progress Statistics", "List & Grid Views", "Responsive Design"],
    liveUrl: "https://abdurazzaqovjasur12-hub.github.io/tudo-list/",
    githubUrl: "https://github.com/abdurazzaqovjasur12-hub/tudo-list",
  },
];
