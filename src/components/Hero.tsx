import React, { useState } from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import { clsx } from "clsx";

import imgDsc00059 from "../assets/DSC00059.jpg";
import imgDsc00075 from "../assets/DSC00075.jpg";
import imgDsc00050 from "../assets/DSC00050.jpg";
import imgDsc00083 from "../assets/DSC00083.jpg";

const images = [imgDsc00059, imgDsc00075, imgDsc00050, imgDsc00083];

const Hero = () => {
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);

  return (
    <div className="bg-primary text-light py-5">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <h1 className="display-1 fw-bold">
              Wachse im <span className="text-warning">Team</span> und im{" "}
              <span className="text-success">Tun</span>
            </h1>
            <p className="lead">Werde Teil unserer Abenteuer</p>
          </Col>
          <Col md={6}>
            <Row>
              {images.map((img, index) => (
                <Col key={index} xs={6} className="mb-4">
                  <Image
                    src={img}
                    alt={`Pfadfinderbild ${index + 1}`}
                    fluid
                    rounded
                    className={clsx(
                      "transform transition-all duration-500",
                      hoveredImage === index ? "scale-105 z-10" : "",
                    )}
                    onMouseEnter={() => setHoveredImage(index)}
                    onMouseLeave={() => setHoveredImage(null)}
                  />
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Hero;
