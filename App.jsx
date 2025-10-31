import React from 'react'
import Layout from './components/layout'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import About from './pages/About'
import Projects from './pages/Projects'
import Services from './pages/Services'
import Carrers from './pages/Carrers'
import Contact from './pages/Contact'
const router =createBrowserRouter([
  
{
  path:"/",
  element:<Layout />,
  errorElement :<NotFound/>,
  children:[
    {
      index: true,
      element: <Home/>
    },
    {
      path: "/About",
      element: <About/>
    },
    {
      path: "/Carrers",
      element: <Carrers/>
    },
    {
      path: "/Services",
      element: <Services/>
    },
    {
      path: "/Projects",
      element: <Projects/>
    },
    {
      path: "/Contact",
      element: <Contact/>
    },

  ]

}])

function App()
{
  return <RouterProvider router={router}/>
}

export default App
