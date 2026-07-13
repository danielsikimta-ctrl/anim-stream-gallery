import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Play,
  Pause,
  Stop,
  SkipBack,
  SkipForward,
  Selection,
  HandGrabbing,
  TextT,
  Square,
  Crop,
  Download,
  ArrowCounterClockwise,
  ArrowClockwise,
  Plus,
  Trash,
  Eye,
  EyeSlash,
  Lock,
  LockOpen,
  Copy,
  Scissors,
  WaveTriangle,
  MusicNote,
  Image,
  Shapes,
  FilmStrip,
  DotsThreeVertical,
  Clock,
  Export,
  CaretDoubleLeft,
  CaretDoubleRight,
  CaretDown,
  Sliders,
} from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import type { Project } from "@/App";

type Tool = "select" | "hand" | "text" | "shape" | "crop";
type Layer = {
  id: string;
  name: string;
  type: "video" | "text" | "shape" | "audio" | "image";
  visible: boolean;
  locked: boolean;
  startFrame: number;
  endFrame: number;
  color: string;
};

const INITIAL_LAYERS: Layer[] = [
  { id: "bg", name: "Background", type: "video", visible: true, locked: false, startFrame: 0, endFrame: 450, color: "from-violet-500/20 to-cyan-500/10" },
  { id: "title", name: "Title Text", type: "text", visible: true, locked: false, startFrame: 10, endFrame: 200, color: "from-amber-500/20 to-orange-500/10" },
  { id: "logo", name: "Logo", type: "image", visible: true, locked: false, startFrame: 0, endFrame: 450, color: "from-cyan-500/20 to-blue-500/10" },
  { id: "subtitle", name: "Subtitle", type: "text", visible: false, locked: false, startFrame: 30, endFrame: 190, color: "from-emerald-500/20 to-teal-500/10" },
  { id: "bgm", name: "Background Music", type: "audio", visible: true, locked: false, startFrame: 0, endFrame: 450, color: "from-pink-500/20 to-rose-500/10" },
];

const TOOLS: { id: Tool; icon: React.ElementType; label: string }[] = [
  { id: "select", icon: Selection, label: "Select" },
  { id: "hand", icon: HandGrabbing, label: "Hand" },
  { id: "text", icon: TextT, label: "Text" },
  { id: "shape", icon: Square, label: "Shape" },
  { id: "crop", icon: Crop, label: "Crop" },
];

const LAYER_ICONS: Record<Layer["type"], React.ElementType> = {
  video: FilmStrip,
  text: TextT,
  shape: Shapes,
  audio: WaveTriangle,
  image: Image,
};

