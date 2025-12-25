import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";




function Footer(){
    return(
        <>
        <div className="max-w-full bg-white p-10">
            <div className="max-w-7xl mx-auto p-0 lg:p-5   flex justify-between gap-8 flex-wrap lg:flex-nowrap">
                <div className="p-3 md:p-4 lg:p-5 capitalize ">
                    <h1 className="text-2xl capitalize font-semibold text-black mb-3">useful links</h1>
                    <div className="w-52 md:w-0 lg:w-0   text-justify grid gap-24  grid-cols-3  text-gray-500 text-[16px]  font-normal">
                    <ul className=" flex flex-col gap-0.5 md:gap-2 cursor-pointer">
                        <li>blog</li>
                        <li>privacy</li>
                        <li>terms</li>
                        <li>FAQs</li>
                        <li>security</li>
                        <li>contact</li>
                    </ul>
                    <ul className=" flex flex-col gap-2 cursor-pointer">
                        <li>Partner</li>
                        <li>Franchise</li>
                        <li>Seller</li>
                        <li>Warehouse</li>
                        <li>Deliver</li>
                        <li>Resources</li>
                    </ul>
                    <ul className="flex flex-col gap-2 cursor-pointer">
                        <li>blog</li>
                        <li>privacy</li>
                        <li>terms</li>
                        <li>faq</li>
                        <li>security</li>
                        <li>contact</li>
                    </ul>
                    </div>
                    
                </div>
                <div className="p-5 capitalize hidden lg:block xl:block">
                    <h1 className="text-2xl capitalize font-semibold text-black mb-3">categories</h1>
                    <div className=" text-justify grid gap-6 lg-gap-10 grid-cols-1 md:grid-cols-2  lg:grid-cols-2 xl:grid-cols-3 text-gray-500 text-[16px] font-normal mx-auto">
                        <ul>
                            <li>Vegetables & Fruits</li>
                            <li>Cold Drinks & Juices</li>
                            <li>bakery & biscuits</li>
                            <li>dry fruits, masala & oil</li>
                            <li>pan corner</li>
                            <li>pharma & wellness</li>
                            <li>personal care</li>
                            <li>kitchen & dining</li>
                            <li>stationery needs</li>
                            <li>print store</li>
                            
                        </ul>
                        <ul>
                            <li>dairy & breakfast </li>
                            <li>ubstabt $ frozen food</li>
                            <li> sweet tooth</li>
                            <li>sauces & spreads</li>
                            <li>organic & premium</li>
                            <li>cleaning essentials</li>
                            <li>pet care</li>
                            <li>fashion & accessories</li>
                            <li>books</li>
                            <li>e-gift cards</li>
                            
                        </ul>
                        <ul className="hidden lg:block">
                            <li>munchies </li>
                            <li>tea, coffee & milk drinks</li>
                            <li>atta, rice & dal</li>
                            <li>chicken, meat & fish</li>
                            <li>baby care</li>
                            <li>home furnishing & decor</li>
                            <li>beauty & cosmetics</li>
                            <li>toys & games</li>
                            <li>rakhi gifts</li>
                            
                        </ul>
                    </div>
                </div>
            </div>

            {/* social section */}
            <div className="max-w-7xl   mx-auto p-5 bg-[rgb(252_252_252)] flex justify-between items-center">
                <div className="  w-7xl flex justify-between items-center  text-center">
                    <div className="text-gray-400 text-[14px] lg:text-[16px] hidden md:block font-light mx-auto mx-20">© Blink Commerce Private Limited, 2016-2025</div>
                    <div className=" gap-5  hidden xl:flex">
                        <div className="text-gray-500 font-semibold  ">Download App</div>
                        <img className="w-[92px]] h-[30px] " src="https://blinkit.com/d61019073b700ca49d22.png" alt="" />
                        <img className="w-[92] h-[30px] " src="https://blinkit.com/8ed033800ea38f24c4f0.png" alt="" />
                    </div>
                    <div className=" text-2xl lg:text-5xl gap-5 flex mx-auto">
                        <FaFacebookSquare />
                        <FaSquareXTwitter/>
                        <FaLinkedin />
                        <FaInstagramSquare />



                    </div>

                </div>


            </div>

        </div>
        </>
    )
}
export default Footer;