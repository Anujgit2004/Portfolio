import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";
import resume from 'C:/Users/Victus/Portfolio/Portfolio/src/assets/Resume.pdf'
export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
   "Main",
    "About",
    "Skills",
    "Projects",
    "Contact",
  ];

  return (
    <>
   
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <h1 className="text-4xl font-bold">
          ANUJ
        </h1>

        <ul className="max-md:hidden flex gap-8">
          {links.map((v,i) => (
            <li key={i}>
              <a
                href={`#${v}`}
                className="hover:text-primary transition"
              >
                {v}
              </a>
            </li>
          ))}
        </ul>
<button className="max-md:hidden bg-green-700 p-2 rounded-xl flex items-center gap-3">
  <a
          href={resume}
          download={'Myresume.pdf'}
          className="bg-primary text-white rounded"
        >
          Resume
        </a>
        <FaDownload></FaDownload>
</button>
      

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </nav>
    {
     open?<Sideaway></Sideaway>:''
    }
   
   </>
  );
}


 function Sideaway(){
const links = [
  "Main",
    "About",
    "Skills",
    "Projects",
    "Contact",
  ];

    return(
        <>
        <div className="top-20 right-0 w-2/6 z-99 fixed bg-white/60 rounded-xl backdrop-blur-sm pb-2">
<ul className="w-full flex flex-col items-center gap-5">
          {links.map((v,i) => (
            <li key={i}>
              <a
                href={`#${v}`}
                className="hover:text-red-500 font-medium transition text-black"
              >
                {v}
              </a>
            </li>
          ))}
          <button className="bg-green-700 p-2 rounded-xl flex items-center gap-3">
  <a
          href={resume}
          download={'Myresume.pdf'}
          className=" bg-primary text-white rounded"
        >
          Resume
        </a>
        <FaDownload></FaDownload>
</button>
        </ul>
        </div>
 
        </>
    )
}