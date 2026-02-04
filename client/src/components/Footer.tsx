import { Link } from "wouter";
import { Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary/30 pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <Link href="/">
              <a className="text-3xl font-bold tracking-tighter text-white">
                <span className="text-primary">هامة</span>.
              </a>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              شريكك الإبداعي لتعظيم أثر علامتك التجارية. نقدم حلولاً مبتكرة تجمع بين الاستراتيجية والإبداع.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-white">روابط سريعة</h4>
            <ul className="space-y-3">
              <li><Link href="/#about" className="text-muted-foreground hover:text-primary transition-colors">من نحن</Link></li>
              <li><Link href="/#services" className="text-muted-foreground hover:text-primary transition-colors">خدماتنا</Link></li>
              <li><Link href="/portfolio" className="text-muted-foreground hover:text-primary transition-colors">أعمالنا</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">تواصل معنا</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-white">تواصل معنا</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-primary" />
                <span>hello@hamah.sa</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-primary" />
                <span>+966 11 123 4567</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-white">تابعنا</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} وكالة هامة. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
