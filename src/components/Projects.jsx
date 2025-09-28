import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// Import ONLY your local images
import dermaiImage from "../assets/dermai-project.jpg";
import imageEditorImage from "../assets/image-editor-project.jpg";
import taskMangSys from "../assets/taskMangSys.jpg";
import elecro_shop from "../assets/elecro_shop.png";


// --- YOUR PROJECT DATA ---
const projects = [
  {
    title: "DermAI - AI Skin Cancer Detection",
    description:
      "A full-stack mobile app using a custom CNN model to classify skin lesions from images, aiding in early awareness.",
    tags: ["Flutter", "TensorFlow", "Firebase", "Python"],
    image: dermaiImage, // <-- Correctly uses the imported local image
    github: "https://github.com/basheeralhamdani/Skin-Cancer-App",
    live: "https://drive.google.com/file/d/1MbPZt0LvXpe7Erh7gUXJVcS-wLsnPbNG/view?usp=sharing",
  },

  {
    title: "Web-Based Image Editor",
    description:
      "An interactive web app built with Gradio that provides image editing tools using time domain or frequncy domain in the browser, including brightness, contrast, rotation, and filters  with extracting text from images suporting two languages Arabic and English ().",
    tags: ["Python", "Gradio", "Hugging Face"],
    image: imageEditorImage, // <-- Correctly uses the imported local image
    github:
      "https://huggingface.co/spaces/BasheerAlhamdani/web-image-editor/tree/main",
    live: "https://huggingface.co/spaces/BasheerAlhamdani/web-image-editor",
  },

  {
    title: "Task Management System",
    description:
      "A full-featured web application for managing users, tasks, and roles, built with ASP.NET Core and Entity Framework. Includes authentication, role-based authorization, and seeding for admin accounts.",
    tags: ["C#", "ASP.NET Core", "Entity Framework", "SQL Server"],
    image: taskMangSys,
    github: "https://github.com/basheeralhamdani/TaskMangmentSystem",
    live: "#",
  },

  {
    title: "Electro-Shop (Laravel E-Commerce)",
    description:
      "A comprehensive full-stack e-commerce platform built with the Laravel framework. It features role-based authentication (Admin vs. User), a dynamic AJAX-powered shopping cart for a seamless UX, and a feature-rich admin panel for complete control over products, categories, inventory, and order fulfillment.",
    tags: [
      "Laravel",
      "PHP",
      "MySQL",
      "JavaScript",
      "Blade",
      "Full-Stack",
      "E-commerce",
    ],
    image: elecro_shop,
    github: "https://github.com/basheeralhamdani/electro-shop",
    live: "https://imgur.com/a/LM5YaOX", // This link is good for showing a gallery of screenshots
  },
];

const ProjectCard = ({ title, description, tags, image, github, live }) => (
  <motion.div
    className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-primary/50 transition-shadow duration-300"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <img src={image} alt={title} className="w-full h-56 object-cover" />
    <div className="p-6">
      <h3 className="text-2xl font-bold mb-2 text-light-text">{title}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag) => (
          <span
            key={tag}
            className="bg-primary/20 text-primary text-xs font-semibold px-2.5 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="flex items-center space-x-4">
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 hover:text-primary transition-colors"
        >
          <FaGithub size={24} />
        </a>
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 hover:text-primary transition-colors"
        >
          <FaExternalLinkAlt size={22} />
        </a>
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-dark-bg text-light-text">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
