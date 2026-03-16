import React from 'react'
import gif from '../assets/200.gif'
import Button from 'react-bootstrap/esm/Button'
import { Link } from 'react-router-dom'


function Pagenotfound() {

  return (

    <>

    <div className='d-flex flex-column align-items-center p-5'>
        
        <div className='d-flex justify-content-center m-5 shadow'><img src={gif} alt="ERROR" width={300} height={300}/></div>

    <div className='text-center text-danger mb-5'>
        <h1 style={{textShadow:'0 0 2px black'}}>OOPS! SORRY!</h1>
        <h3 style={{textShadow:'0 0 1px black'}}>Page Not Found</h3>
    </div>

    <Link to={'/'}><Button variant="outline-dark" style={{fontSize:'17px'}}>Back to Home</Button></Link>
    
    </div>
    
    
    </>

  )
}

export default Pagenotfound