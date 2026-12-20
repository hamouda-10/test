import Slider from "react-slick";
import { Certifs, Certifstype } from "../../data/Certifs";

import Hovercert from "./Hovercert";
import Nums from "../Hooks/pageNumber/Nums";
import Rout from "../Hooks/routedImage/Rout";

const Certifications = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000,
    responsive: [
      {
        breakpoint: 2036,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <>
      <Rout className="right-[925px] mt-[-450px] absolute opacity-10 animate-spin-slow" />

      <Nums
        sectionNum={4}
        className="z-50 font-serif ml-5 md:ml-20 absolute left-0 flex flex-col justify-center items-start mt-[300px] md:text-2xl text-1xl font-bold space-y-4 text-gray-300 "
      />

      <div className="md:ml-20 mt-0 flex flex-col text-white">
        <div className="movedleft text-center my-16">
          <h1 className=" tracking-wide leading-tight md:text-6xl text-3xl font-thin text-transparent bg-gradient-to-r from-black via-white to-black bg-clip-text">
            Certifications
          </h1>
          <p className="text-[#9005DE] playfair-display w-full text-2xl md:text-4xl font-thin text-center">
            Here are some of the certifications I have achieved
          </p>
        </div>
        <div className="relative max-w-[80%] mx-auto shadow-2xl shadow-gray-800 rounded-3xl overflow-hidden">
          <Slider
            className="z-10 border-2 border-white rounded-3xl p-5 h-[350px] flex flex-col text-white"
            {...settings}
          >
            {Certifs.map((Certification: Certifstype) => (
              <div
                className="mx-auto rounded-lg px-5 w-auto h-[300px] flex justify-center items-center relative overflow-hidden group"
                key={`Certification-${Certification.id}`}
              >
                <img
                  src={Certification.image}
                  alt={Certification.title || "Certification Image"}
                  className="imgAnim rounded-3xl w-full h-full cursor-pointer object-cover transform hover:scale-105 transition-transform duration-300"
                />
                <Hovercert Certification={Certification} />
              </div>
            ))}
          </Slider>
          <div className="absolute bottom-[-60px] left-1/2 transform -translate-x-1/2">
            <img
              src={"/assets/images/desig/shine-glowing-star-free-png.webp"}
              alt="Decorative Element"
              className="imgAnim w-32 h-32 rounded-full"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Certifications;