export default function Studio({
  project,
  onBack,
  onStartRender,
}: {
  project: Project;
  onBack: () => void;
  onStartRender: () => void;
}) {
  const [activeTool, setActiveTool] = useState<Tool>("select");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [layers, setLayers] = useState<Layer[]>(INITIAL_LAYERS);
  const [selectedLayer, setSelectedLayer] = useState<string | null>(null);
  const [zoom, setZoom] = useState(100);
  const totalFrames = 450;

  const toggleLayerVisibility = useCallback((id: string) => {
    setLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, visible: !l.visible } : l))
    );
  }, []);

  const toggleLayerLock = useCallback((id: string) => {
    setLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, locked: !l.locked } : l))
    );
  }, []);

  const deleteLayer = useCallback((id: string) => {
    setLayers((prev) => prev.filter((l) => l.id !== id));
    if (selectedLayer === id) setSelectedLayer(null);
    toast.success("Layer deleted");
  }, [selectedLayer]);

  const duplicateLayer = useCallback((id: string) => {
    const layer = layers.find((l) => l.id === id);
    if (!layer) return;
    const newLayer: Layer = {
      ...layer,
      id: `${layer.id}-copy-${Date.now()}`,
      name: `${layer.name} (Copy)`,
    };
    setLayers((prev) => [...prev, newLayer]);
    toast.success("Layer duplicated");
  }, [layers]);

  const addLayer = useCallback(() => {
    const newLayer: Layer = {
      id: `layer-${Date.now()}`,
      name: `Layer ${layers.length + 1}`,
      type: "text",
      visible: true,
      locked: false,
      startFrame: 0,
      endFrame: 150,
      color: "from-violet-500/20 to-cyan-500/10",
    };
    setLayers((prev) => [...prev, newLayer]);
    setSelectedLayer(newLayer.id);
    toast.success("New layer added");
  }, [layers]);

  const togglePlayback = useCallback(() => {
    setIsPlaying((p) => !p);
  }, []);

  // Frame progression during playback
  if (isPlaying && currentFrame < totalFrames) {
    setTimeout(() => setCurrentFrame((f) => Math.min(f + 1, totalFrames)), 33);
  } else if (isPlaying && currentFrame >= totalFrames) {
    setIsPlaying(false);
  }

  const formatTime = (frame: number) => {
    const secs = Math.floor(frame / 30);
    const mins = Math.floor(secs / 60);
    const remainSecs = secs % 60;
    const frames = frame % 30;
    return `${mins}:${remainSecs.toString().padStart(2, "0")}.${frames.toString().padStart(2, "0")}`;
  };

  const selectedLayerData = layers.find((l) => l.id === selectedLayer);

  return (
    <div className="h-screen flex flex-col bg-[#0a0a1a]">
      {/* Top Toolbar */}
      <header className="shrink-0 glass-panel border-b border-border/50 px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onBack}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
          </Button>
          <div className="h-5 w-px bg-border/50" />
          <div className="flex items-center gap-1.5">
            <div className="size-7 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
              <Play weight="fill" className="size-3.5 text-white" />
            </div>
            <span className="font-semibold text-sm">{project.name}</span>
          </div>
          <span className="hidden sm:inline text-xs text-muted-foreground ml-1">
            · {project.template}
          </span>
        </div>

        <div className="hidden md:flex items-center gap-1 bg-muted/50 rounded-lg p-1">
          {TOOLS.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTool(id)}
              className={`p-2 rounded-md transition-all text-xs ${
                activeTool === id
                  ? "bg-violet-500/20 text-violet-300 shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              title={label}
            >
              <Icon className="size-4" />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon-sm"
            className="hidden sm:flex text-muted-foreground"
            onClick={() => toast.success("Undo")}
          >
            <ArrowCounterClockwise className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="hidden sm:flex text-muted-foreground"
            onClick={() => toast.success("Redo")}
          >
            <ArrowClockwise className="size-4" />
          </Button>
          <div className="h-5 w-px bg-border/50 hidden sm:block" />
          <Button
            onClick={onStartRender}
            className="bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white border-0 shadow-lg shadow-violet-500/20 text-xs h-8 px-4"
          >
            <Export className="size-3.5" weight="bold" />
            Export
          </Button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Layers */}
        <aside className="w-56 shrink-0 border-r border-border/50 flex flex-col bg-background/50">
          <div className="flex items-center justify-between px-3 h-10 border-b border-border/50">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Layers</span>
            <Button variant="ghost" size="icon-sm" onClick={addLayer} className="text-muted-foreground">
              <Plus className="size-3.5" />
            </Button>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {layers.map((layer) => {
                const Icon = LAYER_ICONS[layer.type];
                return (
                  <motion.div
                    key={layer.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`group flex items-center gap-2 px-2.5 py-2 rounded-lg cursor-pointer transition-all text-xs ${
                      selectedLayer === layer.id
                        ? "bg-violet-500/15 border border-violet-500/30"
                        : "hover:bg-muted/50 border border-transparent"
                    } ${layer.locked ? "opacity-60" : ""}`}
                    onClick={() => setSelectedLayer(layer.id)}
                  >
                    <div className={`size-7 rounded-md bg-gradient-to-br ${layer.color} flex items-center justify-center`}>
                      <Icon className="size-3.5 text-white" weight="fill" />
                    </div>
                    <span className="flex-1 truncate font-medium">{layer.name}</span>
                    <div className="hidden group-hover:flex items-center gap-0.5">
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleLayerVisibility(layer.id); }}
                        className="p-1 rounded hover:bg-muted"
                      >
                        {layer.visible ? <Eye className="size-3" /> : <EyeSlash className="size-3 text-muted-foreground" />}
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleLayerLock(layer.id); }}
                        className="p-1 rounded hover:bg-muted"
                      >
                        {layer.locked ? <Lock className="size-3" /> : <LockOpen className="size-3 text-muted-foreground" />}
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); duplicateLayer(layer.id); }}
                        className="p-1 rounded hover:bg-muted"
                      >
                        <Copy className="size-3" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteLayer(layer.id); }}
                        className="p-1 rounded hover:bg-muted text-red-400"
                      >
                        <Trash className="size-3" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </ScrollArea>
        </aside>

        {/* Center - Canvas */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Canvas Area */}
          <div className="flex-1 flex items-center justify-center bg-[radial-gradient(ellipse_at_center,_rgba(139,92,246,0.03),transparent_70%)]">
            <div className="relative">
              {/* Canvas Preview */}
              <motion.div
                className="relative overflow-hidden rounded-2xl border border-border/50 shadow-2xl"
                style={{
                  width: 640,
                  height: 360,
                  background: "linear-gradient(135deg, #0f0a2a, #1a0a3a)",
                }}
              >
                <div className="absolute inset-0 animate-grid opacity-20" />
                {/* Layer previews */}
                {layers
                  .filter((l) => l.visible && !l.locked && currentFrame >= l.startFrame && currentFrame <= l.endFrame)
                  .reverse()
                  .map((layer) => {
                    const Icon = LAYER_ICONS[layer.type];
                    return (
                      <div
                        key={layer.id}
                        className={`absolute inset-0 flex items-center justify-center ${
                          selectedLayer === layer.id ? "ring-2 ring-violet-500/50" : ""
                        }`}
                      >
                        <div className={`size-20 rounded-xl bg-gradient-to-br ${layer.color} flex items-center justify-center`}>
                          <Icon className="size-8 text-white/60" weight="fill" />
                        </div>
                      </div>
                    );
                  })}
                {/* Center play button when stopped */}
                {!isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="size-16 rounded-full bg-violet-500/20 backdrop-blur-sm flex items-center justify-center border border-violet-500/30">
                      <Play weight="fill" className="size-7 text-violet-300 ml-1" />
                    </div>
                  </div>
                )}
                {/* Frame counter overlay */}
                <div className="absolute top-3 left-3 glass-panel rounded-lg px-2.5 py-1 text-[10px] font-mono text-muted-foreground">
                  {formatTime(currentFrame)}
                </div>
                {/* Zoom badge */}
                <div className="absolute top-3 right-3 glass-panel rounded-lg px-2.5 py-1 text-[10px] font-mono text-muted-foreground">
                  {zoom}%
                </div>
                {/* Aspect ratio badge */}
                <div className="absolute bottom-3 left-3 glass-panel rounded-lg px-2.5 py-1 text-[10px] font-mono text-muted-foreground">
                  16:9
                </div>
              </motion.div>
            </div>
          </div>

          {/* Timeline */}
          <div className="shrink-0 border-t border-border/50 bg-background/80">
            {/* Timeline Controls */}
            <div className="flex items-center gap-2 px-4 h-12 border-b border-border/50">
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setCurrentFrame(0)}
                className="text-muted-foreground"
              >
                <SkipBack className="size-3.5" weight="fill" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setCurrentFrame(Math.max(0, currentFrame - 30))}
                className="text-muted-foreground"
              >
                <CaretDoubleLeft className="size-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={togglePlayback}
                className={`${isPlaying ? "text-violet-400" : "text-muted-foreground"} hover:text-foreground`}
              >
                {isPlaying ? <Pause className="size-4" weight="fill" /> : <Play className="size-4" weight="fill" />}
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setCurrentFrame(Math.min(totalFrames, currentFrame + 30))}
                className="text-muted-foreground"
              >
                <CaretDoubleRight className="size-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => { setCurrentFrame(totalFrames); setIsPlaying(false); }}
                className="text-muted-foreground"
              >
                <SkipForward className="size-3.5" weight="fill" />
              </Button>
              <div className="h-4 w-px bg-border/50 mx-1" />
              <span className="text-[10px] font-mono text-muted-foreground w-16">
                {formatTime(currentFrame)} / {formatTime(totalFrames)}
              </span>
              <div className="flex-1" />
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setZoom((z) => Math.max(25, z - 25))}
                className="text-muted-foreground text-[10px]"
              >
                -
              </Button>
              <span className="text-[10px] font-mono text-muted-foreground w-8 text-center">{zoom}%</span>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setZoom((z) => Math.min(200, z + 25))}
                className="text-muted-foreground text-[10px]"
              >
                +
              </Button>
              <div className="h-4 w-px bg-border/50 mx-1" />
              <Button
                variant="ghost"
                size="icon-sm"
                className="text-muted-foreground"
                onClick={() => toast.success("Snap toggled")}
              >
                <Sliders className="size-3.5" />
              </Button>
            </div>

            {/* Timeline Ruler */}
            <div className="relative h-8 overflow-hidden">
              <div className="absolute inset-0 flex items-end px-4">
                {Array.from({ length: Math.ceil(totalFrames / 60) }).map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 flex items-end"
                    style={{ minWidth: 60 * (zoom / 100) }}
                  >
                    <span className="text-[9px] font-mono text-muted-foreground/50 pb-1">
                      {Math.floor(i / 2)}:{((i * 2) % 60).toString().padStart(2, "0")}
                    </span>
                    <div className="flex-1 h-px bg-border/30 ml-1" />
                  </div>
                ))}
              </div>
              {/* Playhead */}
              <motion.div
                className="absolute top-0 bottom-0 w-0.5 bg-violet-500 z-10"
                style={{ left: `${(currentFrame / totalFrames) * 100}%` }}
                layout
              >
                <div className="w-2.5 h-2.5 rounded-full bg-violet-500 -ml-[4.5px] -mt-[1px]" />
              </motion.div>
            </div>

            {/* Layer Tracks */}
            <div className="h-24 overflow-y-auto border-t border-border/30">
              {layers.map((layer) => {
                const startPct = (layer.startFrame / totalFrames) * 100;
                const endPct = (layer.endFrame / totalFrames) * 100;
                const Icon = LAYER_ICONS[layer.type];
                return (
                  <div
                    key={layer.id}
                    className={`h-6 flex items-center border-b border-border/20 text-[10px] ${
                      selectedLayer === layer.id ? "bg-violet-500/10" : ""
                    }`}
                    onClick={() => setSelectedLayer(layer.id)}
                  >
                    <div className="w-24 shrink-0 flex items-center gap-1 px-2 text-muted-foreground truncate">
                      <Icon className="size-3 shrink-0" />
                      <span className="truncate">{layer.name}</span>
                    </div>
                    <div className="flex-1 relative mx-1 h-full">
                      <motion.div
                        className="absolute top-0.5 bottom-0.5 rounded-full bg-gradient-to-r from-violet-500/40 to-cyan-500/40 border border-violet-500/30 cursor-pointer hover:opacity-80"
                        style={{ left: `${startPct}%`, width: `${endPct - startPct}%` }}
                        whileHover={{ scaleY: 1.2 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Panel - Inspector */}
        <aside className="w-64 shrink-0 border-l border-border/50 flex flex-col bg-background/50">
          <div className="flex items-center justify-between px-3 h-10 border-b border-border/50">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Properties</span>
            <DotsThreeVertical className="size-3.5 text-muted-foreground" />
          </div>
          <ScrollArea className="flex-1">
            {selectedLayerData ? (
              <div className="p-3 space-y-4">
                {/* Layer Info */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground">Name</label>
                  <div className="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-muted/50 border border-border/50">
                    {selectedLayerData.name}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground">Type</label>
                  <div className="text-xs px-2.5 py-1.5 rounded-lg bg-muted/50 border border-border/50 capitalize">
                    {selectedLayerData.type}
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Position */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground">Position</label>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[9px] text-muted-foreground">X</span>
                      <div className="mt-0.5 px-2 py-1 rounded-md bg-muted/50 border border-border/50 text-xs font-mono">320</div>
                    </div>
                    <div>
                      <span className="text-[9px] text-muted-foreground">Y</span>
                      <div className="mt-0.5 px-2 py-1 rounded-md bg-muted/50 border border-border/50 text-xs font-mono">180</div>
                    </div>
                  </div>
                </div>

                {/* Size */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground">Size</label>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[9px] text-muted-foreground">W</span>
                      <div className="mt-0.5 px-2 py-1 rounded-md bg-muted/50 border border-border/50 text-xs font-mono">100</div>
                    </div>
                    <div>
                      <span className="text-[9px] text-muted-foreground">H</span>
                      <div className="mt-0.5 px-2 py-1 rounded-md bg-muted/50 border border-border/50 text-xs font-mono">100</div>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-border/50" />

                {/* Timing */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground">Timing</label>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[9px] text-muted-foreground">Start</span>
                      <div className="mt-0.5 px-2 py-1 rounded-md bg-muted/50 border border-border/50 text-xs font-mono">
                        {formatTime(selectedLayerData.startFrame)}
                      </div>
                    </div>
                    <div>
                      <span className="text-[9px] text-muted-foreground">End</span>
                      <div className="mt-0.5 px-2 py-1 rounded-md bg-muted/50 border border-border/50 text-xs font-mono">
                        {formatTime(selectedLayerData.endFrame)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Opacity */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground">Opacity</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      defaultValue="100"
                      className="flex-1 accent-violet-500 h-1 rounded-full appearance-none bg-muted cursor-pointer"
                    />
                    <span className="text-xs font-mono text-muted-foreground w-8 text-right">100%</span>
                  </div>
                </div>

                {/* Blend Mode */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-wider text-muted-foreground">Blend Mode</label>
                  <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-muted/50 border border-border/50 text-xs cursor-pointer">
                    Normal
                    <CaretDown className="size-3 text-muted-foreground" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-32 text-xs text-muted-foreground">
                Select a layer to inspect
              </div>
            )}
          </ScrollArea>
        </aside>
      </div>
    </div>
  );
}