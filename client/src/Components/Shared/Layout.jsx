import { Outlet } from "react-router-dom"
import Header from "./Header"
import Footer from "./Footer"


const Layout = () => {
  return (
    <div style={{backgroundColor:'black',color:'white',minHeight:'100vh'}}>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default Layout