const skillGroups = [
  {
    category: "Languages",
    icon: "💻",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "Frontend",
    icon: "🎨",
    skills: ["React.js", "Next.js", "Angular", "Redux", "Tailwind CSS", "Bootstrap", "MUI"],
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "MVC"],
  },
  {
    category: "Database & Caching",
    icon: "🗄️",
    skills: ["MongoDB", "Mongoose", "Redis"],
  },
  {
    category: "AI & Automation",
    icon: "🤖",
    skills: ["OpenAI API", "AI Scoring Engines", "Automation Workflows"],
  },
  {
    category: "DevOps & Tools",
    icon: "☁️",
    skills: ["Git", "Postman", "AWS EC2", "Vercel", "NGINX", "Cron Jobs", "BullMQ"],
  },
  {
    category: "Additional",
    icon: "🛠️",
    skills: ["Socket.IO", "Stripe", "Razorpay", "AWS SES", "Puppeteer", "Cheerio"],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 border-t border-border">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Skills & Expertise</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">{group.icon}</span>
              <h3 className="text-xl font-semibold text-foreground">{group.category}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 hover:bg-primary/20 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
