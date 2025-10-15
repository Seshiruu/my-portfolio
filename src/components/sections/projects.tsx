'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Container } from '@/components/ui/container';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce platform with real-time inventory management, payment integration, and admin dashboard.',
    image: '/projects/project-1.jpg',
    category: 'web',
    technologies: ['Next.js', 'TypeScript', 'Stripe', 'Prisma'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 2,
    title: 'Design System',
    description: 'A comprehensive design system library with reusable components, tokens, and documentation for enterprise applications.',
    image: '/projects/project-2.jpg',
    category: 'ui',
    technologies: ['React', 'Storybook', 'Tailwind', 'Figma'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 3,
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team features.',
    image: '/projects/project-3.jpg',
    category: 'web',
    technologies: ['React', 'Firebase', 'DnD Kit', 'Zustand'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 4,
    title: 'Open Source CLI Tool',
    description: 'A developer productivity CLI tool for scaffolding projects with best practices and customizable templates.',
    image: '/projects/project-4.jpg',
    category: 'opensource',
    technologies: ['Node.js', 'TypeScript', 'Commander', 'Inquirer'],
    liveUrl: 'https://npmjs.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 5,
    title: 'Portfolio Template',
    description: 'A beautiful, customizable portfolio template for developers and designers built with modern web technologies.',
    image: '/projects/project-5.jpg',
    category: 'opensource',
    technologies: ['Next.js', 'Framer Motion', 'shadcn/ui'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
  {
    id: 6,
    title: 'Dashboard UI Kit',
    description: 'A premium dashboard UI kit with 100+ components, charts, and templates for building admin interfaces.',
    image: '/projects/project-6.jpg',
    category: 'ui',
    technologies: ['React', 'Recharts', 'Radix UI', 'CSS Modules'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com',
  },
];

const categories = [
  { value: 'all', label: 'All Projects' },
  { value: 'web', label: 'Web Apps' },
  { value: 'ui', label: 'UI Design' },
  { value: 'opensource', label: 'Open Source' },
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="scroll-mt-16 bg-muted/30 py-20 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Featured Projects
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            A selection of my recent work showcasing various skills and technologies
          </p>
        </motion.div>

        <Tabs defaultValue="all" className="w-full" onValueChange={setActiveCategory}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <TabsList className="mb-8 grid w-full max-w-md mx-auto grid-cols-4">
              {categories.map((category) => (
                <TabsTrigger key={category.value} value={category.value}>
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </motion.div>

          {categories.map((category) => (
            <TabsContent key={category.value} value={category.value}>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="group h-full overflow-hidden transition-all hover:shadow-lg">
                      <div className="relative aspect-video overflow-hidden bg-muted">
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5">
                          <span className="text-4xl font-bold text-muted-foreground/20">
                            {project.title.charAt(0)}
                          </span>
                        </div>
                        <motion.div
                          className="absolute inset-0 bg-black/60 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                          initial={false}
                        >
                          <Button size="sm" variant="secondary" asChild>
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Live
                            </a>
                          </Button>
                          <Button size="sm" variant="secondary" asChild>
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                              <Github className="mr-2 h-4 w-4" />
                              Code
                            </a>
                          </Button>
                        </motion.div>
                      </div>
                      <CardHeader>
                        <CardTitle className="line-clamp-1">{project.title}</CardTitle>
                        <CardDescription className="line-clamp-2">
                          {project.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Container>
    </section>
  );
}
