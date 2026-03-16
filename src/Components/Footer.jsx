import React from 'react'
import Container from 'react-bootstrap/Container';
import blog from '../assets/blog.png'
import { Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import './Footer.css'



function Footer() {

  return (

    <>

    <div className='footer py-4 shadow' style={{backgroundColor:'darkcyan'}}>
        
        <Container>

            <div className='row'>

            <div className="col-md-4">

                <div className='d-flex align-items-center mb-2'>
                <img src={blog} width={70} height={70}/>
                <h1 style={{color:'black',fontWeight:'500'}}>BLOGsite</h1>
            </div>

            <p style={{color:'black'}}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsum obcaecati velit ducimus corporis voluptate voluptas sit facilis repellendus vero delectus, consectetur vel quod ipsa. Ad consectetur provident autem molestiae accusantium? Accusantium nisi, est quibusdam, officiis aperiam sapiente beatae aliquid ducimus libero delectus iure? Praesentium explicabo omnis corrupti earum optio incidunt.</p>


            </div>

            <div className="col-md-4 text-center mt-5">


                <h3 style={{color:'black',marginBottom:'18px'}}>LINKS</h3>

                <div className='links'>

                    <p><Link to={'/'} style={{textDecoration:'none'}}>Home</Link></p>
                    <p><Link to={'/register'} style={{textDecoration:'none'}}>SignUp</Link></p>
                    <p><Link to={'/Dashboard'} style={{textDecoration:'none'}}>DashBoard</Link></p>

                </div>


            </div>

            <div className="col-md-4">

                <div className='d-flex justify-content-center flex-column align-items-center m-5'>

                    <div className='d-flex'><input type="text" placeholder='username@gmail.com' className='form-control shadow' style={{width:'200px'}}/>
                    <Button variant="warning" className='shadow'>Subscribe</Button>
                    </div>
    
                    <div className='mt-5 text-center'>
    
                        <p style={{color:'black',fontSize:'18px'}}><u>Follow us</u></p>
    
                        <FaFacebook style={{color:'black',fontSize:'40px'}}/>
    
                        <FaInstagram style={{color:'black',fontSize:'40px'}} className='ms-2 me-2'/>
    
                        <FaTwitter style={{color:'black',fontSize:'40px'}}/>
    
    
                    </div>
    
                </div>
            </div>

            </div>
    
            
    
        </Container>
        
    </div>
    
    
    </>

  )
}

export default Footer