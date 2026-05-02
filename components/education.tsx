import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Calendar } from "lucide-react"

export function Education() {
  const education = [
    {
      degree: "B.Tech in Computer Science (AI & ML)",
      institution: "Gandhi Engineering College",
      location: "Bhubaneswar, Odisha",
      period: "2022 – 2026 (Expected)",
      cgpa: "7.5 CGPA (till 6th semester)",
      description:
        "Specialized in Artificial Intelligence and Machine Learning with strong foundation in computer science fundamentals.",
    },
    {
      degree: "Senior Secondary Education",
      institution: "BNM College",
      location: "Lakhisarai, Bihar",
      period: "2019 – 2021",
      cgpa: "58%",
      description: "Completed higher secondary education with focus on science and mathematics.",
    },
  ]

  const relevantCourses = [
    "Object-Oriented Programming (OOP)",
    "Computer Organization & Architecture (COA)",
    "Database Management Systems (DBMS)",
    "Data Structures & Algorithms",
    "Machine Learning Fundamentals",
    "Web Development Technologies",
  ]

  return (
    <section id="education" className="py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-12 text-foreground">Education</h2>

        <div className="space-y-6 mb-12">
          {education.map((edu, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="font-serif text-xl text-foreground mb-2">{edu.degree}</CardTitle>
                    <div className="text-primary font-medium mb-1">{edu.institution}</div>
                    <div className="text-muted-foreground text-sm mb-2">{edu.location}</div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <Calendar className="h-4 w-4" />
                      {edu.period}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-primary">{edu.cgpa}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{edu.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-serif text-xl text-center text-foreground">Relevant Coursework</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-3">
              {relevantCourses.map((course, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-muted-foreground">{course}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
