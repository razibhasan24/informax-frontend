import React from "react";
import { Navbar, Container } from "react-bootstrap";

export default function Header() {
  return (
    <Navbar
      expand="lg"
      className="shadow-sm"
      style={{ background: "linear-gradient(90deg,#007bff 0%, #6610f2 100%)" }}
    >
      <Container>
        <Navbar.Brand href="#" className="text-white fw-bold d-flex align-items-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/906/906343.png"
            alt="logo"
            width="34"
            className="me-2"
          />
          INFORMAX
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
}
