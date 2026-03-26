import React from "react";
import { Button, Card, CardFooter } from "react-bootstrap";
import ReactStars from "react-stars";

const MovieCard = ({ movie }) => {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img
        style={{ height: "20rem", objectFit: "cover" }}
        variant="top"
        src={movie.posterUrl}
      />
      <Card.Body>
        <Card.Title>{movie.title}</Card.Title>
        <Card.Text
          className="border p-2 border-dark-subtle rounded"
          style={{ height: "4rem", overflow: "scroll" }}
        >
          {movie.description}
        </Card.Text>
        <Card.Text className="d-flex justify-content-between align-items-center">
          <span>Rating: {movie.rate} / 5</span>
        </Card.Text>
        <ReactStars
          count={5}
          size={24}
          color2={"#ffd700"}
          value={movie.rate}
          half={false}
          edit={false}
        />

        <CardFooter className="d-flex justify-content-between">
          <Button variant="outline-dark">Trailer</Button>
          <Button variant="dark">Description</Button>
        </CardFooter>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;
