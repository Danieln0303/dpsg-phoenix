import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Facebook, Instagram, Twitter } from "react-bootstrap-icons";
import logo from "../assets/Phx_Logo_transparent.png";

const Footer = ({ onNavigate }) => {
  return (
    <footer className="bg-dark text-light py-4">
      <Container>
        <Row>
          <Col md={3} className="text-center">
            <img src={logo} alt="DPSG Phoenix Logo" height="50" />
            <p className="mt-2">DPSG Phoenix</p>
          </Col>
          <Col md={3}>
            <h5>Weiterführende Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-light">
                  Ruesthaus.de
                </a>
              </li>
              <li>
                <a href="#" className="text-light">
                  dpsg-berlin.de
                </a>
              </li>
              <li>
                <a href="#" className="text-light">
                  dpsg.de
                </a>
              </li>
              <li>
                <a href="#" className="text-light">
                  Jugend-netz.de
                </a>
              </li>
            </ul>
          </Col>
          <Col md={3}>
            <h5>Unterlagen</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-light">
                  Anmeldeformular
                </a>
              </li>
              <li>
                <a href="#" className="text-light">
                  Lastschriftmandat
                </a>
              </li>
              <li>
                <a href="#" className="text-light">
                  Sommerlager Packliste
                </a>
              </li>
            </ul>
          </Col>
          <Col md={3}>
            <h5>Rechtliches</h5>
            <ul className="list-unstyled">
              <li>
                <a
                  href="#"
                  onClick={() => onNavigate("impressum")}
                  className="text-light"
                >
                  Impressum
                </a>
              </li>
            </ul>
            <div>
              <a href="#" className="text-light me-3">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-light me-3">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-light">
                <Twitter size={24} />
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
