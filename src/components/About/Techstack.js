import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiJava,
} from "react-icons/di";
import { SiNextdotjs, SiPostgresql } from "react-icons/si";

const technologies = [
  { name: "JavaScript", icon: <DiJavascript1 /> },
  { name: "Node.js", icon: <DiNodejs /> },
  { name: "React", icon: <DiReact /> },
  { name: "MongoDB", icon: <DiMongodb /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "Java", icon: <DiJava /> },
];

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {technologies.map((tech) => (
        <Col xs={6} sm={4} md={2} className="tech-icons" key={tech.name}>
          {tech.icon}
          <span className="tech-icon-label">{tech.name}</span>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
