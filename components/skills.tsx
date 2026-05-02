import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Java", "C", "C++", "Python", "JavaScript"],
    },
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "React", "Tailwind CSS", "Responsive Design"],
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication"],
    },
    {
      title: "Databases",
      skills: ["MySQL", "MongoDB", "Database Design"],
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "VS Code", "Cloudinary", "Local Storage"],
    },
    {
      title: "Core Concepts",
      skills: ["OOP", "DSA", "DBMS", "Computer Architecture", "Agile Practices"],
    },
  ]

  return (
    <section id="skills" className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-12 text-foreground">
          Skills & Technologies
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg font-serif text-primary">{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="secondary" className="text-sm">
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
