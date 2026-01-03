import { ExternalLink, Github, Linkedin, Download, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        {/* Left side - Content */}
        <div className="flex-1">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
            Full-Stack & Automation Engineer
          </h1>

          <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl text-balance">
            I build scalable distributed web applications using Angular, Next.js, and the MERN stack. Specialized in
            AI-powered automation, performance-optimized architectures, and delivering production-ready solutions.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <Button asChild className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              <a href="/downloads/SARATH_RESUME.pdf" download className="flex items-center gap-2">
                <FileText size={18} />
                Download Resume
              </a>
            </Button>

            <Button asChild variant="outline" className="border-border hover:bg-muted bg-transparent">
              <a
                href="https://github.com/Sarathkp87"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Github size={18} />
                GitHub
              </a>
            </Button>

            <Button asChild variant="outline" className="border-border hover:bg-muted bg-transparent">
              <a
                href="https://linkedin.com/in/sarath-k-p-a050871b8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex gap-6 pt-8 border-t border-border">
            <a
              href="https://github.com/Sarathkp87"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/sarath-k-p-a050871b8"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:sarath8787878@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Email"
            >
              <ExternalLink size={20} />
            </a>
          </div>
        </div>

        {/* Right side - Profile Image */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <div className="relative w-64 h-64 lg:w-80 lg:h-80 rounded-xl overflow-hidden border-2 border-primary/30 shadow-lg">
            <Image
              src="/assets/file_0000000016d47209b500f1ef29c5b4ce (1).png"
              alt="Profile Picture"
              width={500}
              height={500}
              priority
              style={{ objectPosition: 'center 35%' }}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
