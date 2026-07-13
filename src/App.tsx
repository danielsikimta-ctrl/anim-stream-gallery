import { useState, useCallback } from "react";
import { Toaster } from "sonner";
import Dashboard from "./components/Dashboard";
import Studio from "./components/Studio";
import MockRenderModal from "./components/MockRenderModal";

export type Project = {
  id: string;
  name: string;
  template: string;
  duration: number;
  createdAt: Date;
};

export default function App() {
  const [view, setView] = useState<"dashboard" | "studio">("dashboard");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [showRender, setShowRender] = useState(false);

  const handleNewProject = useCallback((template: string) => {
    const project: Project = {
      id: crypto.randomUUID(),
      name: `Untitled ${template}`,
      template,
      duration: 15,
      createdAt: new Date(),
    };
    setActiveProject(project);
    setView("studio");
  }, []);

  const handleOpenProject = useCallback((project: Project) => {
    setActiveProject(project);
    setView("studio");
  }, []);

  const handleBackToDashboard = useCallback(() => {
    setView("dashboard");
    setActiveProject(null);
  }, []);

  const handleStartRender = useCallback(() => {
    setShowRender(true);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {view === "dashboard" ? (
        <Dashboard onNewProject={handleNewProject} onOpenProject={handleOpenProject} />
      ) : (
        activeProject && (
          <Studio
            project={activeProject}
            onBack={handleBackToDashboard}
            onStartRender={handleStartRender}
          />
        )
      )}
      {showRender && (
        <MockRenderModal
          open={showRender}
          onClose={() => setShowRender(false)}
          projectName={activeProject?.name ?? "Project"}
        />
      )}
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "oklch(0.055 0.015 265 / 0.95)",
            border: "1px solid oklch(0.2 0.01 265 / 0.5)",
            color: "oklch(0.96 0.01 265)",
            backdropFilter: "blur(20px)",
          },
        }}
      />
    </div>
  );
}