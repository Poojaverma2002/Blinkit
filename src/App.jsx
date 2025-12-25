import Apifetch from "./component/Apidata";
import Section from "./component/Section";
import HeaderSection from "./Header";
// import Api from "./component/Api";
import Blinkitproduct from "./component/Blinkitproduct";
import Productblinkit from "./component/Product";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Footer from "./component/Footer";



function App(){
  return(
    <>

<HeaderSection/>
<Section/>
<Apifetch/>
<Productblinkit/>
<Footer/>

{/* <Blinkitproduct/>
 */}
    </>
  )
}
export default App;