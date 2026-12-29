import "./Skills.css";

const D = "https://raw.githubusercontent.com/devicons/devicon/master/icons";
const V = "https://www.vectorlogo.zone/logos";
const dev = (name, icon) => ({ name, src: `${D}/${icon}/${icon}-original.svg` });

const lanes = [
  {
    title: "Cloud & DevOps", color: "#00e5ff", seconds: 42,
    items: [
      { name: "AWS", src: `${V}/amazon_aws/amazon_aws-icon.svg` },
      dev("Azure", "azure"), dev("Docker", "docker"), dev("Podman", "podman"), dev("Kubernetes", "kubernetes"),
      dev("Helm", "helm"), dev("Terraform", "terraform"),
      { name: "CloudFormation", src: `${V}/amazon_cloudformation/amazon_cloudformation-icon.svg` },
      dev("GitHub Actions", "githubactions"), dev("Azure DevOps", "azuredevops"), dev("Git", "git"),
      dev("Linux", "linux"), dev("Bash", "bash"),
    ],
  },
  {
    title: "Databases & DataOps", color: "#2dffb3", seconds: 34, reverse: true,
    items: [
      { name: "Snowflake", src: `${V}/snowflake/snowflake-icon.svg` },
      { name: "dbt", src: "https://github.com/dbt-labs.png?size=90" },
      dev("Data Factory", "azuredatafactory"), dev("SQL Server", "microsoftsqlserver"), dev("Oracle", "oracle"),
      dev("MongoDB", "mongodb"), dev("SQLite", "sqlite"), dev("Redis", "redis"),
    ],
  },
  {
    title: "Backend", color: "#5b9dff", seconds: 30,
    items: [
      dev("C#", "csharp"), { name: ".NET", src: `${D}/dot-net/dot-net-original.svg` }, dev("Python", "python"),
      dev("C", "c"), dev("RabbitMQ", "rabbitmq"), { name: "Dapr", src: `${V}/daprio/daprio-icon.svg` },
      dev("Postman", "postman"),
    ],
  },
];

export const Skills = () => (
  <section className="skill" id="skills">
    <div className="container">
      <div className="skill-bx" data-aos="fade-up">
        <div className="skill-head">
          <span className="section-kicker">My Stack</span>
          <h2 className="section-title">Skills &amp; Tools</h2>
          <p className="skill-sub">The tools I use across cloud, databases and data platforms.</p>
        </div>

        {lanes.map((lane) => (
          <div className="lane" key={lane.title} style={{ "--lane": lane.color }}>
            <h3 className="lane-title">{lane.title}</h3>
            <div className="lane-window">
              <div
                className={lane.reverse ? "lane-track reverse" : "lane-track"}
                style={{ animationDuration: `${lane.seconds}s` }}
              >
                {/* two identical halves make the loop seamless */}
                {[0, 1].map((half) => (
                  <ul className="lane-half" key={half} aria-hidden={half === 1}>
                    {[...lane.items, ...lane.items].map((it, i) => (
                      <li className="chip" key={`${it.name}-${i}`}>
                        <span className="chip-icon"><img src={it.src} alt="" /></span>
                        {it.name}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
