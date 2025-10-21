import { BrowserRouter } from "react-router"
import Navbar from "./component/Navbar"
import Banner from "./component/Banner"
import ChooseUs from "./component/ChooseUs"
import About from "./component/About"


function App() {
  return (
    <>

    <Navbar/>

    <Banner/>

    <ChooseUs/>

    <About/>
   {/* <BrowserRouter>
   <Routes>

    <Routes paths="/" element={<Layout/>}/>
<Routes path="/" element={<Home/>}/>
<Routes path="/" element={<Navbar/>}/>
   </Routes>
   
   </BrowserRouter> */}


   
    </>
  )
}

export default App
