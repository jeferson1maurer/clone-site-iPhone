import { useState } from "react";

export default function NavBar() {

    const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50">
      
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between md:justify-center gap-8">
        
        <div className="text-white">
          <svg
          className="fill-current"
            height="51"
            viewBox="0 0 17 48"
            width="20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="m15.5752 19.0792a4.2055 4.2055 0 0 0 -2.01 3.5376 4.0931 4.0931 0 0 0 2.4908 3.7542 9.7779 9.7779 0 0 1 -1.2755 2.6351c-.7941 1.1431-1.6244 2.2862-2.8878 2.2862s-1.5883-.734-3.0443-.734c-1.42 0-1.9252.7581-3.08.7581s-1.9611-1.0589-2.8876-2.3584a11.3987 11.3987 0 0 1 -1.9373-6.1487c0-3.61 2.3464-5.523 4.6566-5.523 1.2274 0 2.25.8062 3.02.8062.734 0 1.8771-.8543 3.2729-.8543a4.3778 4.3778 0 0 1 3.6822 1.841zm-6.8586-2.0456a1.3865 1.3865 0 0 1 -.2527-.024 1.6557 1.6557 0 0 1 -.0361-.337 4.0341 4.0341 0 0 1 1.0228-2.5148 4.1571 4.1571 0 0 1 2.7314-1.4078 1.7815 1.7815 0 0 1 .0361.373 4.1487 4.1487 0 0 1 -.9867 2.587 3.6039 3.6039 0 0 1 -2.5148 1.3236z"></path>
          </svg>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a className="hover:text-gray-300" href="#design">
            Design
          </a>
          <a className="hover:text-gray-300" href="#performance">
            Performance
          </a>
          <a className="hover:text-gray-300" href="#camera">
            Câmera
          </a>
          <a className="hover:text-gray-300" href="#cores">
            Cores
          </a>
          <button className="bg-blue-500 hover:bg-blue-700 px-6 py-2 rounded-full cursor-pointer">
            Comprar
          </button>
        </div>
        
         <button 
          className="md:hidden text-2xl flex justify-end"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {open && (
  <div className="md:hidden flex flex-col items-center gap-6 pb-6 bg-black/90 backdrop-blur-md">
    <a href="#design" onClick={() => setOpen(false)}>Design</a>
    <a href="#performance" onClick={() => setOpen(false)}>Performance</a>
    <a href="#camera" onClick={() => setOpen(false)}>Câmera</a>
    <a href="#cores" onClick={() => setOpen(false)}>Cores</a>
    
    <button 
      onClick={() => setOpen(false)}
      className="bg-blue-500 px-6 py-2 rounded-full"
    >
      Comprar
    </button>
  </div>
      )}
    </nav>
  );
}
