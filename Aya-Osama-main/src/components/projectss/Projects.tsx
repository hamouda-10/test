import Project from "./Project";
import Star from "../Hooks/star/Star";
import Nums from "../Hooks/pageNumber/Nums";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button"; 

const Projects = () => {
  return (
    <>
      <div className="w-full md:mt-[-100px] mt-[500px] flex flex-col text-white">
        <Star className=" md:bottom-[-517px] bottom-[-417px] left-[-100px] z-1000 star animate-opa animate-pulse duration-50" />
        <Nums
          sectionNum={2}
          className="z-50 font-serif ml-5 md:ml-20 absolute left-0 flex flex-col justify-center items-start mt-80 lg:mt-20 md:mt-32 md:text-2xl text-1xl font-bold space-y-4 text-gray-300"
        />

        <Project />

        <div className="flex justify-center mt-6">
          <Link to="/allprojects">
            <Button
              variant="contained"
              onClick={() => window.scrollTo(0, 0)}
              title="See All Projects"
              sx={{
                background: "linear-gradient(to right, #6B21A8, #4338CA)",
                color: "#fff",
                padding: "8px 16px",
                fontSize: "0.875rem",
                fontWeight: "500",
                borderRadius: "8px",
                textTransform: "none",
                "&:hover": {
                  background: "#5B21B6",
                  transform: "scale(1.05)",
                  transition: "transform 0.3s ease-in-out",
                },
              }}
            >
              See All
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Projects;
