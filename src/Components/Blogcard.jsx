import React, { useState } from 'react'
import Card from 'react-bootstrap/Card';
import Text from '../assets/blogtext.jpg'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { serverURL } from '../services/serverURL';




function Blogcard({blog}) {

  const[show,setshow] = useState(false)

  const handleShow = () => setshow(true)
  
  const handleClose = () => setshow(false)



  return (

    <>
    
    <Card style={{ width: '90%',cursor:'pointer' }} onClick={handleShow} className='m-2'>
      <Card.Img variant="top" src={`${serverURL}/uploads/${blog.blogImg}`} style={{height:'230px'}}/>
      <Card.Body className='text-center'>
        <Card.Title>{blog.title}</Card.Title>
        <Card.Text>
         {blog.category}
        </Card.Text>
      </Card.Body>
    </Card>




      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        size='lg'

        className='shadow'
      >
        <Modal.Header closeButton>
          <Modal.Title>{blog.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>

          <img src={`${serverURL}/uploads/${blog.blogImg}`} alt="jpg" width={'100%'} height={500} className='mb-3'/>


          <div className='d-flex justify-content-between'>
            <h1 style={{fontSize:'12px'}}>Published by <span style={{fontWeight:'600px',fontSize:'14px'}}>{blog.authorName}</span></h1>
  
            <h6 style={{fontWeight:'600px',fontSize:'12px'}}>{blog?.updatedAt? <p>updated At: {new Date(blog?.updatedAt).toLocaleString('en-GB')} </p>: <p>{new Date(blog?.createdAt).toLocaleString('en-GB')}</p>}</h6>
          </div>

          <p className='mt-3'>

            {blog.description}

          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="dark" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>

    
    

  )
}

export default Blogcard