import { motion } from "framer-motion";
import img from '../assets/Anujimgnew.png'
export default function About() {
  return (
    <section
      id="about"
      className="py-24 mx-auto px-5"
    >

<div className="w-full flex justify-around max-lg:flex-wrap gap-3 ">
  <motion.div className="w-3/6 max-xl:w-2/6 max-lg:w-4/6 max-sm:w-5/6 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <img
            src={img}
            alt=""
            className="rounded-xl h-100 max-sm:h-80 w-3/6 max-xl:w-5/6 max-lg:w-4/6 max-sm:w-5/6" 
          />
        </motion.div>
<div className="w-3/6 max-xl:w-4/6 max-lg:w-5/6 max-md:w-full flex flex-col">
<h2 className="text-xl font-bold text-green-700 mb-6">
        Who Am I?
      </h2>

      <p className="text-white text-5xl max-lg:text-center max-lg:text-4xl max-sm:text-2xl  max-xl:w-full font-bold w-5/6">
       I am ANUJ SINGH, a passionate Frontend Developer
      </p>
      <br />
      <p className="text-gray-400 max-sm:text-sm  max-xl:w-full w-5/6">
        With over 1 years of self-experience in frontend development, I specialize in creating modern, performant, and accessible web applications. My journey began with a fascination for how design and code come together to create meaningful user experiences.
</p>
<br />
<p className="text-gray-400 max-sm:text-sm max-xl:w-full w-5/6 ">
Currently, I am focused on building scalable React applications with Node Js, exploring the latest web technologies. I believe in writing clean, maintainable code and staying up-to-date with industry best practices.
      </p>
</div>
      
</div>

      
    </section>
  );
}