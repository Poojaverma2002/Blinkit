
import { useState } from "react"
import { useContext } from "react";
import { StoreContext } from "./Api";
import Apifetch from "./Apidata";
import Blinkitproduct from "./Blinkitproduct";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { BiReplyAll } from "react-icons/bi";


function Productblinkit() {
    const { product } = useContext(StoreContext)
    const { cold } = useContext(StoreContext);
    const { chocolate } = useContext(StoreContext);
    const { masala } = useContext(StoreContext);
    // const {chocolate} = useContext(StoreContext)
    const settings = {
    dots: false,
    infinite: false,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: false,
    speed: 500,
    // autoplaySpeed: 2000,
    // cssEase: "linear",
    responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 3 } },
            {breakpoint:768, settings: {slidesToShow: 2}},
            { breakpoint: 600, settings: { slidesToShow: 2 } },
            { breakpoint: 500, settings: { slidesToShow: 1} }
        ]
  };

    return (
        <>
            {
                

                <div className="max-w-7xl  mx-auto p-4">
                    {/* chocolate */}
                    <div className="p-5">
                            <h1 className="text-2xl p-5 font-semibold">Wafer Chocolates</h1>
                            <Slider {...settings}>
                                
                                {
                                    
                                    chocolate.map(
                                        (data, index) => {
                                            return (
                                                <div key={index} className="px-2 sm:px-4">
                                                <Blinkitproduct img={data.images[0]} item={data} />
                                                </div>
                                                
                                            )
                                        }
                                    )
                                }
                                
                        
                            </Slider>
                        </div>
                        {/* cold drink */}
                        <div className="p-5">
                            <h1 className=" p-5 text-2xl font-semibold">Cold Drink</h1>
                            <Slider {...settings}>
                                
                                {
                                    
                                    cold.map(
                                        (data, index) => {
                                            return (
                                                <div key={index} className="px-2 sm:px-4">
                                                <Blinkitproduct img={data.images[0]} item={data} />
                                                </div>
                                            )
                                        }
                                    )
                                }
                                
                        
                            </Slider>
                        </div>

                        {/* masala section */}
                        <div className="p-5">
                            <h1 className="p-5 text-2xl font-semibold">Catch Sambhar Masala</h1>
                            <Slider {...settings}>
                            
                                {
                                    
                                    masala.map(
                                        (data, index) => {
                                            return (
                                                <div key={index} className="px-2 sm:px-4">
                                                <Blinkitproduct img={data.images[0]} item={data} />
                                                </div>
                                            )
                                        }
                                    )
                                
                                
                                }
                            
                            </Slider>
                        
                    </div>

                    {/* cold drink section */}

                </div>
            }


        </>
    )
}
export default Productblinkit;