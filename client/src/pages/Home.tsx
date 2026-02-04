import { motion } from "framer-motion";
import { ArrowLeft, Play, Star, Zap, Layout, Monitor } from "lucide-react";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/ContactForm";
import { useServices } from "@/hooks/use-services";
import { useProjects } from "@/hooks/use-projects";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

// Icons map for services since we store strings in DB
const iconMap: Record<string, any> = {
  "strategy": Star,
  "creative": Zap,
  "marketing": Layout,
  "digital": Monitor
};

export default function Home() {
  const { data: services, isLoading: servicesLoading } = useServices();
  const { data: projects, isLoading: projectsLoading } = useProjects();

  const featuredProjects = projects?.filter(p => p.isFeatured).slice(0, 3);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-4">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />

        <div className="container mx-auto relative z-10 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto space-y-8"
          >
            <motion.div variants={fadeInUp} className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
              <span className="text-primary font-medium text-sm">وكالة إبداعية سعودية رائدة 🇸🇦</span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tighter">
              نصنع <span className="text-gradient-primary">المستقبل</span> <br />
              بأفكار اليوم
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              نحن في هامة نجمع بين الاستراتيجية والإبداع لنبني علامات تجارية تترك أثراً وتبقى في الذاكرة.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link href="/contact">
                <Button className="h-14 px-8 text-lg rounded-full bg-white text-black hover:bg-white/90 font-bold w-full sm:w-auto">
                  ابدأ مشروعك معنا
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button variant="outline" className="h-14 px-8 text-lg rounded-full border-white/20 hover:bg-white/10 font-bold w-full sm:w-auto">
                  شاهد أعمالنا
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 2, duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-current rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white/5 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative rounded-2xl overflow-hidden shadow-2xl"
              >
                {/* Abstract tech/creative agency image */}
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                  alt="Team meeting" 
                  className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                
                <div className="absolute bottom-8 right-8 left-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                      <Play className="w-6 h-6 text-white ml-1 fill-white" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg">قصة هامة</p>
                      <p className="text-white/60 text-sm">شاهد كيف نعمل</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold">
                رؤية تتجاوز <br />
                <span className="text-primary">التوقعات</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                تأسست "هامة" لتكون الشريك الاستراتيجي للعلامات التجارية الطموحة. نؤمن أن الإبداع ليس مجرد جماليات، بل هو أداة لحل المشكلات وتحقيق النمو.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                فريقنا يجمع بين الخبرة المحلية والمعايير العالمية، لنقدم حلولاً تناسب السوق السعودي وتنافس عالمياً.
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div>
                  <h3 className="text-4xl font-bold text-white mb-2">+50</h3>
                  <p className="text-muted-foreground">مشروع مكتمل</p>
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-white mb-2">100%</h3>
                  <p className="text-muted-foreground">رضا العملاء</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">خدماتنا</h2>
            <p className="text-muted-foreground text-lg">نقدم حلولاً متكاملة تغطي كافة جوانب احتياجات علامتك التجارية</p>
          </div>

          {servicesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-64 rounded-2xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services?.map((service, index) => {
                const Icon = iconMap[service.icon] || Star;
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group glass-card p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 border-white/5 hover:border-primary/30"
                  >
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">أحدث أعمالنا</h2>
              <p className="text-muted-foreground text-lg">مختارات من مشاريعنا المميزة</p>
            </div>
            <Link href="/portfolio">
              <Button variant="link" className="text-primary text-lg hidden md:flex items-center gap-2 hover:no-underline hover:opacity-80">
                عرض كل الأعمال
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects?.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] cursor-pointer"
              >
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-primary text-sm font-bold tracking-widest uppercase mb-2">{project.category}</span>
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-white/80 line-clamp-2">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/portfolio">
              <Button className="w-full" variant="outline">عرض كل الأعمال</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto glass-card rounded-3xl p-8 md:p-16 border border-white/10">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">هل لديك مشروع؟</h2>
              <p className="text-muted-foreground text-lg">دعنا نحول فكرتك إلى واقع ملموس. املأ النموذج وسنتواصل معك قريباً.</p>
            </div>
            
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
