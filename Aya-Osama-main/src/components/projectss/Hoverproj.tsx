import { FaEye } from "react-icons/fa";
import { VscGithub } from "react-icons/vsc";
import { Projecttype } from "../../data/Projects";
import { Link } from "react-router-dom";

const Hoverproj = ({ project }: { project: Projecttype }) => {
  return (
    <>
      <div className="absolute ml-5 inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white rounded-2xl overflow-hidden max-w-[91%] h-full">
        <h2 className="text-xl font-bold mb-2">{project.title}</h2>

        <div className="flex space-x-4 mt-4">
          <a
        title="Live Demo"
        target="_blank"
        rel="noopener noreferrer"
        href={project.link}
        className="text-2xl hover:text-gray-400 transition-colors duration-300"
          >
        <FaEye />
          </a>
          <a
        title="Github Repo"
        target="_blank"
        rel="noopener noreferrer"
        href={project.githubRepo}
        className="text-2xl hover:text-gray-400 transition-colors duration-300"
          >
        <VscGithub />
          </a>
        </div>

        <Link to={`/projects/${project.id}`}>
          <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="mt-4 px-4 py-2 text-sm font-medium text-white bg-purple-900 rounded shadow-lg hover:bg-purple-600 hover:scale-105 transition-transform transition-colors duration-300"
          >
        See More
          </button>
        </Link>
      </div>
    </>
  );
};

export default Hoverproj;
