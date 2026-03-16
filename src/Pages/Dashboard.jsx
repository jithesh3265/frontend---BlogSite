import React, { useEffect, useState } from 'react'
import Addblog from '../Components/Addblog'
import Editblog from '../Components/Editblog'
import Profile from '../Components/Profile'
import Header from '../Components/Header'
import Myblog from '../Components/Myblog'

function Dashboard() {

  


  return (

    <>

    <Header/>
    
    <div className='container my-5'>

      <div className='row'>


      <div className="col-md-7">

        <Myblog/>


      </div>

      <div className="col-md-1"></div>

      <div className="col-md-4">

        <Profile/>

      </div>


      </div>


    </div>
    
    
    
    
    
    
    
    
    
    </>

  )
}

export default Dashboard