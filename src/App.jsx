import { Route, Routes } from 'react-router-dom'
import './App.css'
import './bootstrap.min.css'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import Dashboard from './Pages/Dashboard'
import Pagenotfound from './Pages/Pagenotfound'
import Auth from './Pages/Auth'
import Blogs from './Pages/Blogs'
import { ToastContainer } from 'react-toastify'
import { useContext } from 'react'
import { loginContext } from './context/Context'







function App() {
  
  const {loggedIn} = useContext(loginContext)


  return (
    <>
     <ToastContainer position="top-right" theme="colored" autoClose={2000} style={{zIndex:"99999"}}/>

    
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Dashboard' element={loggedIn? <Dashboard/> : <Pagenotfound/>}/>
        <Route path='/login' element={<Auth/>}/>
        <Route path='/register' element={<Auth register/>}/>
        <Route path='/Blogs' element={<Blogs/>}/>
        <Route path='*' element={<Pagenotfound/>}/>
        </Routes>




      <Footer/>

     
    
    </>
  )
}

export default App
