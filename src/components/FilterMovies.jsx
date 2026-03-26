import React from "react";
import { Button, Form } from "react-bootstrap";
import ReactStars from "react-stars";


const FilterMovies = ({
  filterTitle,
  setFilterTitle,
  filterRate,
  setFilterRate,
  resetFilter,
}) => {
  return (
    <div className="container">
      <Form className="d-flex align-items-center gap-5">
        <Form.Group
          className="d-flex align-items-center"
          controlId="exampleForm.ControlInput1"
        >
          <Form.Label className="m-0">Filter by title: </Form.Label>
          <Form.Control
            value={filterTitle}
            type="text"
            placeholder="Filter movie by title ..."
            autoFocus
            required
            maxLength={30}
            onChange={(e) => setFilterTitle(e.target.value)}
          />
        </Form.Group>
        <Form.Group
          className="d-flex align-items-center"
          controlId="exampleForm.ControlInput1"
        >
          <Form.Label className="m-0">Filter by rate: </Form.Label>
          <ReactStars
            value={filterRate}
            count={5}
            size={32}
            color2={"#ffd700"}
            half={false}
            onChange={(rate) => setFilterRate(rate)}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Button onClick={() => resetFilter()} className="btn-dark">
            Reset
          </Button>
        </Form.Group>
      </Form>
    </div>
  );
};

export default FilterMovies;
