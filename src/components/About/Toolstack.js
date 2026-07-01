import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiPostman,
  SiSlack,
  SiVisualstudiocode,
  SiVercel,
} from "react-icons/si";

const tools = [
  { name: "VS Code", icon: <SiVisualstudiocode /> },
  { name: "Postman", icon: <SiPostman /> },
  { name: "Slack", icon: <SiSlack /> },
  { name: "Vercel", icon: <SiVercel /> },
];

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {tools.map((tool) => (
        <Col xs={6} sm={4} md={2} className="tech-icons" key={tool.name}>
          {tool.icon}
          <span className="tech-icon-label">{tool.name}</span>
        </Col>
      ))}
    </Row>
  );
}

export default Toolstack;
