import React from "react";
import { FaEdit } from "react-icons/fa";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import { serverURL } from "../services/serverURL";
import { useEffect } from "react";
import { editBlogApi } from "../services/AllApi";
import { toast} from "react-toastify";
import { useContext } from "react";
import { updateResponseContext } from "../context/Context";


function Editblog({ blog }) {
  const [show, setShow] = useState(false);

  const [preview, setPreview] = useState("");

  const {setUpdateResponse} = useContext(updateResponseContext)

  const [UserBlog, setUserBlog] = useState({
    title: blog.title,
    authorName: blog.authorName,
    category: blog.category,
    description: blog.description,
    blogImg: "",
  });

  const handleClose1 = () => {
    setUserBlog({
      title: blog.title,
      authorName: blog.authorName,
      category: blog.category,
      description: blog.description,
      blogImg: "",
    });

    setPreview("");
  };

  const handleClose = () => {
    setShow(false);
    handleClose1();
  };

  const handleShow = () => setShow(true);

  const handleEdit = async (id) => {
    const { title, authorName, category, description, blogImg } = UserBlog;

    if (!title || !authorName || !category || !description) {

      toast.info("Please fill all the fields");
    } else {
      const reqBody = new FormData();

      reqBody.append("title", title);

      reqBody.append("authorName", authorName);

      reqBody.append("category", category);

      reqBody.append("description", description);

      preview
        ? reqBody.append("blogImg", blogImg)
        : reqBody.append("blogImg", blog.blogImg);

      const token = JSON.parse(sessionStorage.getItem("token"));

      if (token) {
        const reqHeader = {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}`,
        };

         const result = await editBlogApi(id, reqBody,reqHeader);

         if(result.status == 200){

          toast.dark('edited successfully')

          setUpdateResponse(result.data)

          handleClose()
          

         }
         else{

          toast.warning('something went wrong')
         }
      }

     
    }
  };

  useEffect(() => {
    if (UserBlog.blogImg) {
      const url = URL.createObjectURL(UserBlog.blogImg);

      setPreview(url);
    }
  }, [UserBlog.blogImg]);

  return (
    <>
      <div className="d-flex">
        <FaEdit
          style={{ width: "20px", height: "20px", cursor: "pointer" }}
          onClick={handleShow}
          className="me-2"
        />
      </div>

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        size="xl"
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Blog...</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-md-1"></div>

            <div className="col-md-5">

              <label htmlFor="blogimg">
                <img
                  src={
                    preview ? preview : `${serverURL}/uploads/${blog.blogImg}`
                  }
                  alt=""
                  style={{ width: "100%", height: "100%" ,cursor:'pointer'}}
                />
              </label>

              <input
                type="file"
                style={{ display: "none" }}
                id="blogimg"
                onChange={(e) =>
                  setUserBlog({ ...UserBlog, blogImg: e.target.files[0] })
                }
              />
            </div>

            <div className="col-md-5">
              <div className="d-flex justify-content-center flex-column">
                <input
                  type="text"
                  placeholder="blog title"
                  className="form-control my-1"
                  value={UserBlog.title}
                  onChange={(e) =>
                    setUserBlog({ ...UserBlog, title: e.target.value })
                  }
                />

                <input
                  type="text"
                  placeholder="author name"
                  className="form-control my-1"
                  value={UserBlog.authorName}
                  onChange={(e) =>
                    setUserBlog({ ...UserBlog, authorName: e.target.value })
                  }
                />

                <input
                  type="text"
                  placeholder="Category"
                  className="form-control my-1"
                  value={UserBlog.category}
                  onChange={(e) =>
                    setUserBlog({ ...UserBlog, category: e.target.value })
                  }
                />

                <textarea
                  type="text"
                  placeholder="Description"
                  className="form-control my-1"
                  rows={10}
                  value={UserBlog.description}
                  onChange={(e) =>
                    setUserBlog({ ...UserBlog, description: e.target.value })
                  }
                ></textarea>
              </div>
            </div>

            <div className="col-md-1"></div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleClose1}>
            Clear
          </Button>
          <Button variant="success" onClick={() => handleEdit(blog._id)}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>

      
    </>
  );
}

export default Editblog;
