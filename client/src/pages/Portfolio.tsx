import { motion } from "framer-motion";
import { useProjects } from "@/hooks/use-projects";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";

export default function Portfolio() {
  const { data: projects, isLoading } = useProjects();

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Navbar />
      
      <div className="pt-32 pb-24 px-4 container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            أعمـــــال مختَــــارة
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-xl max-w-2xl mx-auto"
          >
            أكثر من ٥٠ مشروع مع علامات تجارية رائدة
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-8">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-80 rounded-2xl overflow-hidden">
                <Skeleton className="w-full h-full bg-card" />
              </div>
            ))
          ) : (
            projects?.map((project, index) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={project.id}
                className="group relative bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="p-8 lg:p-12 flex flex-col justify-center order-2 lg:order-1">
                    <span className="text-primary text-sm font-medium mb-2">{project.category}</span>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">{project.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">{project.description}</p>
                    {project.client && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>العميل:</span>
                        <span className="text-foreground font-medium">{project.client}</span>
                      </div>
                    )}
                  </div>
                  <div className="relative h-64 lg:h-80 overflow-hidden order-1 lg:order-2">
                    <img 
                      src={project.imageUrl} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
