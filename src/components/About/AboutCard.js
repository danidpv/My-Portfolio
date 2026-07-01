import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Soy <span className="purple">Daniel Del Pino Velazquez</span>,
            desarrollador web de{" "}
            <span className="purple">Sevilla / Dos Hermanas.</span>
            <br />
            Trabajo construyendo aplicaciones y herramientas internas para
            entornos donde el software tiene que ser fiable, claro y facil de
            mantener.
            <br />
            Me forme en Desarrollo de Aplicaciones Web y actualmente enfoco mi
            carrera en unir producto, datos y operativa: entender el proceso,
            detectar cuellos de botella y convertirlos en herramientas utiles.
            <br />
            <br />
            Lo que mas me define como desarrollador:
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Desarrollo de aplicaciones internas con impacto
              real en negocio.
            </li>
            <li className="about-activity">
              <ImPointRight /> Automatizacion de procesos, validaciones y
              reporting.
            </li>
            <li className="about-activity">
              <ImPointRight /> Interfaces web claras, mantenibles y pensadas
              para usuarios reales.
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Construir software util, claro y preparado para evolucionar."{" "}
          </p>
          <footer className="blockquote-footer">Daniel Del Pino</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
