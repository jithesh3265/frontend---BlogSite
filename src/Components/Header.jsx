import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import blog from '../assets/blog.png'
import Button from 'react-bootstrap/esm/Button';
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { loginContext } from '../context/Context';


function Header() {

  const token = sessionStorage.getItem("token")

  const navigate = useNavigate()

  const {setLoggedIn} = useContext(loginContext)

  const logOut=()=>{

    setLoggedIn(false)
    sessionStorage.removeItem("token")
    sessionStorage.removeItem("existingUser")
    navigate('/')

  }

  return (

    <>
    
        <Navbar style={{backgroundColor:'darkcyan'}} data-bs-theme="secondary" className='py-3 mb-5 shadow'>
        <Container>
          <Navbar.Brand className='me-5' style={{fontSize:'22px'}}><img src={blog} width={50} height={50}></img> <span style={{fontWeight:'600',fontSize:'26px'}}>BLOGsite</span> </Navbar.Brand>
          <Nav className="me-end ">

            <Link to={'/'}><Button variant="success" className='me-1 shadow]'>Home</Button></Link>
            {token&&<Button variant="danger" className='shadow ms-1' onClick={logOut}>Log Out</Button>}

          </Nav>
        </Container>
      </Navbar>
    
    
    
    
    </>
  )
}

export default Header