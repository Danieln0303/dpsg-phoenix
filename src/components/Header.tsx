import React from "react";
import { Navbar, Nav } from "react-bootstrap";
import logo from "../assets/Phx_Logo_transparent.png";

interface HeaderProps {
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Navbar.Brand href="#" onClick={() => onNavigate("home")}>
        <img
          src={logo}
          width="30"
          height="30"
          className="d-inline-block align-top"
          alt="DPSG Phoenix Logo"
        />{" "}
        DPSG-Phoenix
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="ms-auto">
          <Nav.Link onClick={() => onNavigate("about")}>Wer wir sind</Nav.Link>
          <Nav.Link onClick={() => onNavigate("groups")}>
            Unsere Gruppen
          </Nav.Link>
          <Nav.Link onClick={() => onNavigate("adventures")}>
            Unsere Abenteuer
          </Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
};

export default Header;
