import { Link } from "react-router-dom";
import { Certifstype } from "../../data/Certifs";
import { LiaCertificateSolid } from "react-icons/lia";
const Hovercert = ({ Certification }: { Certification: Certifstype }) => {
  return (
    <div className="cursor-pointer absolute inset-0 bg-gray-900 bg-opacity-80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white p-4 rounded-2xl shadow-lg max-w-[92%] mx-auto">
      <LiaCertificateSolid className="text-4xl mb-4 text-yellow-400" />
      <h2 className="text-2xl font-extrabold mb-2 text-center">
        {Certification.title}
      </h2>
      <p className="text-base font-medium mb-1 text-center">
        {Certification.company}
      </p>
      <p className="text-sm font-light mb-4 text-center">
        {Certification.date}
      </p>
      <Link to={Certification.link}>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-sm font-semibold bg-purple-600 hover:bg-yellow-400 hover:scale-105 transition-transform duration-300 px-5 py-2 rounded-full shadow-md"
        >
          Verify
        </button>
      </Link>
    </div>
  );
};

export default Hovercert;
