import { motion } from "framer-motion";
import { FaArrowRight, FaVoicemail } from "react-icons/fa";
import { FaArrowDown, FaLocationDot, FaMessage } from "react-icons/fa6";


export default function Hero() {
  return (
    <section className="w-full min-h-screen  max-sm:mt-8   flex items-center">

      <div className="w-full flex justify-center">

        <motion.div className="w-5/6 max-md:w-full p-3 flex flex-col gap-3 items-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <p className="text-primary mb-2 ">
            Hi There!
          </p>

          <h1 className="text-5xl text-center font-bold mb-4 w-4/6 max-xl:w-full max-md:text-4xl max-sm:text-2xl max-md:w-full">
            I am ANUJ SINGH,Frontend Developer
          </h1>

          <p className="text-gray-400 text-xl max-sm:text-lg text-center min-xl:w-4/6  mb-8">
           I build beautiful, responsive, and high-performance web applications. Turning complex ideas into elegant, user-friendly digital experiences.
          </p>
<div className="flex gap-5">
<button className=" bg-green-700 rounded-xl flex items-center gap-2 p-2"> 
  <a href="#Projects" className="bg-primary text-black rounded">
            View My Work
          </a>
          <FaArrowRight className="text-black font-medium"></FaArrowRight></button>
        <button className="border border-white-100 p-2 rounded-xl"><a href="#Contact">Get In Touch</a></button>
</div>
<br />
  <div className=" flex gap-5 max-sm:flex-col max-sm:items-center text-gray-400">
    <button className="flex items-center gap-2">
      <FaMessage></FaMessage>
      <p>singhanuj53883@gmail.com</p>
    </button>
    <button className="flex items-center gap-2">
      <FaLocationDot></FaLocationDot>
      <p>Indore,M.P</p>
    </button>
  </div>
  <br />
         <a href="#About"><FaArrowDown></FaArrowDown></a>
        </motion.div>


      </div>
    </section>
  );
}