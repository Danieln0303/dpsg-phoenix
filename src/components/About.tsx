import React from "react";
import { Container, Row, Col, Image } from "react-bootstrap";
import imgDsc00050 from "../assets/DSC00050.jpg";

const About = () => {
  return (
    <Container className="my-5">
      <Row className="align-items-center">
        <Col md={6}>
          <Image
            src={imgDsc00050}
            alt="Pfadfinder am Lagerfeuer"
            fluid
            rounded
          />
        </Col>
        <Col md={6}>
          <h2>Was machen wir als Pfadfinder</h2>
          <p>
            Wir erleben Abenteuer in der Natur, lernen neue Fähigkeiten und
            übernehmen Verantwortung – für uns selbst, unsere Gruppe und die
            Welt um uns herum. Ob beim Zelten, Feuer machen, Wandern oder Helfen
            in der Gemeinschaft: Bei uns geht's um Teamgeist, Mut und
            Zusammenhalt. Gemeinsam entdecken wir, was es heißt, die Welt mit
            offenen Augen zu sehen und sie ein Stück besser zu machen.
          </p>
          <p>
            Gemeinsam entdecken wir neue Wege, meistern Herausforderungen und
            wachsen über uns hinaus. Jeder bringt seine Stärken ein – und lernt
            dabei, was es heißt, Teil von etwas Größerem zu sein.
          </p>
        </Col>
      </Row>
    </Container>
  );
};

export default About;
