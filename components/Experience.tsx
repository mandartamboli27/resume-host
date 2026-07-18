"use client";

import { useState } from "react";
import CompanyLogo from "./CompanyLogo";

type Job = {
  role: string;
  company: string;
  domain?: string;
  location: string;
  period: string;
  status: "current" | "past";
  project: string | null;
  bullets: string[];
};

const JOBS: Job[] = [
  {
    role: "AWS DevOps Engineer",
    company: "Kotak Mahindra Bank",
    domain: "kotak.com",
    location: "Thane",
    period: "06/2025 – Present",
    status: "current",
    project: "Project: Kotak Mobile Banking",
    bullets: [
      "Created and managed Amazon EKS clusters using Terraform, deploying and managing applications via Helm charts.",
      "Integrated EKS application pods with Istio for secure service-to-service communication using mTLS and OIDC.",
      "Configured IAM roles and IRSA so EKS pods could securely access AWS Secrets Manager.",
      "Automated EKS application deployment and upgrades through CI/CD pipelines.",
      "Built CI/CD pipelines using Azure DevOps and GitHub Actions, integrating SonarCloud, Checkmarx, and Prisma for code quality and security checks.",
      "Implemented Docker image scanning and managed image storage and promotion across environments using Amazon ECR.",
      "Set up self-hosted GitHub and Azure DevOps agents on EC2 for secure pipeline execution.",
      "Built a shell-scripted JMeter automation pipeline for regression API testing, letting the QA team upload JMX files and run tests independently.",
      "Configured Fluent Bit for centralized log collection, integrated with Kibana dashboards for monitoring and troubleshooting.",
      "Participated in DR drills every six months, handling production replica setup and traffic switch from Mumbai to Hyderabad.",
      "Configured Kong Enterprise API Gateway (v3.4) with rate limiting, X-API key validation, SQL injection protection, and IP whitelisting.",
    ],
  },
  {
    role: "AWS DevOps Engineer",
    company: "Tavant",
    domain: "tavant.com",
    location: "Bengaluru, Karnataka",
    period: "06/2024 – 06/2025",
    status: "past",
    project: "Project: AGCO Corporation — Farmer Support Portal",
    bullets: [
      "Built the AGCO Farmer Support Portal, improving the digital experience for farmers and dealers around complaint management, grievance tracking, and farming insurance handling.",
      "Designed and maintained CI/CD pipelines with security standards using GitHub Actions to deploy static web assets to Amazon S3.",
      "Provisioned and managed AWS resources — S3, EC2, IAM, Route 53, DynamoDB — using Terraform for scalable infrastructure.",
      "Configured and implemented the ELK stack for API monitoring and performance tracking.",
      "Automated infrastructure tasks with Shell and Bash scripting to improve operational efficiency.",
      "Managed CloudWatch, CloudTrail, SNS, and S3 lifecycle policies for monitoring and alerting.",
      "Designed Helm charts to dynamically configure API Gateway deployments per environment.",
      "Managed containerized deployments using Node.js Docker images, pushed to JFrog Artifactory.",
    ],
  },
  {
    role: "AWS DevOps Engineer",
    company: "Jio Platforms Ltd.",
    domain: "jio.com",
    location: "Navi Mumbai, Maharashtra",
    period: "04/2021 – 06/2024",
    status: "past",
    project: null,
    bullets: [
      "Managed Route 53 DNS, automated name server updates, and configured SSL/TLS and HTTPS on load balancers.",
      "Deployed Classic and Public Load Balancers with traffic controls and health checks for optimal performance.",
      "Configured Auto Scaling Groups with dynamic scaling policies, subnet integration, and workload optimization.",
      "Created and managed AMIs and replicated EC2 instances across regions for scalable deployments.",
      "Used CloudWatch, CloudTrail, and SNS for real-time monitoring, logging, and instant alerts.",
      "Managed RDS instances securely with endpoint-based access.",
      "Implemented S3 storage classes, Transfer Acceleration, CloudFront, and lifecycle policies for cost efficiency.",
      "Designed secure VPCs with private/public subnets and robust network architecture.",
      "Built Azure DevOps pipelines, integrated Docker with JFrog, and automated tasks with Bash and YAML scripts.",
    ],
  },
];

export default function Experience() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="experience" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Work log
        </p>
        <h2 className="mb-10 text-3xl font-black sm:text-4xl">Experience</h2>
        <div className="space-y-4">
          {JOBS.map((job, i) => {
            const isOpen = open === i;
            return (
              <div
                key={job.company}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isOpen
                    ? "border-accent/40 bg-white/[0.04]"
                    : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full flex-wrap items-center justify-between gap-3 px-6 py-5 text-left"
                >
                  <div className="flex items-center gap-4">
                    <CompanyLogo name={job.company} domain={job.domain} />
                    <div>
                      <div className="text-lg font-bold">{job.role}</div>
                      <div className="mt-1 font-mono text-xs text-white/40">
                        <span className="text-accent">{job.company}</span> ·{" "}
                        {job.location} · {job.period}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${
                        job.status === "current"
                          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-400"
                          : "border-white/15 text-white/40"
                      }`}
                    >
                      {job.status === "current" ? "● current" : "past"}
                    </span>
                    <span
                      className={`text-xl text-accent transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6">
                    {job.project && (
                      <div className="mb-4 font-mono text-xs text-white/40">
                        {job.project}
                      </div>
                    )}
                    <ul className="space-y-2.5">
                      {job.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex gap-3 text-sm leading-relaxed text-white/60"
                        >
                          <span className="mt-1 text-accent">▸</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
