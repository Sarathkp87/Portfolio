export default function Education() {
  const education = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "AJK College of Arts and Science",
      location: "Coimbatore, India",
      period: "Aug 2017 - Apr 2020",
      description: "Completed BCA with focus on computer science fundamentals and web development.",
    },
  ]

  const languages = [
    { language: "English", proficiency: "Professional" },
    { language: "Malayalam", proficiency: "Professional" },
    { language: "Hindi", proficiency: "Working" },
    { language: "Tamil", proficiency: "Working" },
    { language: "German", proficiency: "Basic" },
    { language: "Spanish", proficiency: "Basic" },
  ]

  return (
    <section id="education" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 border-t border-border">
      <div className="space-y-16">
        {/* Education */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Education</h2>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className="relative pl-8 pb-8 border-l-2 border-primary/30 hover:border-primary/60 transition-colors last:pb-0"
              >
                {/* Timeline dot */}
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-primary border-2 border-background" />

                <div className="space-y-3">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-semibold text-foreground">{edu.degree}</h3>
                    <p className="text-primary font-medium">{edu.institution}</p>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {edu.location} • {edu.period}
                  </p>

                  <p className="text-muted-foreground leading-relaxed">{edu.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Languages</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {languages.map((lang) => (
              <div
                key={lang.language}
                className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">{lang.language}</h3>
                  <span className="text-sm px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {lang.proficiency}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
