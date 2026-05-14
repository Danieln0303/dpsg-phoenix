import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

const CallToAction = () => {
  return (
    <Container className="my-5 text-center">
      <Row>
        <Col>
          <h2>Werde Teil unseres Stammes</h2>
          <p className="lead">
            Du suchst ein Umfeld, in dem Abenteuer, Gemeinschaft und
            Verantwortung zusammengehören? Bei uns findest du Freundschaften,
            die bleiben, Aktivitäten, die dich fordern, und Erfahrungen, die
            dich wachsen lassen.
          </p>
          <p>
            Wenn du neugierig geworden bist und den nächsten Schritt gehen
            möchtest, findest du in unserem Anmeldeformular alle wichtigen Infos
            zu Einstieg, Beitrag und Ansprechpartnern. Füll es einfach aus und
            komm bei einer unserer Gruppenstunden vorbei – wir heißen dich gerne
            willkommen.
          </p>
          <Button variant="primary" href="#">
            Zum Anmeldeformular
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default CallToAction;
