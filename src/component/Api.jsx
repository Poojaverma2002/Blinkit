

// export default function Api({children}) {
//     const [product, setProduct] = useState([])
//   return (
    
//     function ApiFetch(){
//         axios.get("https://api.apify.com/v2/datasets/ccEN0xZVY5zddl8Bf/items?token=apify_api_LzWwbYwcLsYpw8IcijqnSp0tRhul643j4Tlb")
//         .then(
//             (response)=>{

//                 setProduct(response.data)
//                 console.log(response.data)
//             }
//         ).catch(
//             (error)=>{

//                 setProduct(error);
//                 console.log(error)
//             }
//         )

//     }
//     useEffect(
//         ()=>{

//         },[]
//     )

//     return(
//         <StoreContext value={{product, ApiFetch}}>
//             {children}
//         </StoreContext>
//     )

    
    
  
// }
import axios from "axios";
import { createContext } from "react";
import { useEffect, useState } from "react";
const StoreContext = createContext();
import { Children } from "react";
import { use } from "react";
import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


export default function Api({children}) {
    const [product, setProduct] = useState([]);
    const [chocolate, setChocolate] = useState([])
    const [cold, setcold] = useState([]);
    const [masala, setMasala] = useState([]);
       


     async function ApiFetch(){
                await axios.get("https://api.apify.com/v2/datasets/ccEN0xZVY5zddl8Bf/items?token=apify_api_LzWwbYwcLsYpw8IcijqnSp0tRhul643j4Tlb").then(
            (response)=>{

                setProduct(response.data);
                // console.log(response.data)
                 setChocolate(response.data.filter(p => p.category === "Wafer Chocolates"))
                 setcold(response.data.filter(p => p.category === "Cold Drink Cans"))
                 setMasala(response.data.filter(p => p.category === "Powder Spices"))
                 

            }
        ).catch(
            (error)=>{

                console.log(error)
            }
        )

    }
    useEffect(
        ()=>{

            ApiFetch();
        },[]
    )
  return (
    <StoreContext.Provider value={{product,chocolate,cold,masala}}>
        {children}
        
    </StoreContext.Provider>
  )
}


export {StoreContext}
