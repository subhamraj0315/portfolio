import { Card, CardContent } from "@/components/ui/card"

export function About() {
  return (
    <section id="about" className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="font-serif font-bold text-3xl md:text-4xl text-center mb-12 text-foreground">About Me</h2>

        <Card className="mb-8">
          <CardContent className="p-8">
            <p className="text-lg leading-relaxed text-muted-foreground mb-6">
              I'm a B.Tech student in Computer Science (AI & ML) with hands-on experience in Android and web
              development. My journey in technology has been driven by a passion for creating innovative solutions that
              make a real impact.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground mb-6">
              Skilled in Java, Python, and full-stack technologies, I have a strong foundation in problem-solving,
              responsive design, and agile practices. I enjoy integrating front-end and back-end systems, building
              user-friendly interfaces, and collaborating in team environments.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm passionate about learning emerging technologies and delivering efficient, scalable solutions.
              Currently exploring the intersection of AI/ML and web development to create intelligent applications.
            </p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-primary mb-2">3+</div>
              <div className="text-muted-foreground">Years Learning</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-primary mb-2">10+</div>
              <div className="text-muted-foreground">Technologies</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-primary mb-2">5+</div>
              <div className="text-muted-foreground">Projects Built</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
