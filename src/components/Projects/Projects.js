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
          Proyectos <strong className="purple">Destacados </strong>
        </h1>
        <p style={{ color: "white" }}>
          Algunos proyectos personales y practicos que he desarrollado.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={buscadorBebidas}
              isBlog={false}
              title="Buscador de Bebidas"
              description="Aplicacion de busqueda de recetas de bebidas con React y TypeScript, pensada para guardar y consultar preparaciones favoritas."
              ghLink="https://github.com/danidpv/Buscador-bebidas-react-typescript"
              demoLink="https://buscador-bebidas-react-typescript.vercel.app/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={guitarLA}
              isBlog={false}
              title="GuitarLa"
              description="E-commerce interactivo de guitarras desarrollado con React y TypeScript, creado como proyecto practico para reforzar arquitectura frontend."
              ghLink="https://github.com/danidpv/Proyecto-Guitarras"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Clickup}
              isBlog={false}
              title="ClickUp"
              description="Proyecto personal de TFG para centralizar enlaces sociales y una presentacion breve del perfil profesional de cada usuario."
              ghLink="https://github.com/danidpv/Clickup"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
