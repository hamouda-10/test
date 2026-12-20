import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

import { SiLeetcode } from "react-icons/si";

const ContactIcons = () => {
  return (
    <>
      
      <ul className="flex md:ml-2 space-x-6 mt-6">
        <li className="text-white cursor-pointer hover:text-purple-400 transition-transform duration-200 transform hover:scale-110">
          <a title="GitHub" href="https://github.com/ayaosamaramadan">
            <FaGithub className="md:size-7 size-5 lg:size-6" />
          </a>
        </li>

        <li className="text-white cursor-pointer hover:text-purple-400 transition-transform duration-200 transform hover:scale-110">
          <a title="LeetCode" href="https://leetcode.com/u/ayaosamaramadan/">
            <SiLeetcode className="md:size-7 size-5 lg:size-6" />
          </a>
        </li>
        <li className="text-white cursor-pointer hover:text-purple-400 transition-transform duration-200 transform hover:scale-110">
          <a
            title="mail"
            href="https://mail.google.com/mail/u/1/?view=cm&fs=1&to=ayaramadan2011@gmail.com&tf=1"
          >
            <HiOutlineMail className="md:size-7 size-5 lg:size-6" />
          </a>
        </li>
        <li className="text-white cursor-pointer hover:text-purple-400 transition-transform duration-200 transform hover:scale-110">
          <a
            title="Linkedin"
            href="https://www.linkedin.com/in/aya-osama-775286269/"
          >
            <FaLinkedin className="md:size-7 size-5 lg:size-6" />
          </a>
        </li>
      </ul>
    </>
  );
};

export default ContactIcons;
