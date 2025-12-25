
import { FaCaretDown} from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";




function HeaderSection() {
    

    return (
        <>
            <header className="  max-w-full bg-white border border-gray-300 sticky top-0 left-0 z-30">

                <div className="max-w-[1400px] mx-auto hidden lg:flex bg-white">
                    <div className=" hover:bg-gray-50 border-r border-gray-300 p-5 pr-10 cursor-pointer">
                    <a href="#" className="text-[#FFCC33] font-bold text-4xl">blink</a>
                    <a href="#" className="text-[green] font-bold text-4xl">it</a>
                    </div>
                    <div className="p-4 cursor-pointer hover:bg-gray-50">
                        <div className="ml-4">
                        <h1 className="font-extrabold text-lg">Delivery in 8 minutes</h1>
                        <div className="flex justify-center items-center text-xs font-normal">B62, Pocket B, South City I, Secto...
                            <FaCaretDown />
                        </div>
                        </div>
                        
                    </div>
                    <div className="p-4 ">
                        <div className=" hover:shadow-[0_0px_8px_rgba(0,0,0,0.08)] bg-gray-50 w-2xl 2xl:w-[650px] lg:w-[410px] xl:w-[500px] h-11 border border-gray-50 px-4 py-2 gap-2 flex rounded-xl items-center">
                            <CiSearch className="text-2xl" />

                        <input className=" mx-auto w-full outline-none text-black " type="text" placeholder="Search" />
                        </div>
                    </div>
                    <div className="px-8 text-lg font-normal hover:bg-gray-50  flex items-center">Login</div>
                    <div className="p-4 flex items-center ">
                    <div className="fixed bottom-0 left-0 w-full xl:static xl:w-auto p-3 rounded-xl flex ml-5 justify-center  items-center gap-2 text-white text-[16px] bg-green-700 text-center">
                        <AiOutlineShoppingCart className="text-2xl font-normal" />

                        My  Cart</div>
                        </div>
                </div>
  
                {/* on mobile */}
                <div className="max-w-7xl mx-auto block lg:hidden sticky top-0 left-0 bg-white">
                    <div className="p-4 cursor-pointer hover:bg-gray-50 flex items-center justify-between bg-white">
                        <div className="">
                        <h1 className="font-extrabold text-lg">Delivery in 8 minutes</h1>
                        <div className="flex items-center text-base font-normal">B62, Pocket B, South City I, Secto...
                            <FaCaretDown />
                        </div>
                        </div>
                        <CgProfile  className="text-3xl"/>

                        
                    </div>
                    <div className="p-4">
                        <div className=" hover:shadow-[0_0px_8px_rgba(0,0,0,0.08)] bg-gray-50  h-11 border border-gray-50 px-4 py-2 gap-2 flex rounded-xl">
                            <CiSearch className="text-2xl" />

                        <input className=" outline-none text-black " type="text" placeholder="Search" />
                        </div>
                    </div>
                </div>
            </header>

            <header className=""></header>
            <section className=" hidden lg:block">
                <img className="w-7xl h-60 mx-auto" src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=2700/layout-engine/2022-05/Group-33704.jpg" alt="" />
            </section>

        </>
    )
}
export default HeaderSection;