import { projects } from "../data/data";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  return (
    <section id="projects" className="py-24">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-primary mb-10">
          Projects
        </h2>

        <div className="grid lg:grid-cols-3 gap-8 sm:grid-cols-2 ">

          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-900 rounded-xl overflow-hidden"
            >
              <img
                src={project.image}
                alt=""
                className="h-52 w-full"
              />

              <div className="p-5">

                <h3 className="text-2xl max-lg:text-xl mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 max-lg:text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 my-4">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="bg-green-700 text-white max-sm:text-sm px-2 py-1 rounded-xl"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-5">
                  <a href={project.github}>
                    <FaGithub />
                  </a>

                  <a href={project.demo}>
                    <FaExternalLinkAlt />
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}