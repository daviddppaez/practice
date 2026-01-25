import { useState,useEffect } from "react";
import data from '../data/data.json'

export const Header  = () => {

    const [dark, setDark] = useState(false)

    const handleClick = () => {
        setDark(!dark)
    }

    useEffect(()=> {
        if (dark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [dark])

    const calculateTotal = (i) => {
        let total = 0;
        i.forEach(info => total += Number(info.audience || 0));
        return total;
    }

    return (
       <header className='bg-gray-200 dark:bg-gray-900 font-display p-6 rounded-b-[40px] pb-14'>
        <h1 className='dark:text-gray-100 text-2xl font-bold'>Panel de control - Redes Sociales</h1>
        <p className='dark:text-gray-400 text-gray-600 font-bold'>Total de seguidores: <span>{calculateTotal(data.overview).toLocaleString()}</span></p>
        <hr className="my-3 dark:text-gray-400 text-gray-400" />
        <div className="flex justify-between">
            <p className="dark:text-gray-100">Modo oscuro</p>
            <label htmlFor="darkmode" className='bg-gray-400 w-12 h-6 rounded-full cursor-pointer relative'>
                <input onClick={handleClick} type="checkbox" name="darkmode" id="darkmode" className='sr-only peer' />
                <div className='peer-checked:bg-linear-to-r from-lime-green to-blue-toggle w-full h-full absolute rounded-full'></div>
                <div className='w-4 h-4 m-1 bg-gray-200 rounded-full peer-checked:translate-x-[24px] transition-all'></div>
            </label>
            
        </div>
        
      </header>
    )
}