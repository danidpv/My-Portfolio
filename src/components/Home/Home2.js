import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import { AiFillGithub, AiFillInstagram } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import ProfilePhoto from "../ProfilePhoto";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              SOBRE <span className="purple"> MI PERFIL </span> TECNICO
            </h1>
            <p className="home-about-body">
              Me gusta construir software que no se quede solo en una pantalla
              bonita: aplicaciones que ordenan procesos, conectan datos y
              ayudan a equipos reales a trabajar mejor.
              <br />
              <br />
              Actualmente trabajo creando soluciones web y herramientas
              internas para
              <i>
                <b className="purple">
                  {" "}
                  mejorar procesos, ordenar informacion y facilitar el trabajo
                  diario de los equipos.
                </b>
              </i>
              <br />
              <br />
              Me siento especialmente comodo trabajando con
              <i>
                <b className="purple"> React, JavaScript, Node.js </b>
              </i>
              y bases de datos como
              <i>
                <b className="purple"> MongoDB y PostgreSQL.</b>
              </i>
              Tambien me interesa seguir creciendo en arquitecturas modernas
              con
              <i>
                <b className="purple"> Next.js y buenas practicas frontend.</b>
              </i>
              <br />
              <br />
              Mi objetivo es aportar soluciones mantenibles, claras y utiles:
              analizar bien el problema, construir con criterio, validar los
              datos y dejar herramientas que puedan evolucionar sin convertirse
              en una caja negra.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <ProfilePhoto className="about-profile-photo" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>CONTACTA CONMIGO</h1>
            <p>
              Puedes encontrarme en mis perfiles profesionales y proyectos
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/danidpv"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/danidevelop/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/daniidpv/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
