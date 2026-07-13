import { useState } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Plus,
  Clock,
  Users,
  Star,
  CaretRight,
  VideoCamera,
  Layout,
  TextT,
  Megaphone,
  Rocket,
  ChartBar,
  ArrowsClockwise,
  MagnifyingGlass,
  House,
  Cube,
  Gear,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Project } from "@/App";

const GRADIENT_BG = "bg-gradient-to-br from-[#0a0a1a] via-[#0f0a2a] to-[#0a0a1a]";

const TEMPLATES = [
  {
    id: "promo",
    name: "Promo Video",
    icon: Megaphone,
    desc: "Product launches & promos",
    color: "from-violet-500/30 to-fuchsia-500/20",
    preview: "bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10",
  },
  {
    id: "social",
    name: "Social Story",
    icon: Users,
    desc: "Instagram, TikTok & Reels",
    color: "from-cyan-500/30 to-blue-500/20",
    preview: "bg-gradient-to-br from-cyan-500/10 to-blue-500/10",
  },
  {
    id: "typography",
    name: "Typography",
    icon: TextT,
    desc: "Kinetic text animations",
    color: "from-amber-500/30 to-orange-500/20",
    preview: "bg-gradient-to-br from-amber-500/10 to-orange-500/10",
  },
  {
    id: "explainer",
    name: "Explainer",
    icon: ChartBar,
    desc: "Animated infographics",
    color: "from-emerald-500/30 to-teal-500/20",
    preview: "bg-gradient-to-br from-emerald-500/10 to-teal-500/10",
  },
];

const RECENT_PROJECTS: Project[] = [
  { id: "1", name: "Summer Launch Promo", template: "Promo Video", duration: 30, createdAt: new Date() },
  { id: "2", name: "Product Teaser 15s", template: "Social Story", duration: 15, createdAt: new Date() },
  { id: "3", name: "Brand Intro", template: "Typography", duration: 10, createdAt: new Date() },
];

export default function Dashboard({
  onNewProject,
  onOpenProject,
}: {
  onNewProject: (template: string) => void;
  onOpenProject: (project: Project) => void;
}) {
  const [search, setSearch] = useState("");

  return (
    <div className={`min-h-screen ${GRADIENT_BG}`}>
      {/* Top Bar */}
      <header className="sticky top-0 z-50 glass-panel border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
              <Play weight="fill" className="size-5 text-white" />
            </div>
            <span className="font-semibold text-lg tracking-tight">AnimateFlow</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <MagnifyingGlass className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Search templates, projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-9 bg-muted/50 border-border/50 text-sm"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon-sm" className="text-muted-foreground">
              <Gear className="size-4" />
            </Button>
            <Button
              onClick={() => onNewProject("Promo Video")}
              className="bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white border-0 shadow-lg shadow-violet-500/20"
            >
              <Plus className="size-4" weight="bold" />
              <span className="hidden sm:inline">New Project</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl border border-border/50 p-8 sm:p-12">
          <div className="absolute inset-0 animate-grid opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/5 via-transparent to-cyan-500/5" />
          <div className="relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                Bring Your Vision to{" "}
                <span className="text-gradient">Motion</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
                Create stunning animated videos with AI-powered tools. Drag, drop, and animate — no design skills needed.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  size="lg"
                  onClick={() => onNewProject("Promo Video")}
                  className="bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white border-0 shadow-lg shadow-violet-500/25 text-base px-8"
                >
                  <Rocket className="size-5" weight="fill" />
                  Start Creating
                </Button>
                <Button size="lg" variant="outline" className="border-border/50 text-base px-8">
                  <Play className="size-5" />
                  Watch Demo
                </Button>
              </div>
            </motion.div>
          </div>
          {/* Floating decorative elements */}
          <div className="absolute top-12 right-12 hidden lg:block">
            <div className="size-32 rounded-full bg-violet-500/10 blur-3xl" />
          </div>
          <div className="absolute bottom-8 right-24 hidden lg:block">
            <div className="size-24 rounded-full bg-cyan-500/10 blur-2xl" />
          </div>
        </section>

        {/* Templates Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-tight">Start with a Template</h2>
            <Button variant="ghost" size="sm" className="text-muted-foreground gap-1">
              View All <CaretRight className="size-3" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TEMPLATES.map((template, i) => {
              const Icon = template.icon;
              return (
                <motion.button
                  key={template.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  onClick={() => onNewProject(template.name)}
                  className="group relative overflow-hidden rounded-2xl border border-border/50 glass-panel p-6 text-left hover:border-violet-500/30 transition-all duration-300 hover:glow-purple"
                >
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${template.preview}`} />
                  <div className="relative z-10">
                    <div className={`size-12 rounded-xl bg-gradient-to-br ${template.color} flex items-center justify-center mb-4`}>
                      <Icon className="size-6 text-white" weight="fill" />
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{template.name}</h3>
                    <p className="text-sm text-muted-foreground">{template.desc}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Recent Projects */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold tracking-tight">Recent Projects</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {RECENT_PROJECTS.map((project, i) => (
              <motion.button
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                onClick={() => onOpenProject(project)}
                className="group relative overflow-hidden rounded-2xl border border-border/50 glass-panel p-5 text-left hover:border-cyan-500/30 transition-all duration-300 hover:glow-cyan"
              >
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center">
                    <VideoCamera className="size-6 text-cyan-400" weight="fill" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{project.name}</h3>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Layout className="size-3" /> {project.template}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="size-3" /> {project.duration}s
                      </span>
                    </div>
                  </div>
                  <CaretRight className="size-4 text-muted-foreground group-hover:text-cyan-400 transition-colors" />
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Bottom Navigation (mobile) */}
        <nav className="fixed bottom-0 left-0 right-0 sm:hidden glass-panel border-t border-border/50 z-50">
          <div className="flex items-center justify-around h-16 px-4">
            {[
              { icon: House, label: "Home", active: true },
              { icon: Cube, label: "Templates", active: false },
              { icon: Star, label: "Favorites", active: false },
              { icon: Gear, label: "Settings", active: false },
            ].map(({ icon: Icon, label, active }) => (
              <button
                key={label}
                className={`flex flex-col items-center gap-0.5 text-xs transition-colors ${
                  active ? "text-violet-400" : "text-muted-foreground"
                }`}
              >
                <Icon className="size-5" weight={active ? "fill" : "regular"} />
                {label}
              </button>
            ))}
          </div>
        </nav>
      </main>
    </div>
  );
}