import { tecnoData } from "../../data/tecno";
import Nums from "../Hooks/pageNumber/Nums";
import Rout from "../Hooks/routedImage/Rout";

const Tecno = () => {
  return (
    <>
        <Rout className="left-[925px] mt-[-350px] absolute opacity-10 animate-spin-slow" />

      <Nums
      sectionNum={3}
      className="z-50 font-serif ml-5 md:ml-20 absolute left-0 flex flex-col justify-center items-start mt-[450px] text-sm sm:text-base md:text-2xl font-bold space-y-4 text-gray-300"
      />

      <div className="md:ml-20 md:mt-[130px] mt-0px flex flex-col text-white px-4 sm:px-8">
      <div className="movedleft text-center my-16">
        <h1 className="tracking-wide leading-tight text-2xl sm:text-4xl md:text-6xl font-thin text-transparent bg-gradient-to-r from-black via-white to-black bg-clip-text">
        Technologies I Work With
        </h1>

        <p className="mt-2 sm:mt-5 text-[#9005DE] playfair-display w-full text-lg sm:text-2xl md:text-4xl font-thin text-center z-10">
        Here are Full-Stack technologies I have worked with
        </p>
      </div>

      <div className="transition-transform duration-300 slide-in grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-6 md:gap-10 px-4 sm:px-8 md:px-20 lg:px-40">
        {tecnoData.slice(0, 15).map((tecno) => (
        <div key={tecno.id} className="flex flex-col items-center">
          <img
          src={tecno.logo}
          alt={`${tecno.name} logo`}
          className="imgAnim w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] md:w-[60px] md:h-[60px] hover:scale-110 transition-transform duration-300"
          title={tecno.name}
          />
          <p className="mt-2 text-xs sm:text-sm md:text-base text-gray-300">{tecno.name}</p>
        </div>
        ))}
      </div>

      <div className="leading-loose text-gray-300 mt-16 sm:mt-32 mb-10 flex flex-col md:flex-row border-y items-center justify-center font-serif py-5 border-gray-300 w-[90%] md:w-[70%] lg:w-[58%] mx-auto space-y-5 md:space-y-0">
        <div className="px-5 text-center md:text-left">
        <p className="text-base sm:text-lg md:text-[1.3rem] font-semibold tracking-widest">
          3 Years' experience
        </p>
        <p className="cursor-pointer hover:underline text-sm sm:text-base">
          2023 - 2025
        </p>
        </div>
        <div className="border-t md:border-t-0 md:border-l px-5 text-center md:text-left border-gray-300">
        <p className="font-semibold tracking-widest text-base sm:text-lg md:text-[1.3rem]">
          +15 Projects
        </p>
        <p className="cursor-pointer hover:underline text-sm sm:text-base">
          see more
        </p>
        </div>
        <div className="border-t md:border-t-0 md:border-l px-5 text-center md:text-left border-gray-300">
        <p className="font-semibold text-base sm:text-lg md:text-[1.3rem] tracking-widest">
          +5 Technologies
        </p>
        <p className="text-purple-500 cursor-pointer hover:underline text-sm sm:text-base">
          see more
        </p>
        </div>
      </div>
      </div>
    </>
  );
};

export default Tecno;
