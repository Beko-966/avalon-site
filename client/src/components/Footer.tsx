import { Link } from "wouter";
import { Twitter, Instagram, Linkedin, Bot } from "lucide-react";

export function Footer() {
  return (
    <footer dir="rtl" className="bg-card/50 pt-16 pb-8 border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 text-3xl font-bold tracking-tight">
              <Bot className="w-8 h-8 text-primary" />
              <span className="text-gradient-primary">أولـون</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              أول وكالة تسويق إلكتروني سعودية تعمل بالذكاء الاصطناعي. ٩٠٪ تقنية + ١٠٪ خبرة بشرية = نتائج استثنائية.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-border/50 flex items-center justify-center hover:border-primary/50 hover:text-primary transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-border/50 flex items-center justify-center hover:border-primary/50 hover:text-primary transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-border/50 flex items-center justify-center hover:border-primary/50 hover:text-primary transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              <li><a href="/#about" className="text-muted-foreground hover:text-primary transition-colors">عن أولون</a></li>
              <li><a href="/#services" className="text-muted-foreground hover:text-primary transition-colors">خدماتنا</a></li>
              <li><a href="/#works" className="text-muted-foreground hover:text-primary transition-colors">أعمالنا</a></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">تواصل معنا</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">تواصل معنا</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>hello@olon.sa</li>
              <li>+966 11 123 4567</li>
              <li>الرياض، المملكة العربية السعودية</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} وكالة أولون. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
