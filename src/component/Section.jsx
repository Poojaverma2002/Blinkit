function Section(){
    const secImages = [
        {
            img:"https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-07/pharmacy-WEB.jpg"
        },
        {
            img:"https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-07/Pet-Care_WEB.jpg"
        },
        {
            img:"https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-03/babycare-WEB.jpg"
        }
    ]
    return(
        <div className="max-w-7xl hidden lg:flex mx-auto  gap-9 items-center p-4">
        {
            secImages.map(
                (imgData,index)=>{
                    return (
                            <img key={index} className="max-w-96 lg:w-70 xl:w-80 h-48" src={imgData.img} alt="" />
                    )
                }
            )
        }

        </div>
    )
}
export default Section;