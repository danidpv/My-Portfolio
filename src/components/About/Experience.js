import React from "react";
import { Col, Row } from "react-bootstrap";

const experiences = [
  {
    role: "Desarrollador Full Stack",
    company: "Grupo Aviserrano",
    period: "Mayo 2026 - Actualidad",
    points: [
      "Desarrollo y evolucion de aplicaciones internas orientadas a mejorar procesos reales de empresa.",
      "Trabajo en interfaces web, formularios, validaciones, componentes reutilizables y flujos de usuario.",
      "Automatizacion de tareas repetitivas, control de datos y generacion de salidas fiables para distintos departamentos.",
      "Soporte tecnico, mantenimiento y mejora continua de herramientas utilizadas en entorno productivo.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "CodeArts Solutions",
    period: "Marzo 2025 - Junio 2025",
    points: [
      "Participacion en proyectos web reales, colaborando en desarrollo frontend, integracion y pruebas funcionales.",
      "Trabajo bajo metodologia Scrum/Agile, control de versiones y entregas incrementales.",
      "Colaboracion en UX/UI, validacion funcional y mejora de interfaces orientadas al usuario final.",
    ],
  },
];

function Experience() {
  return (
    <Row className="experience-section">
      {experiences.map((item) => (
        <Col md={6} className="experience-column" key={item.company}>
          <article className="experience-item">
            <span className="experience-period">{item.period}</span>
            <h2>{item.role}</h2>
            <h3>{item.company}</h3>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        </Col>
      ))}
    </Row>
  );
}

export default Experience;
