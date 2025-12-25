
function Blinkitproduct({item,img}){
    
    return(
        
            
            
            
                <div className="w-full min-w-0 border border-gray-300 p-4  rounded-2xl flex gap-2.5 flex-col shadow-[2px_2px_8px_rgba(0,0,0,0.04)]">
                    <img className="w-full h-25 object-contain shrink-0" src={img} alt="" />
                    <p className="bg-gray-200 px-0.5 text-[13px] w-20">8 Mins</p>
                    <h2 className="text-[13px] md:text-[15px] font-semibold text-black ">{item.name}</h2>
                    <div className="flex justify-between items-center mt-auto ">
                        <p className="text-[15px]">Rs.{item.price}</p>
                        <button className="  border border-green-500 bg-gray-300 px-3.5 rounded-lg text-[14px] p-1 text-green-700">ADD</button>
                    </div>
                </div>
            

    
    )
}
export default Blinkitproduct