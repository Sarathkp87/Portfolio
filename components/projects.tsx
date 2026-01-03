import { Github, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "AIDAI JET – Automated B2B Email Newsletter Platform",
    description: "Built using MERN stack with multi-tenant MongoDB architecture and MVC design. Integrated OpenAI API for automated content generation, template creation, and editing workflows. Implemented Redis caching, cron-based scheduling, payment gateways, phishing detection, bounce tracking, live heatmaps, and campaign analytics.",
    tech: ["MERN Stack", "MongoDB", "OpenAI API", "Redis", "Stripe", "Razorpay"],
    github: "https://github.com/Sarathkp87",
    live: null,
  },
  {
    title: "AIDA Subject Line Checker AI",
    description: "Developed a rule-based subject line scoring engine using Next.js. Analyzes subject lines against spam databases and quality metrics to generate real-time scores. Assisted in AWS EC2 hosting and deployment setup.",
    tech: ["Next.js", "TypeScript", "AWS EC2", "Vercel"],
    github: "https://github.com/Sarathkp87",
    live: null,
  },
  {
    title: "AIDA Bounce Check AI",
    description:
      "Built an automated email bounce diagnostic system similar to Bouncify. Identifies delivery failure reasons and generates actionable campaign insights using RESTful APIs.",
    tech: ["Node.js", "Express", "REST APIs", "MongoDB"],
    github: "https://github.com/Sarathkp87",
    live: null,
  },
  {
    title: "Malabar Co-operative Bank Application",
    description: "Developed a MERN-based banking system supporting RD, FD, loan, and deposit workflows. Implemented OTP login, email notifications, EMI alerts, Redis caching, and real-time updates using Socket.IO.",
    tech: ["MERN Stack", "Socket.IO", "Redis", "JWT", "MongoDB"],
    github: "https://github.com/Sarathkp87",
    live: null,
  },
  {
    title: "EMAIR Supermarket – Inventory Management System",
    description: "Built a MERN application to track stock, purchases, and sales. Used Redux for global state management and Socket.IO for real-time inventory updates.",
    tech: ["React", "Node.js", "Redux", "Socket.IO", "MongoDB"],
    github: "https://github.com/Sarathkp87",
    live: null,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 border-t border-border">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Featured Projects</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group p-6 rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all"
          >
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed text-sm">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 rounded-md bg-secondary/20 text-foreground border border-secondary/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 pt-4">
                <Button asChild size="sm" variant="ghost" className="text-accent hover:text-accent hover:bg-accent/10">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </Button>

                {project.live && (
                  <Button
                    asChild
                    size="sm"
                    variant="ghost"
                    className="text-accent hover:text-accent hover:bg-accent/10"
                  >
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <ExternalLink size={16} />
                      Live
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
