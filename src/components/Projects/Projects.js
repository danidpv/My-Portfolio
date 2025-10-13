import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

import buscadorBebidas from "../../Assets/Projects/buscadorBebidas.png";
import Clickup from "../../Assets/Projects/Clickup.png";
import guitarLA from "../../Assets/Projects/guitarLA.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={buscadorBebidas}
              isBlog={false}
              title="Buscador de Bebidas"
              description="A drink recipe search app that allows users to save and prepare their favorite beverages.."
              ghLink="https://github.com/danidpv/Buscador-bebidas-react-typescript"
              demoLink="https://buscador-bebidas-react-typescript.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Clickup}
              isBlog={false}
              title="ClickUp"
              description="My personal Project of TFG, An application designed to help users showcase themselves by sharing their social media links and a brief description of their work. "
              ghLink="https://github.com/danidpv/Clickup"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={guitarLA}
              isBlog={false}
              title="GuitarLa"
              description="An interactive guitar e-commerce website built with React and TypeScript, designed as a practical project for improving development skills."
              ghLink="https://github.com/danidpv/Proyecto-Guitarras"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
