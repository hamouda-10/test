import QRCode from "react-qr-code";
import { FiMail } from "react-icons/fi";

const Qrcode = () => {
  return (
    <>
      <div className="flex flex-col items-start md:ml-10 ml-28 mt-[35px] md:mt[-15px]">
        <div className="flex">
          <div className="mb-5 flex items-center">
            <img
              className="imgAnim border-2 mt-3 mr-4 rounded-full w-[40px] h-[40px] md:w-[50px] md:h-[50px]"
              src={"/assets/images/desig/myphoto.png"}
              alt="my photo"
            />
            <div className="block">
              <p className="text-lg font-bold mt-2">Aya Osama</p>

              <p className="playfair-display">scan linkedIn QR code</p>
            </div>
          </div>
          <div className="flex items-center ml-4 mt-[-35px]">
            <FiMail className="text-[#9005DE] text-2xl ml-20" />
          </div>
        </div>
        <QRCode
          value="https://www.linkedin.com/in/aya-osama-775286269/"
          size={150}
          bgColor="#ffffff"
          fgColor="#9005DE"
          level="H"
          className="shadow-lg mt-4 border-2 border-gray-300 rounded-lg"
        />
      </div>
    </>
  );
};

export default Qrcode;
