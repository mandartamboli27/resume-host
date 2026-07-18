import TechIcon from "./TechIcon";

type Tool = { name: string; slug?: string };

const CATEGORIES: { title: string; tools: Tool[] }[] = [
  {
    title: "Cloud & Infrastructure",
    tools: [
      { name: "AWS", slug: "amazonaws" },
      { name: "EKS", slug: "kubernetes" },
      { name: "Terraform", slug: "terraform" },
      { name: "Docker", slug: "docker" },
      { name: "Helm", slug: "helm" },
    ],
  },
  {
    title: "CI/CD & Automation",
    tools: [
      { name: "GitHub Actions", slug: "githubactions" },
      { name: "Azure DevOps", slug: "azuredevops" },
      { name: "Bash", slug: "gnubash" },
      { name: "JFrog", slug: "jfrog" },
    ],
  },
  {
    title: "Security & Quality",
    tools: [
      { name: "Istio", slug: "istio" },
      { name: "SonarQube", slug: "sonarqube" },
      { name: "Checkmarx" },
      { name: "Prisma Cloud" },
      { name: "HP Fortify" },
    ],
  },
  {
    title: "Monitoring",
    tools: [
      { name: "Kibana", slug: "kibana" },
      { name: "Elastic", slug: "elastic" },
      { name: "CloudWatch" },
      { name: "Kong Gateway", slug: "kong" },
    ],
  },
];

export default function SkillsRow() {
  return (
    <section id="skills" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Stack
        </p>
        <h2 className="mb-10 text-3xl font-black sm:text-4xl">
          Tools I ship with
        </h2>
        <div className="space-y-10">
          {CATEGORIES.map((cat) => (
            <div key={cat.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white/50">
                {cat.title}
              </h3>
              <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
                {cat.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group flex min-w-[140px] flex-col items-center gap-4 rounded-xl border border-white/10 bg-white/[0.05] px-6 py-7 transition hover:-translate-y-1 hover:border-accent/60 hover:bg-white/[0.09] hover:shadow-xl hover:shadow-accent/10"
                  >
                    <TechIcon name={tool.name} slug={tool.slug} />
                    <span className="text-center text-xs font-semibold text-white/80 group-hover:text-white">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
