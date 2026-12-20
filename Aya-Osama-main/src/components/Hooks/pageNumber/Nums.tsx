import { PiMinusThin } from "react-icons/pi";

const Nums = ({
  className,
  sectionNum,
}: {
  className: string;
  sectionNum: number;
}) => {
  return (
    <>
      <div className={`${className}`}>
        <button
          onClick={() => window.scrollTo({ top: 220, behavior: "smooth" })}
          className={`flex items-center ${
            sectionNum === 1 ? "text-white ml-10 " : "text-gray-500"
          } hover:ml-10 hover:cursor-pointer hover:text-white transition duration-300`}
        >
          <PiMinusThin className="mr-2" /> 01
        </button>
        <button
          onClick={() => window.scrollTo({ top: 980, behavior: "smooth" })}
          className={`flex items-center ${
            sectionNum === 2 ? "text-white ml-10 " : "text-gray-500"
          } hover:ml-10 hover:cursor-pointer hover:text-white transition duration-300`}
        >
          <PiMinusThin className="mr-2" /> 02
        </button>
        <button
          onClick={() => window.scrollTo({ top: 1740, behavior: "smooth" })}
          className={`flex items-center ${
            sectionNum === 3 ? "text-white ml-10 " : "text-gray-500"
          } hover:ml-10 hover:cursor-pointer hover:text-white transition duration-300`}
        >
          <PiMinusThin className="mr-2" /> 03
        </button>
        <button
          onClick={() => window.scrollTo({ top: 2600, behavior: "smooth" })}
          className={`flex items-center ${
            sectionNum === 4 ? "text-white ml-10 " : "text-gray-500"
          } hover:ml-10 hover:cursor-pointer hover:text-white transition duration-300`}
        >
          <PiMinusThin className="mr-2" /> 04
        </button>

        <button
          onClick={() => window.scrollTo({ top: 3350, behavior: "smooth" })}
          className={`flex items-center ${
            sectionNum === 5 ? "text-white ml-10 " : "text-gray-500"
          } hover:ml-10 hover:cursor-pointer hover:text-white transition duration-300`}
        >
          <PiMinusThin className="mr-2" /> 05
        </button>
      </div>
    </>
  );
};

export default Nums;
