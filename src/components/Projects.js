import { useState } from "react";
import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import "./Projects.css";


import AWSMulitRegion from "../assets/img/AWSMulitRegion.png";
import JobHunter from "../assets/img/JobHunter.svg";
import AiDating from "../assets/img/AiDating.svg";


import "animate.css";

export const Projects = () => {
  const [activeTab, setActiveTab] = useState("first");

  const projects = [
    {
      title: "AWS multi region cloud application",
      description: "Multi-region AWS architecture with failover.",
      imgUrl: AWSMulitRegion,
      bullets: [
        "Built a multi-region AWS architecture with independent game instances per region and failover-based traffic switching using EC2 and Fargate",
        "Designed and provisioned infrastructure (VPC, networking, multi-AZ) using CloudFormation with focus on high availability",
        "Configured users, roles, and permissions via AWS Organizations, SSO, and IAM following least privilege principles",
        "Implemented storage using S3, databases, and NFS with versioning and immutability for resiliency",
        "Set up monitoring and alerting with CloudWatch and SNS to track system health",
      ],
    },
    {
      title: "Job Hunter Bot",
      description: "Automated job search pipeline running in Docker.",
      imgUrl: JobHunter,
      bullets: [
        "Slim, layer-cached Docker image with health check",
        "Docker Compose with CPU/RAM limits, log rotation and persistent volumes",
        "Automated pipeline: CV analysis, job search, AI scoring, Telegram alerts",
        "SQLite data layer with deduplication, plus a stats and error dashboard",
      ],
    },
    {
      title: "AI Dating Profile - DevOps Playground",
      description: "DevOps pipeline around .NET microservices.",
      imgUrl: AiDating,
      bullets: [
        "CI with reusable workflows, path filters and dependency caching",
        "Multi-arch Docker images (amd64/arm64) published to GHCR",
        "Trivy image scanning for HIGH and CRITICAL vulnerabilities",
        "Docker Compose with Dapr sidecars, secrets kept in environment files",
        "Next phase (planned): Kubernetes deployment with Helm",
      ],
    },
  ];

  const tabTitles = {
    first: "Projects",
    second: "Technologies",
    third: "Challenges",
  };

  const technologies = [
    "AWS", "Azure", "Docker", "Podman", "Kubernetes", "Helm", "Terraform", "CloudFormation",
    "GitHub Actions", "Azure DevOps", "Linux", "Bash", "SQL Server", "Oracle", "MongoDB", "SQLite",
    "Snowflake", "dbt", "Azure Data Factory", "Python", "C#", ".NET / .NET Core", "REST API",
    "RabbitMQ", "Dapr", "Raspberry Pi", "ESP32",
  ];

  const challengePoints = [
    {
      title: "API and protocol mismatch",
      text: "When services returned different payload shapes, I added a mapping layer between systems and standardized the contracts. That let frontend and backend evolve without breaking each other.",
    },
    {
      title: "Real-time data from mixed sources",
      text: "In monitoring flows, I combined event updates with API snapshots and added retries with fallback states. This kept the dashboard stable even when one source was delayed.",
    },
    {
      title: "Authentication between services",
      text: "I solved token and permission issues by aligning JWT handling and role checks across components, then validating the flow end-to-end in staging before release.",
    },
    {
      title: "Deployment drift between environments",
      text: "I used Docker and CI workflows to make builds reproducible and consistent. The same image and checks run in every environment, so integration bugs are caught earlier.",
    },
  ];

  const sortedTechnologies = [...technologies].sort((a, b) => a.localeCompare(b));

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
                <div className="animate__animated animate__fadeIn">
                  <h2>{tabTitles[activeTab]}</h2>
                  <Tab.Container
                    id="projects-tabs"
                    defaultActiveKey="first"
                    onSelect={(key) => setActiveTab(key || "first")}
                  >
                    <Nav
                      variant="pills"
                      className="nav-pills mb-5 justify-content-center align-items-center"
                      id="pills-tab"
                    >
                      <Nav.Item>
                        <Nav.Link eventKey="first">Project</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="second">Technologies</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="third">Challenges</Nav.Link>
                      </Nav.Item>
                    </Nav>

                    <Tab.Content
                      id="slideInUp"
                      className="animate__animated animate__slideInUp"
                    >
                      <Tab.Pane eventKey="first">
                        <Row>
                          {projects.map((project, index) => (
                            <ProjectCard key={index} {...project} />
                          ))}
                        </Row>
                      </Tab.Pane>

                      <Tab.Pane eventKey="second" className="tabpane">
                        <div className="tech-grid">
                          {sortedTechnologies.map((tech) => (
                            <div className="tech-chip" key={tech}>
                              {tech}
                            </div>
                          ))}
                        </div>
                      </Tab.Pane>

                      <Tab.Pane eventKey="third" className="tabpane">
                        <div className="challenge-list">
                          {challengePoints.map((item) => (
                            <article className="challenge-item" key={item.title}>
                              <h3>{item.title}</h3>
                              <p>{item.text}</p>
                            </article>
                          ))}
                        </div>
                      </Tab.Pane>
                    </Tab.Content>
                  </Tab.Container>
                </div>
          </Col>
        </Row>
      </Container>
      {/* <img className="background-image-right" src={sh}></img> */}
    </section>
  );
};
