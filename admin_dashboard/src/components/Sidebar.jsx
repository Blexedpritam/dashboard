// it allows to switch diffrent pages...
import { Link,NavLink } from 'react-router-dom';

import { SiShopware } from 'react-icons/si';
import { MdOutlineCancel } from 'react-icons/md';
import { TooltipComponent } from '@syncfusion/ej2-react-popups';

import { links } from '../data/dummy.jsx';

import { useStateContext } from '../contexts/ContextProvider.jsx';

const Sidebar = () => {
    //Dummy Variable
    // const activeMenu = true

    const {activeMenu , setActiveMenu} = useStateContext();

    const activeLink = 'flex items-center gap-5 pl-4 pt-3 pb-2.5 rounded-lg text-gray-500 text-md m-2';

    const normalLink = 'flex items-center gap-5 pl-4 pt-3 pb-2.5 rounded-lg  text-md text-black-700 dark:text-gray-500 dark:hover:text-black hover:bg-light-gray m-2' 

    return (
        <div className='ml-3 h-screen md:overflow-hidden overflow-auto md:hover:overflow-auto pb-10'>
            {
                activeMenu && (<>
                    <div className='flex justify-between items-center'>
                        <Link to= "/" onClick={() => setActiveMenu(false)} className='items-center gap-3 ml-3 mt-4 flex text-xl font-extrabold tracking-tight dark:text-black text-slate-900'>
                            <SiShopware /> <span>Shoppy</span>
                        </Link>
                        <TooltipComponent content="Menu" position='BottomCenter'>
                            {/* in button tailwind class md:hidden shall be added !! in future if we needs  */}
                            <button type='button' 
                                onClick={() => setActiveMenu((prevActiveMenu) => !prevActiveMenu)}
                                className='text-xl rounded-full p-3 hover:bg-dark-gray mt-4 block '
                            >
                                <MdOutlineCancel />
                            </button>
                        </TooltipComponent>
                    </div>
                    <div className='mt-10'>
                        {links.map((item) =>(
                            <div key={item.title}>
                                <p className='text-gray-400 m-3 mt-4 uppercase'>
                                    {item.title} 
                                </p>   
                                {item.links.map((link) => (
                                    <NavLink
                                        to={`/${link.name}`}
                                        key={link.name}
                                        onClick={() => {}}
                                        className={({ isActive }) =>
                                            isActive ? activeLink : normalLink
                                       }
                                    >
                                        {link.icon}
                                        <span className='capitalize'>
                                            {link.name}
                                        </span>
                                    </NavLink>
                                ))}
                            </div>
                        ))}
                    </div>
                </>)
            }
        </div>
    );
};

export default Sidebar;