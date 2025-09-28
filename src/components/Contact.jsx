import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  const email = "basheeralhamdani2000@gmail.com";

  return (
    <section id="contact" className="py-20 bg-dark-bg text-light-text">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="max-w-2xl mx-auto mb-8 text-gray-400">
          I'm currently looking for new opportunities. Whether you have a
          project in mind or just want to say hi, my inbox is always open!
        </p>
        <a
          href={`mailto:${email}`}
          className="inline-block bg-primary text-white font-bold py-3 px-8 rounded-lg mb-8 hover:bg-blue-600 transition-colors"
        >
          Say Hello
        </a>
        <div className="flex justify-center space-x-6">
          <a
            href="https://github.com/basheeralhamdani"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-primary transition-colors"
          >
            <FaGithub size={30} />
          </a>
          <a
            href="https://www.linkedin.com/in/basheer-alhamdani-2aa866266?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-primary transition-colors"
          >
            <FaLinkedin size={30} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
