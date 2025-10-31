import React from 'react'
import SiteNavbar from './sitenavbar'
import Footer from './footer'
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <SiteNavbar/>
      <Outlet/>
      <Footer />
    </div>
  )
}

export default Layout
