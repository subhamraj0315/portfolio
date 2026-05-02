import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Calendar } from "lucide-react"

export function Certificates() {
  const certificates = [
    {
      title: "Front End Development",
      issuer: "Infosys",
      date: "2024",
      type: "Course Completion",
      description: "Comprehensive training in modern frontend development technologies and best practices.",
      skills: ["HTML", "CSS", "JavaScript", "React", "Responsive Design"],
    },
    {
      title: "Virtual Internship in Web Development",
      issuer: "Pinnacle Labs",
      date: "May 2025 – June 2025",
      type: "Internship",
      description: "Hands-on experience in full-stack web development with real-world project implementation.",
      skills: ["Full-Stack Development", "Project Management", "Team Collaboration"],
    },
  ]

  return (
    <section id="certificates" className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-12 text-foreground">
          Certificates & Achievements
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Award className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="font-serif text-lg text-foreground mb-2">{cert.title}</CardTitle>
                    <div className="text-secondary font-medium mb-1">{cert.issuer}</div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                      <Calendar className="h-4 w-4" />
                      {cert.date}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {cert.type}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">{cert.description}</p>

                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
