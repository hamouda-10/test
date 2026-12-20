import { useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

const Bottomtop = () => {
    useEffect(() => {
        const handleScroll = () => {
            const button = document.querySelector(".scroll-to-top") as HTMLButtonElement;
            if (window.scrollY > 300) {
                button.classList.remove("hidden");
            } else {
                button.classList.add("hidden");
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }
    , []);

    return ( <>
    <button
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        title="Scroll to Top"
        className="scroll-to-top fixed bottom-5 right-5 p-3 bg-gradient-to-r from-purple-500 to-indigo-700 text-white rounded-full shadow-md hover:scale-110 cursor-pointer hover:bg-gradient-to-r z-10 hover:from-indigo-700 hover:to-purple-500 transition-transform duration-300 focus:outline-none"
    >
        <FaArrowUp size={20} />
    </button>
    
    
    </> );
}
 
export default Bottomtop;