import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { BsGithub } from "react-icons/bs";
const Footer = () => {
  return (
    <>
      <footer className="border-t border-gray-700 text-white py-8 mt-32">
        <div className="container mx-auto text-center space-y-6">
          <p className="text-lg font-semibold">
            &copy; {new Date().getFullYear()} Aya Osama. All rights reserved.
          </p>
          <div className="flex justify-center space-x-6">
            <a
              title="LinkedIn"
              href="https://www.linkedin.com/in/aya-osama-775286269/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-500 transition duration-300 ease-in-out"
            >
              <FaLinkedinIn size={24} />
            </a>
            <a
              title="GitHub"
              href="https://github.com/ayaosamaramadan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-500 transition duration-300 ease-in-out"
            >
              <BsGithub size={24} />
            </a>
            <a
              title="Instagram"
              href="https://www.instagram.com/__aya_osama__/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-purple-500 transition duration-300 ease-in-out"
            >
              <FaInstagram size={24} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
