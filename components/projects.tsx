import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const projects = [
  {
    title: "AI Study Planner",
    description:
      "An AI-powered system that generates personalized weekly schedules using Llama-3 (Groq API). It features algorithmic time-distribution logic to balance workloads and reduce subject conflicts.",
    tech: ["Python", "Flask", "Llama-3", "Groq API"],
    github: "https://github.com/Riyarathore12/Strudy-Planner",
    image: "/ai.png", 
    accentColor: "from-purple-500 to-blue-500",
    glowColor: "shadow-purple-500/20",
    borderColor: "border-purple-500/40",
  },
  {
    title: "College Cab Management System",
    description:
      "A multi-role full-stack platform supporting 100+ users. Features secure RBAC authentication and optimized SQL schemas that reduced response latency by 35% for daily booking workflows.",
    tech: ["Flask", "Python", "SQL", "JavaScript"],
    image: "/image.png",
    github : "https://github.com/Riyarathore12/Collage--Cab-",
    accentColor: "from-amber-500 to-orange-500",
    glowColor: "shadow-amber-500/20",
    borderColor: "border-amber-500/40",
  },
  {
    title: "Universal Dashboard",
    description:
      "A centralized analytics dashboard with a mobile-first responsive interface. Built with RESTful APIs handling 200+ daily requests and asynchronous data fetching for real-time trend analysis.",
    tech: ["Flask", "Pandas", "NumPy", "REST API"],
    github : "https://github.com/Riyarathore12/universal-dashboard",
    image: "/Screenshot 2026-02-14 171830.png",
    accentColor: "from-emerald-500 to-cyan-500",
    glowColor: "shadow-emerald-500/20",
    borderColor: "border-emerald-500/40",
  },
]

export function Projects() {
  return (
    <section id="projects" className="px-4 py-32 bg-[#030712] text-white border-b border-slate-800 relative overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="space-y-12">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500">
              Technical Projects
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl">
              Solutions developed during my Integrated M.Tech at VIT Bhopal, focusing on Full-Stack development and Data Science[cite: 7, 9].
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card
  key={project.title}
  className="bg-card/50 border-2 border-border backdrop-blur-xl overflow-hidden group hover:shadow-[0_0_30px_-10px_rgba(0,0,0,0.3)] hover:shadow-primary/20 transition-all duration-500 hover:-translate-y-3 flex flex-col"
>
                <div className="aspect-video overflow-hidden bg-slate-900 relative">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.accentColor} opacity-0 group-hover:opacity-30 transition-opacity duration-300 z-10`} />
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  />
                </div>
                
                <CardHeader className="flex-grow p-6">
                  <div className="flex justify-between items-start mb-4">
                    <CardTitle className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </CardTitle>
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-300 hover:text-white transition-all"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5-1 1-1.35 2.24-1 3.5 0 3.5 3 5.5 6 5.5-.61 1.19-.85 2.55-.8 3.87V22" /></svg>
                    </a>
                  </div>
                  <CardDescription className="text-slate-400 text-sm leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-6 pt-0">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest bg-slate-800/80 text-blue-400 rounded border border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}