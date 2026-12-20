import { Link } from "react-router-dom";
import ContactIcons from "./contacticon/Contacticons";
import { RxArrowTopRight } from "react-icons/rx";
import Bottomtop from "../Hooks/Bottomtop/Bottomtop"
const Experie = () => {
  return (
    <>
      <div className="movedleft absolute md:mt-[50px] mt-[850px] ml-10 md:ml-0 md:right-10 flex flex-col justify-start items-start">
        <h1 className="md:text-4xl text-2xl font-bold text-white tracking-wide  leading-tight opacity-80">
          Frontend Developer
        </h1>
        <p className="md:mt-5 mt-5 md:text-2xl text-lg font-bold tracking-wide md:w-96 leading-tight">
          <span className="block md:text-xl font-medium text-gray-300 leading-snug">
            Passionate about creating interactive and user-friendly web
            applications.
          </span>
          <span className="block md:text-xl text-xl font-medium text-gray-300 leading-snug md:mt-3 mt-3">
            Experienced in building scalable and responsive designs.
          </span>
        </p>

        <ContactIcons />

        <div className="flex md:mt-5 mt-5 md:space-x-10 space-x-10">
        <Link
            to="/details"
            onClick={() => window.scrollTo(0, 0)}
            className="md:mt-5 mt-5 md:pl-6 pl-6 md:px-4 px-3 md:py-3 py-3 bg-[#0B090C] border-2 bg-opacity-40 border-neutral-500 text-white font-bold rounded-lg transition-transform duration-200 flex items-center justify-between hover:bg-opacity-60 hover:border-gray-400 hover:scale-105 shadow-gray-800 shadow-lg hover:shadow-gray-700"
          >
            More Details
            <RxArrowTopRight className="md:ml-3 ml-3 md:mb-5 mb-2" />
          </Link>
          <a
            href="/assets/cv/Aya-osama-frontend-developer.pdf"
            download="Aya-Osama-CV.pdf"
            target="_blank"
            className="md:mt-5 mt-3 md:pl-6 pl-3 md:px-4 px-2 md:py-3 py-2 bg-[#9005DE] text-white font-bold rounded-lg transition-transform duration-200 flex items-center justify-between hover:bg-[#7A04B3] hover:scale-105 shadow-lg shadow-gray-900 hover:shadow-purple-800 hover:shadow-lg"
          >
            View CV
            <RxArrowTopRight className="md:ml-3 md:mb-5 ml-2 mb-3" />
          </a>
        </div>
      </div>



      <Bottomtop/>
    </>
  );
};

export default Experie;
