import { projects, Projecttype } from "../../data/Projects";
import { GiSelfLove } from "react-icons/gi";
import Rout from "../Hooks/routedImage/Rout";
import Hoverproj from "./Hoverproj";
import { IoMdArrowRoundBack } from "react-icons/io";

const Allprojects = () => {
  return (
    <>
      <Rout className="fixed top-[160px] right-[0px] mt-[-450px] opacity-10 animate-spin-slow" />
        <button
                    type="button"
                    title="Back to Previous Page"
                    onClick={() => window.history.back()}
                    className="text-gray-300 hover:text-purple-600 transition-colors fixed ml-10 text-3xl"
                    >
                    <IoMdArrowRoundBack />
                    </button>
      <div className="animate-none mt-8 mb-8 ml-8 flex flex-col space-y-12 items-start text-gray-800 dark:text-gray-200">
        {projects.map((project: Projecttype) => (
          <div
            key={project.id}
            className="flex flex-col md:flex-row items-start md:space-x-10 space-y-6 md:space-y-0"
          >
           
                <div
                className="mx-auto rounded-lg px-5 w-full max-w-[400px] mt-10 h-[250px] flex justify-center items-center relative overflow-hidden group"
                key={`project-${project.id}`}
                >
                <img
                  src={project.image}
                  alt={project.title || "Project Image"}
                  className="rounded-3xl w-full h-full cursor-pointer object-cover"
                />
                <Hoverproj project={project} />
                </div>

            <div className="flex flex-col w-full md:w-[50%] space-y-6">
              <h3 className="text-3xl font-bold text-[#9005DE]">{project.title}</h3>

              <div className="flex items-start -space-x-6 -space-y-6">
              <div className="flex flex-col bg-gray-100 dark:bg-gray-800 w-full md:w-[65%] h-auto p-6 rounded-lg shadow-lg">
                <p className="text-gray-700 dark:text-gray-300 mt-2 leading-relaxed">
                {project.description}
                </p>
              </div>
              <div className="z-10 w-12 h-12 rounded-full bg-gradient-to-r from-[#9005DE] to-[#6A0DAD] flex items-center justify-center shadow-md">
                <GiSelfLove className="text-white text-xl" />
              </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Allprojects;
