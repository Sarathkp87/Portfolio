const experiences = [
  {
    title: "Fullstack Developer – Campaign Automation",
    company: "Camp Automation Pvt Ltd",
    period: "Aug 2025 - Jan 2026",
    description:
      "Built AI-driven platforms including AidaJet and Subject Line Checker AI, developing RESTful APIs, automated chatbot systems, and AI-based scoring engines. Implemented OpenAI API integrations for content generation, template automation, and rule-based campaign scoring.",
    highlights: ["OpenAI API integration", "AI scoring engines", "Redis caching", "AWS EC2 deployment"],
  },
  {
    title: "Full-Stack Software Engineer",
    company: "White Soft ADS & IT Support LLP",
    period: "Jan 2024 - Jun 2025",
    description:
      "Developed a multi-tenant banking system supporting RD, FD, loan, deposit, and account management modules. Designed RESTful APIs using Node.js, Express, MongoDB following MVC architecture with OTP-based authentication and real-time alerts.",
    highlights: ["Multi-tenant MongoDB architecture", "Socket.IO real-time alerts", "Redis caching", "Email automation"],
  },
  {
    title: "Full-Stack Developer Intern",
    company: "Luminar Technolab",
    period: "Jan 2023 - Dec 2023",
    description:
      "Built Angular and MERN-based projects including basic banking and fitness applications. Implemented social media chat application and collaborated with mentors on production-style workflows.",
    highlights: ["MERN stack projects", "Angular development", "Production workflows"],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 border-t border-border">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Experience</h2>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="relative pl-8 pb-8 border-l-2 border-primary/30 hover:border-primary/60 transition-colors last:pb-0"
          >
            {/* Timeline dot */}
            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary border-2 border-background" />

            <div className="space-y-3">
              <div className="flex flex-col gap-1">
                <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                <p className="text-primary font-medium">{exp.company}</p>
              </div>

              <p className="text-sm text-muted-foreground">{exp.period}</p>

              <p className="text-muted-foreground leading-relaxed">{exp.description}</p>

              <div className="flex flex-wrap gap-2 pt-2">
                {exp.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="text-xs px-2.5 py-1 rounded-md bg-accent/10 text-accent border border-accent/20"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
