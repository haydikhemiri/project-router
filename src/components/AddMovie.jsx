
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import ReactStars from "react-stars";

function AddMovie({add}) {
  const [show, setShow] = useState(false);

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [rate, setRate] = useState(0)
  const [posterUrl, setPosterUrl] = useState("")

  const handleTitle = (e) => {
    setTitle(e.target.value)
  }

  const handleDescription = (e) => {
    setDescription(e.target.value)
  }

  const handleRate = (newRate) => {
    setRate(newRate)
  }

  const handlePosterUrl = (e) => {
    setPosterUrl(e.target.value)
  }

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleAdd = () => {
    const newMovie = {id: Math.random(), title, description, posterUrl, rate}
    add(newMovie)
    handleClose()
  }
  return (
    <>
      <div className="container my-3">
        <Button variant="primary" onClick={handleShow}>
          Add movie
        </Button>
      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Adding new movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Title</Form.Label>
              <Form.Control
                onChange={handleTitle}
                type="text"
                placeholder="Titanic"
                autoFocus
                required
                maxLength={30}
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Movie Description</Form.Label>
              <Form.Control
                onChange={handleDescription}
                as="textarea"
                rows={3}
                placeholder="Type the movie description..."
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Poster URL</Form.Label>
              <Form.Control
                onChange={handlePosterUrl}
                type="text"
                placeholder="https://www.google.com/movie.img"
                autoFocus
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Movie Rate</Form.Label>
              <ReactStars
                onChange={handleRate}
                count={5}
                size={32}
                color2={"#ffd700"}
                half={false}
                value={rate}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAdd}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default AddMovie;
