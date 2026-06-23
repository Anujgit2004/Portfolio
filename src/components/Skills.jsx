import { FaPallet, FaTools } from "react-icons/fa";
import { skills } from "../data/data";
import { FaAngular, FaTag } from "react-icons/fa6";

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-primary mb-10">
         Technical Skills
        </h2>

        <div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-8">

          {Object.entries(skills).map(([key, value]) => (
            <div
              key={key}
              className="bg-slate-900 p-6 rounded-xl"
            >
              <h3 className="text-2xl text-green-700 font-bold mb-4 capitalize">
                {key}
              </h3>

              <div className="flex flex-wrap gap-3">
                {value.map((item) => (
                  <span
                    key={item}
                    className="bg-gray-400 text-black px-3 py-1 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}