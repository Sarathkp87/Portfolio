import { Mail, Github, Linkedin, Twitter } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Contact() {
  return (
    <section id="contact" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 border-t border-border">
      <div className="max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Get in Touch</h2>

        <p className="text-muted-foreground text-lg mb-12 leading-relaxed">
          I'm always interested in hearing about new opportunities, collaborations, or just a good conversation about
          technology and automation. Feel free to reach out via email or connect on LinkedIn!
        </p>

        <div className="space-y-6">
          {/* Email */}
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <Mail className="text-primary" size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <a
                href="mailto:sarath8787878@gmail.com"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                sarath8787878@gmail.com
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <Mail className="text-primary" size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <a
                href="tel:+918848280450"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                +91 8848280450
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Social</p>
            <div className="flex gap-4 flex-wrap">
              <Button
                asChild
                variant="outline"
                className="border-border hover:border-primary hover:bg-primary/10 bg-transparent"
              >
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

              <Button
                asChild
                variant="outline"
                className="border-border hover:border-primary hover:bg-primary/10 bg-transparent"
              >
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
          </div>
        </div>
      </div>
    </section>
  )
}
