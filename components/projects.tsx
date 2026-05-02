import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Responsive web application with user and admin dashboards, featuring JWT authentication, Cloudinary image uploads, and RESTful APIs for complete e-commerce functionality.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary"],
      image: "/modern-ecommerce-dashboard.png",
      github: "#",
      demo: "#",
    },
    {
      title: "To-Do List Web App",
      description:
        "Feature-rich task management application with add, edit, delete, and complete functionality. Built with vanilla JavaScript and Local Storage for data persistence.",
      technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
      image: "/clean-todo-list-app.png",
      github: "#",
      demo: "#",
    },
    {
      title: "Food Ordering System",
      description:
        "Browser-based ordering system with cashier login, shopping cart, stock tracking, and payment logic. Implemented using data structures and algorithms concepts.",
      technologies: ["JavaScript", "HTML", "CSS", "DSA", "Local Storage"],
      image: "/food-ordering-system-interface.png",
      github: "#",
      demo: "#",
    },
  ]

  return (
    <section id="projects" className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-12 text-foreground">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="aspect-video overflow-hidden rounded-t-lg">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="font-serif text-xl text-foreground">{project.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
