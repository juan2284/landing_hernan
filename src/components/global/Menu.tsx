import { Bars3Icon, XMarkIcon } from '@heroicons/react/20/solid';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Menu() {
  // const { showMenu, setShowMenu } = useGlobalContext();
  const [showMenu, setShowMenu] = useState(false);
  const location = useLocation();

  const handleMenu = () => {
    setShowMenu(showMenu ? false : true);
  };

  const handleClearStates = () => {
    setShowMenu(false);
  };

  return (
    <header className={`w-full max-h-24 fixed md:bg-black/90 top-0 flex flex-col justify-start items-center md:flex-row gap-2 p-2 md:gap-5 transition-all ease-in-out duration-1500 z-50`}>
      <div className='w-full md:w-1/3 flex flex-row justify-between items-center gap-2'>
        <Link to={'/'} className='hidden md:flex md:flex-row md:justify-center md:items-center md:gap-2'>
          <img src="/icon.png" alt="logo" className={`w-[40px]`} />
          <h1 className='font-oswald text-white text-2xl'>DH 2050</h1>
        </Link>

        {showMenu ? (
          <>
            <button className="md:hidden group z-30 bg-black/70 p-1 rounded-full cursor-pointer" onClick={handleMenu} title="Ocultar">
              <XMarkIcon className="text-gray-100 w-5 h-full transition-all ease-in-out duration-300 group-hover:text-gray-400" />
            </button>
          </>
        ) : (
          <>
            <button className="md:hidden group z-30 bg-black/70 p-1 rounded-full cursor-pointer" onClick={handleMenu} title="Menú">
              <Bars3Icon className="text-gray-100 w-5 h-full transition-all ease-in-out duration-300 group-hover:text-gray-400" />
            </button>
          </>
        )} 
      </div>

      <nav className={`${showMenu ? 'translate-y-0 opacity-100 visible p-2' : '-translate-y-full opacity-0 invisible'} w-full md:visible md:translate-y-0 md:opacity-100 flex-col flex md:flex-row justify-center items-center md:justify-end md:items-center md:gap-8 md:mr-8 bg-black/90 md:bg-black/0 rounded-lg md:rounded-none z-20 transition-all ease-in-out duration-700`}>
        <Link to={'/'} className={`w-full md:w-auto rounded-lg text-center ${location.pathname === '/' ? 'bg-green-500 md:bg-green-500/0 md:text-green-500 md:font-bold' : 'text-gray-100'} opacity-70 text-xs cursor-pointer hover:bg-green-500 md:hover:bg-green-500/0 p-3 md:p-0 hover:opacity-90 transition-all ease-in-out duration-300 uppercase mb-1 md:mb-0`} onClick={handleClearStates}>Inicio</Link>
        <Link to={'/nosotros'} className={`w-full md:w-auto rounded-lg text-center ${location.pathname.includes('nosotros') ? 'bg-green-500 md:bg-green-500/0 md:text-green-500 md:font-bold' : 'text-gray-100'} opacity-70 text-xs cursor-pointer hover:bg-green-500 md:hover:bg-green-500/0 p-3 md:p-0 hover:opacity-90 transition-all ease-in-out duration-300 uppercase mb-1 md:mb-0`} onClick={handleClearStates}>Nosotros</Link>
        <Link to={'/libros'} className={`w-full md:w-auto rounded-lg text-center ${location.pathname.includes('libros') ? 'bg-green-500 md:bg-green-500/0 md:text-green-500 md:font-bold' : 'text-gray-100'} opacity-70 text-xs cursor-pointer hover:bg-green-500 md:hover:bg-green-500/0 p-3 md:p-0 hover:opacity-90 transition-all ease-in-out duration-300 uppercase mb-1 md:mb-0`} onClick={handleClearStates}>Nuestros Productos y Servicios</Link>
        <Link to={'#'} className={`w-full md:w-auto rounded-lg text-center ${location.pathname.includes('papeleria') ? 'bg-green-500 md:bg-green-500/0 md:text-green-500 md:font-bold' : 'text-gray-100'} opacity-70 text-xs cursor-pointer hover:bg-green-500 md:hover:bg-green-500/0 p-3 md:p-0 hover:opacity-90 transition-all ease-in-out duration-300 uppercase mb-1 md:mb-0`} onClick={handleClearStates}>Contacto</Link>
      </nav>
    </header>
  );
};
