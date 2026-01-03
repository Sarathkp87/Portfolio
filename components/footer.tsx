export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-muted-foreground text-sm">
          <p>&copy; {currentYear} Full-Stack Automation Engineer. All rights reserved.</p>
          <p>Designed & built with Next.js and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
