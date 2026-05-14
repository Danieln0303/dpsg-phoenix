import React from "react";
import { Container, Carousel, Button } from "react-bootstrap";
import imgDsc00087 from "../assets/DSC00087.jpg";
import imgDsc00088 from "../assets/DSC00088.jpg";
import imgDsc00090 from "../assets/DSC00090.jpg";

const projects = [
  {
    img: imgDsc00087,
    title: "Projekt 1",
    description: "Eine kurze Beschreibung des ersten Projekts.",
  },
  {
    img: imgDsc00088,
    title: "Projekt 2",
    description: "Eine kurze Beschreibung des zweiten Projekts.",
  },
  {
    img: imgDsc00090,
    title: "Projekt 3",
    description: "Eine kurze Beschreibung des dritten Projekts.",
  },
];

const Projects = () => {
  return (
    <div className="bg-secondary py-5">
      <Container>
        <h2 className="text-center mb-4">Unsere Projekte</h2>
        <Carousel>
          {projects.map((project, index) => (
            <Carousel.Item key={index}>
              <img
                className="d-block w-100"
                src={project.img}
                alt={project.title}
              />
              <Carousel.Caption>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
        <div className="text-center mt-4">
          <Button variant="primary">Alle unsere Projekte</Button>
        </div>
      </Container>
    </div>
  );
};

export default Projects;
