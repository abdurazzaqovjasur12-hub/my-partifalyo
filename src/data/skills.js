import {
  siHtml5,
  siCss,
  siJavascript,
  siVuedotjs,
  siGit,
  siGithub,
  siVite,
  siReact,
  siNodedotjs,
  siMongodb,
  siThreedotjs,
} from "simple-icons";

// Brand icons come from Simple Icons (CC0). Simple Icons does not ship the
// VS Code logo, so that single path is taken from Devicon (MIT, © konpa).
const fromSimpleIcons = (icon) => ({ path: icon.path, viewBox: "0 0 24 24", hex: `#${icon.hex}` });

const vscodeIcon = {
  path: "M90.767 127.126a7.968 7.968 0 0 0 6.35-.244l26.353-12.681a8 8 0 0 0 4.53-7.209V21.009a8 8 0 0 0-4.53-7.21L97.117 1.12a7.97 7.97 0 0 0-9.093 1.548l-50.45 46.026L15.6 32.013a5.328 5.328 0 0 0-6.807.302l-7.048 6.411a5.335 5.335 0 0 0-.006 7.888L20.796 64 1.74 81.387a5.336 5.336 0 0 0 .006 7.887l7.048 6.411a5.327 5.327 0 0 0 6.807.303l21.974-16.68 50.45 46.025a7.96 7.96 0 0 0 2.743 1.793Zm5.252-92.183L57.74 64l38.28 29.058V34.943Z",
  viewBox: "0 0 128 128",
  fillRule: "evenodd",
  hex: "#007ACC",
};

// Brands whose official colour is black/near-black are shown in white on the dark theme
const onDark = (icon) => ({ ...icon, hex: "#FFFFFF" });

// Titles, tab labels and descriptions live in src/i18n/locales/* under skills.categories.<id>
export const skillCategories = [
  {
    id: "frontend",
    icon: "monitor",
    skills: [
      { name: "HTML5", icon: fromSimpleIcons(siHtml5) },
      { name: "CSS3", icon: fromSimpleIcons(siCss) },
      { name: "JavaScript", icon: fromSimpleIcons(siJavascript) },
      { name: "Vue.js", icon: fromSimpleIcons(siVuedotjs) },
    ],
  },
  {
    id: "tools",
    icon: "tool",
    skills: [
      { name: "Git", icon: fromSimpleIcons(siGit) },
      { name: "GitHub", icon: onDark(fromSimpleIcons(siGithub)) },
      { name: "VS Code", icon: vscodeIcon },
      { name: "Vite", icon: fromSimpleIcons(siVite) },
    ],
  },
  {
    id: "exploring",
    icon: "compass",
    badge: true, // shows the translated "Learning" badge
    skills: [
      { name: "React", icon: fromSimpleIcons(siReact) },
      { name: "Node.js", icon: fromSimpleIcons(siNodedotjs) },
      { name: "MongoDB", icon: fromSimpleIcons(siMongodb) },
      { name: "Three.js", icon: onDark(fromSimpleIcons(siThreedotjs)) },
    ],
  },
];
