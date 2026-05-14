import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import imgImage5 from "../assets/DSC00097.jpg";
import imgImage8 from "../assets/DSC00050.jpg";
import imgImage7 from "../assets/DSC00125.jpg";

const groupsData = [
  {
    title: "Wölflinge",
    age: "6-10 Jährige",
    time: "Di. 17:00 - 18:30",
    img: imgImage5,
    color: "warning",
  },
  {
    title: "Jungpfadfinder",
    age: "10-14 Jährige",
    time: "Mi. 17:00 - 18:30",
    img: imgImage8,
    color: "info",
  },
  {
    title: "Pfadfinder",
    age: "13-16 Jährige",
    time: "Mi. 19:00 - 20:30",
    img: null, // No image provided
    color: "success",
  },
  {
    title: "Rover",
    age: "Ü16 Jährige",
    time: "Di. 19:00 - 20:30",
    img: imgImage7,
    color: "danger",
  },
];

const GroupCard = ({ group }) => (
  <Card className={`h-100 text-center border-${group.color}`}>
    {group.img && <Card.Img variant="top" src={group.img} />}
    <Card.Body>
      <Card.Title>{group.title}</Card.Title>
      <Card.Text>{group.age}</Card.Text>
      <Card.Text>{group.time}</Card.Text>
    </Card.Body>
    <Card.Footer className={`bg-${group.color}`} />
  </Card>
);

const Groups = () => {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Unsere Gruppen</h2>
      <Row>
        <Col md={5}>
          <h3>Für wen ist das</h3>
          <p>
            Hier finden alle ihren Platz, die Abenteuer erleben, Werte stärken
            und gemeinsam wachsen möchten. Die Inhalte richten sich an
            neugierige Einsteiger, die erste Schritte im Pfadfinden gehen
            wollen, ebenso wie an erfahrene Mitglieder, die neue
            Herausforderungen suchen.
          </p>
          <p>
            Auch Eltern und Unterstützer erhalten einen Einblick, wie das
            Pfadfinderprogramm Persönlichkeitsentwicklung, Verantwortung und
            soziales Miteinander fördert.
          </p>
          <Button variant="success">Lerne mehr</Button>
        </Col>
        <Col md={7}>
          <Row>
            {groupsData.map((group, index) => (
              <Col key={index} md={6} className="mb-4">
                <GroupCard group={group} />
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default Groups;
