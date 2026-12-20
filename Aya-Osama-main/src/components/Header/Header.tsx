import Experie from "./Experie";
import Star from "../Hooks/star/Star";
import Nums from "../Hooks/pageNumber/Nums";
import Rout from "../Hooks/routedImage/Rout";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <div className=" w-full flex flex-col text-white">
        <div className="absolute opacity-40 top-[-18px] left-[-190px] md:top-[-28px] md:left-[-260px] flex justify-start items-start w-[380px] h-[380px] md:w-[580px] md:h-[580px]">
          <img
            src={"/assets/images/desig/light.png"}
            className="imgAnim"
            alt="light"
          />
        </div>

        {/* shadow */}
        <div className="ray absolute top-0 left-1"></div>
        <div className="z-1000 absolute top-9 left-10 flex flex-col space-y-2">
          <Link to="/allprojects" className="z-50">
            <button className="opacity-100 cursor-pointer px-4 py-2 border-white border-[0.9px] text-white rounded-lg transition-transform duration-300 hover:scale-105">
              PROJECTS
            </button>
          </Link>
        </div>
        {/* star */}
        <Star className="z-1000 star absolute md:top-[-50px] md:right-[-40px] top-[-70px] right-[-80px] animate-opa animate-pulse duration-50" />
        <p className="text-[#9005DE] playfair-display mt-32 md:mt-36 w-full text-2xl md:text-4xl font-thin text-center absolute top-0 z-10 ">
          Front-end Web Developer
        </p>

        <p className="mt-[166px] md:mt-48 w-full text-3xl md:text-8xl font-thin text-center absolute top-0 z-10 bg-gradient-to-r from-black via-white to-black bg-clip-text text-transparent">
          AYA OSAMA
        </p>
        {/* routed img */}
        <div className="relative mt-[-100px] md:mt-[-150px] flex justify-center items-center">
          <Nums
            sectionNum={1}
            className="z-50 font-serif ml-5 md:ml-20 absolute left-0 flex flex-col justify-center items-start mt-32 md:text-2xl text-1xl font-bold space-y-4 text-gray-300 "
          />

          <Rout className="mt-48 md:mt-48 lg:mt-20 w-full h-auto opacity-10 animate-spin-slow mx-auto" />

          <img
            className="imgAnim mt-48 md:mt-48 lg:mt-20 opacity-100 z-[999] absolute rounded-full md:w-[220px] md:h-[220px]
            lg:w-[370px] lg:h-[370px] w-[100px] h-[100px] "
            src={"/assets/images/desig/myphoto.png"}
            alt="My photo"
          />

          <Experie />
        </div>
      </div>
    </>
  );
};

export default Header;
