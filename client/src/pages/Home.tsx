import { motion } from "framer-motion";
import { ArrowUpLeft, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useServices } from "@/hooks/use-services";
import { useProjects } from "@/hooks/use-projects";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function Home() {
  const { data: services, isLoading: servicesLoading } = useServices();
  const { data: projects, isLoading: projectsLoading } = useProjects();

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      <Navbar />

      {/* Hero Section - Hamah Style */}
      <section className="min-h-screen flex flex-col items-center justify-center relative px-4">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.p variants={fadeInUp} className="text-muted-foreground text-lg mb-4">
            وكالــة إبداعيّـــة
          </motion.p>
          
          <motion.h1 
            variants={fadeInUp} 
            className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 tracking-tight"
          >
            أولـــون
          </motion.h1>

          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-8 text-muted-foreground mb-8">
            <span>منذ ٢٠٢٠</span>
            <span className="w-1 h-1 bg-primary rounded-full"></span>
            <span>الإنسان + الآلة</span>
          </motion.div>

          <motion.p 
            variants={fadeInUp} 
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            نُقدّم جيل جديد من الحلول التسويقية والتواصلية. حلٌّ ذكي مبني على بيانات دقيقة، مغلّف بإبداع يخلق أثر.
          </motion.p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
          className="absolute bottom-12 text-muted-foreground"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 text-center"
          >
            خدمـاتنــــا
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-center mb-16 text-lg"
          >
            حلول متكاملة تُسمع صوتك بوضوح
          </motion.p>

          {/* Service Categories */}
          <div className="space-y-16">
            {/* Creative Services */}
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="text-primary">خدمات</span> إبداعية
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ServiceCard 
                  emoji="🪄" 
                  title="حملات إبداعية" 
                  titleEn="Creative Campaign"
                  description="نصمم أفكارًا جريئة تبقى في الذاكرة، نروي قصتك بأسلوب أصيل وملهم."
                />
                <ServiceCard 
                  emoji="🤖" 
                  title="تجارب بالذكاء الاصطناعي" 
                  titleEn="AI-Driven Concept"
                  description="نستشرف المستقبل اليوم، نوظّف الذكاء الاصطناعي لخلق تجارب تفاعلية متقدمة."
                />
                <ServiceCard 
                  emoji="🐦‍🔥" 
                  title="تجارب إبداعيّة" 
                  titleEn="Creative Experiences"
                  description="نحوّل علامتك إلى تجربة حيّة، نبتكر لحظات استثنائية تترك أثرًا عميقًا."
                />
              </div>
            </div>

            {/* Strategy Services */}
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="text-primary">خدمات</span> استراتيجية
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ServiceCard 
                  emoji="✒️" 
                  title="أبحاث السوق" 
                  titleEn="Market Research"
                  description="نفهم جمهورك بعمق، نكشف الفرص الخفية ونقدّم رؤى قابلة للتطبيق."
                />
                <ServiceCard 
                  emoji="✒️" 
                  title="استراتيجية التواصل" 
                  titleEn="Communication Strategy"
                  description="نبني استراتيجيات متينة تُسمع صوتك بوضوح، نضع خطة تواصل شاملة تحقق أهدافك."
                />
                <ServiceCard 
                  emoji="🎲" 
                  title="حملات اختباريّة" 
                  titleEn="A/B Testing"
                  description="نختبر، نتعلّم، نحسّن. نتخذ قرارات مبنية على بيانات حقيقية لا تخمينات."
                />
              </div>
            </div>

            {/* Production Services */}
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="text-primary">خدمات</span> الإنتاج
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ServiceCard 
                  emoji="🎬" 
                  title="الإنتاج السينمائي" 
                  titleEn="Cinematic Production"
                  description="نُحوّل الرؤى إلى واقع بصري ساحر، نصنع محتوى يأسر العيون والقلوب."
                />
                <ServiceCard 
                  emoji="📽️" 
                  title="إنتاج AI" 
                  titleEn="AI Video Production"
                  description="نكسر حدود الإنتاج التقليدي، نستخدم التقنيات المتقدمة لنصنع المستحيل."
                />
              </div>
            </div>

            {/* Performance Services */}
            <div>
              <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <span className="text-primary">خدمات</span> الأداء
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ServiceCard 
                  emoji="🎟️" 
                  title="التحويل والأداء" 
                  titleEn="Conversion"
                  description="نحقق نتائج قابلة للقياس، نحوّل كل ريال إلى عائد واضح ونمو مستدام."
                />
                <ServiceCard 
                  emoji="🎯" 
                  title="استراتيجية الأداء" 
                  titleEn="Performance Strategy"
                  description="نرسم خارطة طريقك الرقمية، نحلل البيانات ونحسّن الأداء بدقة علمية."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Works Section */}
      <section id="works" className="py-24 px-4 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
          >
            أعمـــــال مختَــــارة
          </motion.h2>

          <div className="space-y-8">
            {projectsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-80 rounded-2xl bg-card animate-pulse" />
                ))}
              </div>
            ) : (
              projects?.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-card rounded-2xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <h3 className="text-2xl md:text-3xl font-bold mb-4">{project.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-6">{project.description}</p>
                      {project.client && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>العميل:</span>
                          <span className="text-foreground font-medium">{project.client}</span>
                        </div>
                      )}
                    </div>
                    <div className="relative h-64 lg:h-auto overflow-hidden">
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

          <div className="text-center mt-12">
            <Link href="/portfolio">
              <Button variant="outline" className="rounded-full px-8 h-12 text-lg border-border/50 hover:border-primary/50">
                شوف كل الأعمال
                <ArrowUpLeft className="mr-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-8 text-center"
          >
            /قصتنـا
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed text-center"
          >
            <p>
              تأسست "أولون" كوكالة إبداعية في عام ٢٠٢٠، نُقدّم خدمات متكاملة في بناء الاستراتيجيات التسويقية، وصناعة الحملات والإعلانات الإبداعية، وإنتاج المحتوى الإبداعي، والتسويق الرقمي.
            </p>
            <p>
              رؤيتنا أن نكون شريكًا لتعظيم الصورة الذهنية لعملائنا من خلال حلول تواصلية وتسويقية تخلق رسائل مؤثرة وتلهم الأفعال وتحرك المشاعر لتحقيق مستهدفاتهم.
            </p>
            <p>
              في عام ٢٠٢٥، نعتزم في "أولون" إحداث نقلة نوعية في خدماتنا بتبني حلول الذكاء الاصطناعي على نطاق واسع. هذا التوجه سيعزز مكانتنا كوكالة رائدة في المنطقة، قادرة على تقديم حلول مبتكرة تستشرف المستقبل.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-3 gap-8 mt-16 text-center"
          >
            <div>
              <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">+٥٠</h3>
              <p className="text-muted-foreground">مشروع مكتمل</p>
            </div>
            <div>
              <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">+٣٠</h3>
              <p className="text-muted-foreground">عميل سعيد</p>
            </div>
            <div>
              <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">١٠٠٪</h3>
              <p className="text-muted-foreground">رضا العملاء</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-24 px-4 bg-card/30">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            /عملاؤنا
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground mb-12"
          >
            أكثر من ٣٠ علامة من مختلف القطاعات حققنا معهم نجاحات وقصص ملهمة.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link href="/contact">
              <Button variant="outline" className="h-12 px-8 rounded-full border-border/50 hover:border-primary/50">
                تواصل معنا ↖
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ServiceCard({ emoji, title, titleEn, description }: { 
  emoji: string; 
  title: string; 
  titleEn: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-card/50 border border-border/50 rounded-2xl p-6 hover:border-primary/30 hover:bg-card transition-all duration-300"
    >
      <div className="text-4xl mb-4">{emoji}</div>
      <h4 className="text-xl font-bold mb-1">{title}</h4>
      <p className="text-sm text-primary mb-3">{titleEn}</p>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}
