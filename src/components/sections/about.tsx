'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const skills = [
  'React', 'Next.js', 'TypeScript', 'JavaScript',
  'Tailwind CSS', 'CSS/SCSS', 'Framer Motion',
  'Node.js', 'Git', 'Figma', 'Responsive Design', 'Accessibility'
];

const techStack = {
  'Frontend': ['React', 'Next.js', 'Vue.js', 'TypeScript'],
  'Styling': ['Tailwind CSS', 'CSS Modules', 'Styled Components'],
  'Tools': ['Git', 'VS Code', 'Figma', 'Vercel'],
  'Other': ['Node.js', 'REST APIs', 'GraphQL', 'Testing'],
};

export function About() {
  return (
    <section id="about" className="scroll-mt-16 py-20 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            About Me
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Learn more about my background, skills, and what drives me
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Bio Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full">
              <CardContent className="p-8">
                <div className="mb-6 flex items-center gap-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Avatar className="h-20 w-20 border-2 border-primary/20">
                      <AvatarImage src="/avatar.jpg" alt="Your Name" />
                      <AvatarFallback className="text-2xl">YN</AvatarFallback>
                    </Avatar>
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold">Your Name</h3>
                    <p className="text-muted-foreground">Frontend Developer</p>
                  </div>
                </div>

                <div className="space-y-4 text-muted-foreground">
                  <p>
                    I'm a passionate frontend developer with a keen eye for design and user experience.
                    With over X years of experience, I specialize in building modern, responsive web
                    applications that delight users.
                  </p>
                  <p>
                    My journey in web development started with a curiosity about how things work on the
                    internet, and it has evolved into a fulfilling career where I get to combine creativity
                    with technical problem-solving every day.
                  </p>
                  <p>
                    When I'm not coding, you can find me exploring new design trends, contributing to
                    open-source projects, or learning about the latest web technologies.
                  </p>
                </div>

                <div className="mt-6">
                  <h4 className="mb-3 font-semibold">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <Badge variant="secondary" className="text-sm">
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Tech Stack Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <Card>
              <CardContent className="p-8">
                <h3 className="mb-6 text-xl font-bold">Tech Stack</h3>
                <div className="space-y-6">
                  {Object.entries(techStack).map(([category, technologies], index) => (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <h4 className="mb-3 text-sm font-semibold text-muted-foreground">
                        {category}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {technologies.map((tech) => (
                          <Badge key={tech} variant="outline">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-primary/5 to-background">
              <CardContent className="p-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Experience</span>
                    <span className="text-2xl font-bold">X+ Years</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Projects Completed</span>
                    <span className="text-2xl font-bold">XX+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Happy Clients</span>
                    <span className="text-2xl font-bold">XX+</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
