import { motion } from "framer-motion";
import { ArrowUpLeft, ChevronDown, Cpu, Sparkles, Target, Zap, Brain, BarChart3, Bot, Users, Palette, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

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
  return (
    <div className="min-h-screen bg-background overflow-hidden" dir="rtl">
      <Navbar />

      {/* Hero Section - AI-Focused Design */}
      <section className="min-h-screen flex flex-col items-center justify-center relative px-4">
        {/* AI Grid Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.15),transparent_70%)]" />
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `linear-gradient(rgba(124,58,237,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(124,58,237,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
          {/* Floating AI particles */}
          <motion.div
            animate={{ y: [-20, 20, -20], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-1/4 w-2 h-2 bg-primary rounded-full blur-sm"
          />
          <motion.div
            animate={{ y: [20, -20, 20], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 left-1/4 w-3 h-3 bg-purple-400 rounded-full blur-sm"
          />
          <motion.div
            animate={{ y: [-15, 15, -15], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-blue-400 rounded-full blur-sm"
          />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center max-w-5xl mx-auto relative z-10"
        >
          {/* AI Badge */}
          <motion.div 
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-8"
          >
            <Bot className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">وكالة تسويق بالذكاء الاصطناعي</span>
          </motion.div>

          {/* Logo Name - Arabic Calligraphy Style */}
          <motion.div variants={fadeInUp} className="mb-6">
            <h1 className="text-7xl md:text-[10rem] lg:text-[12rem] font-bold tracking-tighter leading-none arabic-logo">
              <span className="text-gradient-primary">أولـــون</span>
            </h1>
          </motion.div>

          {/* AI Formula */}
          <motion.div 
            variants={fadeInUp} 
            className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mb-10"
          >
            <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-card/50 border border-border/50">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold text-primary">٩٠٪</span>
                <p className="text-sm text-muted-foreground">ذكاء اصطناعي</p>
              </div>
            </div>
            <span className="text-3xl text-muted-foreground">+</span>
            <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-card/50 border border-border/50">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold text-emerald-400">١٠٪</span>
                <p className="text-sm text-muted-foreground">خبراء مختصين</p>
              </div>
            </div>
          </motion.div>

          <motion.p 
            variants={fadeInUp} 
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8"
          >
            أول وكالة تسويق إلكتروني سعودية تعمل بالذكاء الاصطناعي. نجمع بين قوة التقنية وخبرة المختصين لنصنع حملات استثنائية بنتائج مذهلة.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/consultation">
              <Button className="h-14 px-10 text-lg rounded-full bg-gradient-to-r from-primary to-purple-500" data-testid="button-start-project">
                ابدأ مشروعك
                <Zap className="mr-2 h-5 w-5" aria-hidden="true" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button variant="outline" className="h-14 px-10 text-lg rounded-full" data-testid="button-how-we-work">
                كيف نعمل؟
              </Button>
            </a>
          </motion.div>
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

      {/* How We Work Section - AI + Human */}
      <section id="how-it-works" className="py-24 px-4 bg-card/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.1),transparent_50%)]" />
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">/كيف نعمل</h2>
            <p className="text-xl text-muted-foreground">معادلة النجاح: ذكاء اصطناعي متقدم + خبرة بشرية محترفة</p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition-all" />
              <div className="relative bg-card border border-border/50 rounded-3xl p-8 h-full">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center mb-6">
                  <Cpu className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">١. التحليل الذكي</h3>
                <p className="text-muted-foreground leading-relaxed">
                  نظام الذكاء الاصطناعي يحلل السوق والمنافسين وجمهورك المستهدف في دقائق بدل أسابيع. بيانات دقيقة ورؤى عميقة تضمن قرارات صحيحة.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition-all" />
              <div className="relative bg-card border border-border/50 rounded-3xl p-8 h-full">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-6">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">٢. الإبداع المدعوم</h3>
                <p className="text-muted-foreground leading-relaxed">
                  نوظّف أدوات AI المتقدمة لإنتاج محتوى إبداعي عالي الجودة: تصاميم، فيديوهات، ونصوص إعلانية. خبراؤنا يضيفون اللمسة البشرية والهوية السعودية.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition-all" />
              <div className="relative bg-card border border-border/50 rounded-3xl p-8 h-full">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">٣. التنفيذ والتحسين</h3>
                <p className="text-muted-foreground leading-relaxed">
                  نطلق حملاتك ونراقب أداءها بالوقت الفعلي. AI يحسّن تلقائياً والخبراء يتدخلون للقرارات الاستراتيجية. نتائج أفضل بتكلفة أقل.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">/خدماتنا</h2>
            <p className="text-xl text-muted-foreground">حلول تسويقية ذكية تعمل على مدار الساعة</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard 
              icon={<Brain className="w-6 h-6" />}
              title="إدارة الحملات بالـ AI" 
              titleEn="AI Campaign Management"
              description="نظام ذكي يدير حملاتك الإعلانية ٢٤/٧، يحسّن الميزانية ويستهدف الجمهور المثالي تلقائياً."
              gradient="from-primary to-purple-500"
              testId="card-service-campaigns"
            />
            <ServiceCard 
              icon={<Sparkles className="w-6 h-6" />}
              title="المحتوى الإبداعي" 
              titleEn="AI Content Creation"
              description="إنتاج محتوى إبداعي بسرعة فائقة: صور، فيديوهات، نصوص إعلانية مخصصة لجمهورك السعودي."
              gradient="from-blue-500 to-cyan-500"
              testId="card-service-content"
            />
            <ServiceCard 
              icon={<BarChart3 className="w-6 h-6" />}
              title="تحليل البيانات" 
              titleEn="Smart Analytics"
              description="تقارير ذكية ورؤى عميقة عن أداء حملاتك. نفهم الأرقام ونحولها لقرارات تزيد أرباحك."
              gradient="from-emerald-500 to-teal-500"
              testId="card-service-analytics"
            />
            <ServiceCard 
              icon={<Target className="w-6 h-6" />}
              title="الاستهداف الدقيق" 
              titleEn="Precision Targeting"
              description="نوصل إعلانك للشخص الصح في الوقت الصح. AI يحلل السلوك ويستهدف بدقة عالية."
              gradient="from-orange-500 to-amber-500"
              testId="card-service-targeting"
            />
            <ServiceCard 
              icon={<Zap className="w-6 h-6" />}
              title="التحسين التلقائي" 
              titleEn="Auto Optimization"
              description="حملاتك تتحسن كل يوم تلقائياً. النظام يتعلم ويطور بدون ما تحتاج تتدخل."
              gradient="from-pink-500 to-rose-500"
              testId="card-service-optimization"
            />
            <ServiceCard 
              icon={<Palette className="w-6 h-6" />}
              title="تصميم هوية بصرية" 
              titleEn="Visual Identity Design"
              description="نصمم هوية بصرية متكاملة تعكس شخصية علامتك التجارية بأسلوب عصري يجذب جمهورك المستهدف."
              gradient="from-violet-500 to-purple-500"
              testId="card-service-branding"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-4 bg-card/30">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            <div className="space-y-2" data-testid="stat-clients">
              <h3 className="text-4xl md:text-5xl font-bold text-gradient-primary">٩٠٪</h3>
              <p className="text-muted-foreground">أتمتة بالذكاء الاصطناعي</p>
            </div>
            <div className="space-y-2" data-testid="stat-speed">
              <h3 className="text-4xl md:text-5xl font-bold text-gradient-primary">٣×</h3>
              <p className="text-muted-foreground">سرعة التنفيذ</p>
            </div>
            <div className="space-y-2" data-testid="stat-savings">
              <h3 className="text-4xl md:text-5xl font-bold text-gradient-primary">-٤٠٪</h3>
              <p className="text-muted-foreground">توفير بالتكلفة</p>
            </div>
            <div className="space-y-2" data-testid="stat-monitoring">
              <h3 className="text-4xl md:text-5xl font-bold text-gradient-primary">٢٤/٧</h3>
              <p className="text-muted-foreground">مراقبة وتحسين</p>
            </div>
          </motion.div>
        </div>
      </section>


      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-card/30">
        <div className="container mx-auto max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-8 text-center"
          >
            /عن أولون
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed text-center"
          >
            <p>
              <span className="text-foreground font-bold">أولون</span> هي أول وكالة تسويق إلكتروني سعودية تعتمد على الذكاء الاصطناعي بنسبة ٩٠٪ من عملياتها.
            </p>
            <p>
              نؤمن أن الذكاء الاصطناعي لا يحل محل الإنسان، بل يضاعف قدراته. لذلك نجمع بين قوة التقنية المتقدمة وخبرة فريقنا المختص في السوق السعودي.
            </p>
            <p>
              النتيجة؟ حملات تسويقية أسرع، أدق، وأقل تكلفة — بجودة لا تقل عن أفضل الوكالات العالمية.
            </p>
          </motion.div>

          {/* Saudi Identity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-4"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 text-sm" data-testid="badge-saudi">
              <span aria-hidden="true">🇸🇦</span>
              صنع في السعودية
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 text-sm" data-testid="badge-ai">
              <Bot className="w-4 h-4 text-primary" aria-hidden="true" />
              مدعوم بالذكاء الاصطناعي
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 text-sm" data-testid="badge-speed">
              <Zap className="w-4 h-4 text-amber-400" aria-hidden="true" />
              سرعة × جودة
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
          >
            /أسئلة شائعة
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <FaqItem
              question="وش يعني وكالة تسويق تعمل بالذكاء الاصطناعي؟"
              answer="يعني نستخدم أدوات وتقنيات الذكاء الاصطناعي في ٩٠٪ من عملياتنا — من تحليل البيانات، إلى إنشاء المحتوى، إلى تحسين الحملات تلقائياً. الـ ١٠٪ الباقية هي خبرة فريقنا البشري اللي يضمن الجودة والإبداع."
              testId="faq-item-1"
            />
            <FaqItem
              question="هل الذكاء الاصطناعي يقدر يفهم السوق السعودي؟"
              answer="بالتأكيد. نُدرّب أنظمتنا على بيانات السوق السعودي والخليجي، ونراعي الثقافة المحلية واللهجة والمناسبات. فريقنا السعودي يشرف على كل شي عشان نضمن إن المحتوى يناسب جمهورك."
              testId="faq-item-2"
            />
            <FaqItem
              question="كم تاخذ الحملة وقت عشان تبدأ تجيب نتائج؟"
              answer="بفضل الذكاء الاصطناعي، نقدر نطلق حملتك خلال أيام بدل أسابيع. النتائج الأولية تبدأ تظهر خلال أول أسبوع، والنظام يتحسن تلقائياً مع الوقت."
              testId="faq-item-3"
            />
            <FaqItem
              question="هل تقدرون تصممون هوية بصرية كاملة؟"
              answer="نعم، نصمم هويات بصرية متكاملة تشمل الشعار، الألوان، الخطوط، والقوالب. نستخدم AI لتحليل السوق والمنافسين ونصمم هوية فريدة تعكس شخصية علامتك التجارية."
              testId="faq-item-4"
            />
            <FaqItem
              question="كم تكلفة خدماتكم؟"
              answer="أسعارنا تنافسية لأن AI يقلل التكاليف التشغيلية بنسبة ٤٠٪. نقدم باقات مرنة تناسب المشاريع الصغيرة والكبيرة. تواصل معنا للحصول على عرض سعر مخصص لاحتياجاتك."
              testId="faq-item-5"
            />
            <FaqItem
              question="كيف أقدر أتابع أداء حملاتي؟"
              answer="نوفر لك لوحة تحكم ذكية تعرض أداء حملاتك لحظة بلحظة — مع تقارير أسبوعية وشهرية مفصلة. كل شي واضح وشفاف."
              testId="faq-item-6"
            />
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-purple-500/20" />
        
        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            جاهز تبدأ مع أولون؟
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground mb-8"
          >
            خلنا نحول تسويقك لمستوى جديد كلياً
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link href="/consultation">
              <Button className="h-14 px-10 text-lg rounded-full bg-gradient-to-r from-primary to-purple-500" data-testid="button-book-consultation">
                احجز استشارة مجانية
                <Zap className="mr-2 h-5 w-5" aria-hidden="true" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function FaqItem({ question, answer, testId }: { question: string; answer: string; testId?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div 
      className="bg-card border border-border/50 rounded-2xl overflow-hidden transition-all duration-300 hover:border-primary/30"
      data-testid={testId}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-4 p-6 text-right"
        data-testid={testId ? `${testId}-toggle` : undefined}
      >
        <span className="text-lg font-semibold">{question}</span>
        <span className="shrink-0 text-muted-foreground">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{answer}</p>
      </motion.div>
    </div>
  );
}

function ServiceCard({ icon, title, titleEn, description, gradient, testId }: { 
  icon: React.ReactNode;
  title: string; 
  titleEn: string;
  description: string;
  gradient: string;
  testId?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative"
      data-testid={testId}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 rounded-3xl blur-xl transition-all duration-500`} aria-hidden="true" />
      <div className="relative bg-card border border-border/50 rounded-3xl p-6 h-full hover:border-primary/30 transition-all duration-300">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 text-white`} aria-hidden="true">
          {icon}
        </div>
        <h4 className="text-xl font-bold mb-1">{title}</h4>
        <p className="text-sm text-primary mb-3">{titleEn}</p>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
