
import { FiAlignLeft , FiMaximize , FiMinimize } from "react-icons/fi";
import { useWindowSize } from '../../context/WidthContext';
import { AiOutlineZoomIn } from "react-icons/ai";
import { useSelector } from "react-redux";
function Header() {
    const {user} = useSelector((state)=> state.profile)
      const {width ,  toggleSidebar, setCollapsed } = useWindowSize();
    const handleCloseSidebar = ()=> setCollapsed((prev)=> !prev)
    let isMobile = width < 1024;
  return (
    <div className='w-full py-3 md:px-3 bg-white flex items-center justify-between'>
        <div className="left flex items-center md:gap-4 gap-3">
            <h1 id="brand" className='text-black font-bold md:text-2xl text-xl'>Sentra <span  style={{borderRadius:"5px"}} className='inline-block md:text-xl text-[16px] p-2 md:w-[100px]  w-[80px] text-center bg-blue-200 text-blue-700'>Outdoor</span></h1>
            <span onClick={()=>isMobile ? toggleSidebar() : handleCloseSidebar() } id="icon-manage-sidebar" className='text-black text-[22px] cursor-pointer'><FiAlignLeft/></span>
            <span id="icon-increase-decrease-width" className='text-black text-[22px] cursor-pointer hidden md:block'><FiMaximize/></span>
        </div>
        <div id="middle" className="hidden md:block">
            <div id="search-input" className="w-[350px] h-[35px] relative border-blue-400 border-2 rounded overflow-hidden">
                <input className="w-full h-full outline-none placeholder:text-black text-black px-2 " type="text" placeholder="Search Typing..."/>
                <span className="absolute top-0 bottom-0 right-0 bg-blue-200 text-blue-700 w-[60px] cursor-pointer flex items-center justify-center font-bold text-[20px]"><AiOutlineZoomIn/></span>
            </div>
        </div>
        <div className="right">
            <span className="bg-blue-200 text-blue-700 p-2 md:w-[200px] rounded w-[150px] text-xs">Welcome, {user.name}</span>
        </div>
    </div>
  )
}

export default Header