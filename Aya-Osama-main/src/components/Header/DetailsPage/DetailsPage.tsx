import { Link } from "react-router-dom";
import Rout from "../../Hooks/routedImage/Rout";
import { TfiEmail } from "react-icons/tfi";
import { FaPhoneSquareAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { RxArrowTopRight } from "react-icons/rx";
import { IoMdArrowRoundBack } from "react-icons/io";

const DetailsPage = () => {
  return (
    <>
      <Rout className="left-[925px] mt-[-350px] absolute opacity-10 animate-spin-slow" />
      <Rout className="right-[925px] mt-[-350px] absolute opacity-10 animate-spin-slow" />

        <button
                          type="button"
                          title="Back to Previous Page"
                          onClick={() => window.history.back()}
                          className="text-gray-300 hover:text-purple-600 transition-colors mt-10 fixed ml-10 text-3xl"
                          >
                          <IoMdArrowRoundBack />
                          </button>

      <div className="min-h-screen p-10 flex flex-col items-center">
        <div className="w-full max-w-4xl p-8">
          <p className="text-[#9005DE] playfair-display mb-10 w-full text-2xl md:text-4xl font-thin text-center transition-transform duration-300 hover:scale-110 hover:text-white">
            Front-end Web Developer
          </p>

          <div className="flex md:flex-row items-center mb-20 relative">
            <div className=" p-2 rounded-full shadow-lg mr-10 mb-6 md:mb-0 flex justify-center items-center">
              <img
                className="imgAnim z-10 rounded-full opacity-80 hover:opacity-100 transition-opacity duration-300"
                src="/assets/images/desig/myphoto.png"
                alt="Aya Osama"
              />
              <img
                className="imgAnim rounded-full h-[300px] absolute inset-50 opacity-40"
                src="/assets/images/desig/border.png"
                alt="Decorative border"
              />
            </div>
            <div className="md:ml-10 mt-10">
              <p className="text-lg leading-relaxed font-medium text-white mb-4">
                Hi, I'm Aya Osama, a passionate web developer. I focus on
                creating interactive and user-friendly web applications. My
                journey into web development began in 2023, and I am dedicated
                to learning and improving my skills.
              </p>
              <p className="text-lg leading-relaxed font-medium text-white">
                I specialize in building scalable, responsive, and visually
                appealing designs using modern technologies like React, Next.js,
                and more. I enjoy solving complex problems and turning ideas
                into reality through code.
              </p>
            </div>
          </div>
          <p className="text-lg leading-relaxed font-medium text-white mb-8">
            Over the years, I have worked on various projects as a freelance
            developer, collaborating with clients to deliver high-quality
            solutions tailored to their needs. I am constantly learning and
            exploring new tools and techniques to stay ahead in this
            ever-evolving field.
          </p>

          <div className="w-full max-w-4xl p-8 mt-10 bg-[#1e1e2f2a] rounded-lg shadow-lg border border-[#9005DE] transition-transform duration-300 hover:scale-105 hover:shadow-[#9005DE]">
            <h2 className="bg-gradient-to-r from-black via-white to-black bg-clip-text text-transparent text-3xl font-semibold mb-6 text-center">
              Get in Touch
            </h2>
            <p className="playfair-display text-lg text-gray-300 mb-6 text-center">
              Feel free to reach out to me for any inquiries or collaborations
            </p>
            <div className="space-y-4">
              <p className="text-lg text-gray-300 flex items-center transition-colors duration-300 hover:text-white">
                <FaLocationDot className="text-[#9005DE] mr-2" />
                <span>Nasr City, Cairo, Egypt</span>
              </p>
              <p className="text-lg text-gray-300 flex items-center transition-colors duration-300 hover:text-white">
                <TfiEmail className="text-[#9005DE] mr-2" />
                <a
                  href="mailto:ayaramadan2011@gmail.com"
                  className="text-[#9005DE] hover:underline hover:text-white"
                >
                  ayaramadan2011@gmail.com
                </a>
              </p>
              <p className="text-lg text-gray-300 flex items-center transition-colors duration-300 hover:text-white">
                <FaPhoneSquareAlt className="text-[#9005DE] mr-2" />
                <a
                  href="tel:+201128460554"
                  className="text-[#9005DE] hover:underline hover:text-white"
                >
                  +20 112 846 0554
                </a>
              </p>
            </div>
          </div>
          <div className="text-center mt-10">
            <a
              href="https://github.com/ayaosamaramadan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mb-6 transition-transform duration-300 hover:scale-110 hover:shadow-lg hover:shadow-[#9005DE]"
            >
              <img
                src="https://streak-stats.demolab.com?user=ayaosamaramadan&background=25012435&border=9005DE&stroke=9005DE&ring=5F4872&fire=9B7302&currStreakNum=DEDEDE&sideNums=DEDEDE&currStreakLabel=9005DE&sideLabels=9005DE&dates=DEDEDE&excludeDaysLabel=9005DE"
                alt="GitHub Streak"
                className="imgAnim rounded-lg shadow-md transition-opacity duration-300 hover:opacity-90"
              />
            </a>
          </div>
        </div>

        <Link
          to="/"
          onClick={() => window.scrollTo(0, 0)}
          className="md:mt-5 mt-5 md:pl-6 pl-6 md:px-4 px-3 md:py-3 py-3 bg-[#0B090C] border-2 bg-opacity-40 border-neutral-500 text-white font-bold rounded-lg transition-transform duration-200 flex items-center justify-between hover:bg-opacity-60 hover:border-gray-400 hover:scale-105 shadow-gray-800 shadow-lg hover:shadow-gray-700"
        >
          Back to Home
          <RxArrowTopRight className="md:ml-3 ml-3 md:mb-5 mb-2" />
        </Link>
      </div>
    </>
  );
};

export default DetailsPage;
