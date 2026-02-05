import { Link } from "wouter";
import { Twitter, Instagram, Linkedin, Bot } from "lucide-react";

export function Footer() {
  return (
    <footer dir="rtl" className="bg-card/50 pt-16 pb-8 border-t border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 text-3xl font-bold tracking-tight" data-testid="link-footer-logo">
              <Bot className="w-8 h-8 text-primary" aria-hidden="true" />
              <span className="text-gradient-primary">أولـون</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              أول وكالة تسويق إلكتروني سعودية تعمل بالذكاء الاصطناعي. ٩٠٪ تقنية + ١٠٪ خبرة بشرية = نتائج استثنائية.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-border/50 flex items-center justify-center hover-elevate transition-all" data-testid="link-twitter" aria-label="تويتر">
                <Twitter className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-border/50 flex items-center justify-center hover-elevate transition-all" data-testid="link-instagram" aria-label="انستقرام">
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-border/50 flex items-center justify-center hover-elevate transition-all" data-testid="link-linkedin" aria-label="لينكدإن">
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              <li><a href="/#about" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-about">عن أولون</a></li>
              <li><a href="/#services" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-services">خدماتنا</a></li>
              <li><a href="/#works" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-works">أعمالنا</a></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-contact">تواصل معنا</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">تواصل معنا</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li data-testid="text-email">hello@olon.sa</li>
              <li data-testid="text-phone">+966 11 123 4567</li>
              <li data-testid="text-location">الرياض، المملكة العربية السعودية</li>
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
