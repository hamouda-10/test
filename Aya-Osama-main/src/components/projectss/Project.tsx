import Slider from "react-slick";
import { projects, Projecttype } from "../../data/Projects";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Hoverproj from "./Hoverproj";

const Product = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 900,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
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
    <div className="md:ml-20 md:mt-[-230px] mt-0px flex flex-col text-white">
      <div className="movedleft text-center my-16">
      <h1 className=" tracking-wide leading-tight md:text-6xl text-3xl font-thin text-transparent bg-gradient-to-r from-black via-white to-black bg-clip-text">
      Projects I've Worked On
      </h1>

      <p className=" text-[#9005DE] playfair-display w-full text-2xl md:text-4xl font-thin text-center z-10 ">
      Here are some of the projects I have worked on
      </p>
      </div>
      <div className="relative max-w-[90%] sm:max-w-[80%] md:max-w-[70%] mx-auto shadow-xl shadow-gray-800 rounded-3xl overflow-hidden">
      <Slider
      className="z-10 border-2 border-white rounded-3xl p-5 h-[350px] flex flex-col text-white"
      {...settings}
      >
      {projects.map((project: Projecttype) => (
      <div
        className="mx-auto rounded-lg px-5 w-auto h-[300px] flex justify-center items-center relative overflow-hidden group"
        key={`project-${project.id}`}
      >
        <img
        src={project.image}
        alt={project.title || "Project Image"}
        className="imgAnim rounded-3xl w-full h-full cursor-pointer object-cover transform hover:scale-105 transition-transform duration-300"
        />
        <Hoverproj project={project} />
      </div>
      ))}
      </Slider>
      <div className="z-1000 absolute bottom-[-78px] left-1/2 transform -translate-x-1/2">
      <img
      src={
        "/assets/images/desig/shine-glowing-star-free-png.webp"
      }
      alt=""
      className="imgAnim z-1000 w-20 h-20 sm:w-30 sm:h-30 md:w-40 md:h-40"
      />
      </div>
      </div>
    </div>
  );
};

export default Product;
