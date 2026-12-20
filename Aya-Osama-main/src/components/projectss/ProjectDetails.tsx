import { useParams } from "react-router-dom";
import { Projecttype } from "../../data/Projects";
import { projects } from "../../data/Projects";
import { tecnoData } from "../../data/tecno";
import Rout from "../Hooks/routedImage/Rout";
import { FaEye } from "react-icons/fa";
import { VscGithub } from "react-icons/vsc";
import { IoMdArrowRoundBack } from "react-icons/io";

import Star from "../Hooks/star/Star";
const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>();

  const project = projects.find(
    (proj: Projecttype) => proj.id === parseInt(id || "", 10)
  );

  if (!project) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h1 className="text-3xl font-bold text-red-500">Project Not Found</h1>
      </div>
    );
  }

  return (
    <>
    <Star className=" md:bottom-[-60px] bottom-[-417px] left-[-100px] z-1000 star animate-opa animate-pulse duration-50" />
      <Rout className="left-[925px] mt-[-770px] absolute opacity-10 animate-spin-slow" />
    

      <div className="overflow-y-hidden p-8 text-gray-100">
        <div className="flex flex-row items-start justify-start mb-8 space-x-4">
          {/* <Link
        title="Back to Home"
        to="/"
         className="text-gray-300 hover:text-purple-600 transition-colors mt-1 text-3xl"
          >
        <IoMdArrowRoundBack />
          </Link> */}
              <button
              type="button"
              title="Back to Previous Page"
              onClick={() => window.history.back()}
              className="text-gray-300 hover:text-purple-600 transition-colors mt-1 text-3xl"
              >
              <IoMdArrowRoundBack />
              </button>
          <h1 className="bg-gradient-to-r from-gray-500 via-white to-gray-500 bg-clip-text text-transparent font-thin text-4xl text-left">
        {project.title}
          </h1>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-10">
        <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full md:w-1/2 transform transition-transform duration-300 hover:scale-100 group"
        >
        <div className="relative">
          <img
          src={project.image}
          alt={project.title}
          className="imgAnim shadow-lg shadow-slate-500 w-[600px] h-[350p</div>x] object-cover rounded-lg "
          />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-300 flex w-[600px] h-[350px] items-center justify-center rounded-lg overflow-hidden">
        <p className="playfair-display text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform -translate-x-full group-hover:translate-x-0">
          View Project
        </p>
        </div>
        </div>
        </a>
          <div className="flex-1">
        <p className="text-lg md:text-xl leading-relaxed text-gray-300">
          {project.description}
        </p>

        <div className="flex flex-row items-center justify-center mt-12 space-x-12">
          <div className="flex flex-col items-center space-y-2 group">
        <a
          title="Live Demo"
          target="_blank"
          rel="noopener noreferrer"
          className="text-3xl cursor-pointer hover:text-purple-400 transition-colors transform group-hover:scale-110 group-hover:rotate-6"
          href={project.link}
        >
          <FaEye />
        </a>
        <p className="text-gray-300 text-sm group-hover:text-purple-400 transition-colors">
          Live Demo
        </p>
          </div>
          <div className="flex flex-col items-center space-y-2 group">
        <a
          title="Github Repo"
          target="_blank"
          rel="noopener noreferrer"
          className="text-3xl cursor-pointer hover:text-purple-400 transition-colors transform group-hover:scale-110 group-hover:rotate-6"
          href={project.githubRepo}
        >
          <VscGithub />
        </a>
        <p className="text-gray-300 text-sm group-hover:text-purple-400 transition-colors">
          Github Repo
        </p>
          </div>
        </div>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="py-1 text-[#9005DE] playfair-display w-full text-xl md:text-3xl font-thin text-center z-10 mb-4">
        Tools Used
          </h3>

          <div className="flex flex-wrap gap-4 justify-center">
        {project.tools && project.tools.length > 0 ? (
          project.tools.map((tool, index) => {
        const tech = tecnoData.find(
          (t) => t.name.toLowerCase() === tool.toLowerCase()
        );
        return (
          <div
        key={index}
        className="flex items-center gap-2 bg-gray-800 p-3 rounded-lg shadow-md hover:bg-gray-900 transition-transform transform group"
          >
        {tech && tech.logo ? (
          <img
        src={tech.logo}
        alt={tool}
        className="w-8 h-8 object-contain group-hover:animate-bounce"
          />
        ) : (
          <div className="w-8 h-8 flex items-center justify-center bg-gray-700 rounded-full text-white font-bold text-sm group-hover:bg-purple-700">
        {tool.charAt(0).toUpperCase()}
          </div>
        )}
        <span className="font-medium text-sm text-gray-200 group-hover:text-white">
          {tool}
        </span>
          </div>
        );
          })
        ) : (
          <p className="text-gray-400 italic text-center">
        No tools specified for this project.
          </p>
        )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectDetails;
