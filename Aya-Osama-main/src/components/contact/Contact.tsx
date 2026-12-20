import Nums from "../Hooks/pageNumber/Nums";
import Rout from "../Hooks/routedImage/Rout";
import Star from "../Hooks/star/Star";

import Form from "./Form";
import Qrcode from "./Qrcode";

const Contact = () => {
  return (
    <>
      <Rout className="left-[925px] mt-[-600px] absolute opacity-10 animate-spin-slow z-[9999]" />

      <Star className=" md:bottom-[-2817px] bottom-[-417px] right-[-10px] z-1000 star animate-opa animate-pulse duration-50" />
      <Nums
        sectionNum={5}
        className="absolute left-0 z-50 flex flex-col items-start justify-center mt-[630px] md:mt-[430px] ml-5 text-sm font-serif font-bold text-gray-300 md:ml-20 md:text-2xl space-y-4"
      />

      <div className="flex flex-col mt-10 text-white md:ml-20 md:mt-[130px] z-[9999]">
        <div className="my-16 text-center movedleft">
          <h1 className="text-2xl font-thin leading-tight tracking-wide text-transparent md:text-6xl bg-gradient-to-r from-black via-white to-black bg-clip-text">
            Contact Me
          </h1>

          <p className="mt-5 text-sm font-light leading-tight tracking-wide text-center text-gray-300 md:mt-5 md:text-2xl md:w-96 mx-auto">
            <span className="block text-xs font-normal leading-snug md:text-xl">
              Feel free to reach out for collaborations, project inquiries, or
              just to say hi!
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 px-8 transition-transform duration-500 slide-in md:grid-cols-2 md:gap-10 md:px-60">
          <Form />
          <Qrcode />
        </div>
      </div>
    </>
  );
};

export default Contact;
