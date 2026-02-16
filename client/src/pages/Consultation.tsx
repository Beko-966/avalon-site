import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, ArrowRight, ArrowLeft, Check, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const TOTAL_STEPS = 6;

const cities = ["الرياض", "جدة", "مكة المكرمة", "المدينة المنورة", "الدمام", "الخبر", "الظهران", "تبوك", "أبها", "الطائف", "حائل", "نجران", "جازان", "ينبع", "القصيم", "الجبيل", "خميس مشيط", "أخرى"];
const roles = ["المالك | Owner", "المدير | Manager", "مدير التسويق | Marketing Manager", "أخرى | Other"];
const businessTypes = ["مطاعم وكافيهات", "تجارة إلكترونية", "عقارات", "صحة وجمال", "تعليم وتدريب", "تقنية", "سياحة وسفر", "أزياء وموضة", "خدمات مهنية", "أخرى"];
const audienceOptions = ["شباب 18-25 | Youth", "عائلات | Families", "موظفين | Professionals", "طلاب | Students", "سياح | Tourists", "ذوي الدخل العالي | High-income", "أصحاب أعمال | Business Owners"];
const companySizes = ["فردي / فريلانسر", "1-10 موظفين", "11-50 موظفين", "51-200 موظفين", "+200 موظف"];
const brandStyles = ["فاخر | Luxury", "بسيط | Minimal", "عصري | Trendy", "دافئ | Cozy", "شبابي | Youthful", "مرح | Playful"];
const toneOptions = ["لهجة سعودية | Saudi Dialect", "عربية فصحى | Formal Arabic", "ودود | Friendly", "راقي | Premium", "مرح | Playful"];
const platformOptions = ["Instagram", "Snapchat", "TikTok", "Google Ads", "X (Twitter)", "Facebook", "YouTube"];
const budgetOptions = ["SAR 3,500", "SAR 6,000", "SAR 9,000", "أخرى | Other"];
const goalOptions = ["زيادة المبيعات | Increase Sales", "زيادة الزيارات | Increase Visits", "رفع الوعي بالعلامة | Brand Awareness", "إطلاق منتج جديد | Launch New Product", "تحسين التواجد الرقمي | Improve Online Presence"];
const urgencyOptions = ["استكشف فقط | Just exploring", "خلال شهر | Within a month", "خلال أسبوعين | Within 2 weeks", "عاجل - أبغاها الحين | Urgent - ASAP"];
const contactTimeOptions = ["صباحاً (9-12)", "ظهراً (12-3)", "عصراً (3-6)", "مساءً (6-9)"];

interface FormData {
  fullName: string;
  businessName: string;
  city: string;
  role: string;
  businessType: string;
  targetAudience: string[];
  companySize: string;
  brandStyle: string[];
  toneOfVoice: string[];
  uniqueness: string;
  website: string;
  socialLinks: string;
  hasRunAds: boolean;
  platforms: string[];
  monthlyBudget: string;
  marketingGoals: string[];
  mainChallenge: string;
  urgency: string;
  whatsapp: string;
  email: string;
  bestContactTime: string;
  consent: boolean;
}

export default function Consultation() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    businessName: "",
    city: "",
    role: "",
    businessType: "",
    targetAudience: [],
    companySize: "",
    brandStyle: [],
    toneOfVoice: [],
    uniqueness: "",
    website: "",
    socialLinks: "",
    hasRunAds: false,
    platforms: [],
    monthlyBudget: "",
    marketingGoals: [],
    mainChallenge: "",
    urgency: "",
    whatsapp: "",
    email: "",
    bestContactTime: "",
    consent: false,
  });

  const updateField = (field: keyof FormData, value: string | boolean | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: keyof FormData, item: string) => {
    const arr = formData[field] as string[];
    if (arr.includes(item)) {
      updateField(field, arr.filter(i => i !== item));
    } else {
      updateField(field, [...arr, item]);
    }
  };

  const canGoNext = (): boolean => {
    switch (step) {
      case 1: return !!(formData.fullName && formData.businessName && formData.city && formData.role);
      case 2: return !!(formData.businessType && formData.targetAudience.length > 0 && formData.companySize);
      case 3: return true;
      case 4: return true;
      case 5: return !!(formData.monthlyBudget && formData.marketingGoals.length > 0 && formData.urgency);
      case 6: return !!(formData.whatsapp && formData.consent);
      default: return false;
    }
  };

  const handleSubmit = async () => {
    if (!canGoNext()) return;
    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/consultations", formData);
      setIsSubmitted(true);
    } catch {
      toast({
        title: "حدث خطأ",
        description: "حاول مرة ثانية أو تواصل معنا مباشرة.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4" dir="rtl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card border border-border/50 rounded-3xl p-12 max-w-lg w-full text-center space-y-6"
        >
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
            <Check className="w-10 h-10 text-green-500" />
          </div>
          <h2 className="text-3xl font-bold">تم إرسال طلبك بنجاح</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            خلال ٢٤ ساعة، نظام الذكاء الاصطناعي عندنا يحلل بياناتك ويقترح لك خطة تسويق مبدئية.
          </p>
          <Link href="/">
            <Button className="rounded-full px-8 bg-gradient-to-r from-primary to-purple-500" data-testid="button-back-home">
              الرجوع للرئيسية
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12" dir="rtl">
      <div className="w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border/50 rounded-3xl p-8 md:p-10"
        >
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm">
              <Bot className="w-4 h-4" />
              AI-Powered Intake Form
            </div>
            <div className="text-right">
              <Link href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight" data-testid="link-consultation-logo">
                <Bot className="w-6 h-6 text-primary" aria-hidden="true" />
                <span className="text-gradient-primary">أولـون</span>
              </Link>
              <p className="text-sm text-muted-foreground mt-1">نموذج تسجيل بيانات العميل</p>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">نموذج متعدد الخطوات</p>
            <p className="text-sm text-muted-foreground">Step {step} of {TOTAL_STEPS}</p>
          </div>

          {/* Step Indicators */}
          <div className="flex items-center gap-0 mb-10 relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />
            <div
              className="absolute top-1/2 left-0 h-0.5 bg-gradient-to-r from-primary to-purple-500 -translate-y-1/2 transition-all duration-500"
              style={{ width: `${((step - 1) / (TOTAL_STEPS - 1)) * 100}%` }}
            />
            {Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1).map(s => (
              <button
                key={s}
                onClick={() => s < step && setStep(s)}
                className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                  s < step
                    ? "bg-gradient-to-r from-primary to-purple-500 text-white cursor-pointer"
                    : s === step
                    ? "bg-gradient-to-r from-primary to-purple-500 text-white ring-4 ring-primary/20"
                    : "bg-card border-2 border-border text-muted-foreground"
                }`}
                style={{ marginLeft: s === 1 ? 0 : 'auto' }}
                data-testid={`step-indicator-${s}`}
              >
                {s < step ? <Check className="w-4 h-4" /> : s}
              </button>
            ))}
          </div>

          {/* Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {step === 1 && <Step1 formData={formData} updateField={updateField} />}
              {step === 2 && <Step2 formData={formData} updateField={updateField} toggleArrayItem={toggleArrayItem} />}
              {step === 3 && <Step3 formData={formData} updateField={updateField} toggleArrayItem={toggleArrayItem} />}
              {step === 4 && <Step4 formData={formData} updateField={updateField} toggleArrayItem={toggleArrayItem} />}
              {step === 5 && <Step5 formData={formData} updateField={updateField} toggleArrayItem={toggleArrayItem} />}
              {step === 6 && <Step6 formData={formData} updateField={updateField} />}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-10">
            {step < TOTAL_STEPS ? (
              <Button
                onClick={() => canGoNext() && setStep(step + 1)}
                disabled={!canGoNext()}
                className="rounded-full px-8 bg-gradient-to-r from-primary to-purple-500 flex-1"
                data-testid="button-next-step"
              >
                المرحلة التالية <ArrowLeft className="mr-2 w-4 h-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={!canGoNext() || isSubmitting}
                className="rounded-full px-8 bg-gradient-to-r from-primary to-purple-500 flex-1"
                data-testid="button-submit"
              >
                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin ml-2" /> : null}
                إرسال الطلب | Send Request
              </Button>
            )}
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                data-testid="button-prev-step"
              >
                <ArrowRight className="w-4 h-4" />
                السابق | Previous
              </button>
            ) : (
              <div />
            )}
          </div>

          {step === TOTAL_STEPS && (
            <p className="text-xs text-muted-foreground text-center mt-4">
              خلال ٢٤ ساعة، نظام الذكاء الاصطناعي عندنا يحلل بياناتك ويقترح لك خطة تسويق مبدئية.
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}

function StepTitle({ ar, en, desc }: { ar: string; en: string; desc?: string }) {
  return (
    <div className="mb-6">
      <h3 className="text-xl font-bold">{ar} | {en}</h3>
      {desc && <p className="text-sm text-muted-foreground mt-1">{desc}</p>}
    </div>
  );
}

function FormInput({ label, labelEn, value, onChange, placeholder, required, type, testId }: {
  label: string; labelEn: string; value: string; onChange: (v: string) => void; placeholder?: string; required?: boolean; type?: string; testId: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">
        {label} | {labelEn} {required && <span className="text-primary">*</span>}
      </label>
      <input
        type={type || "text"}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
        data-testid={testId}
      />
    </div>
  );
}

function FormSelect({ label, labelEn, value, onChange, options, required, testId }: {
  label: string; labelEn: string; value: string; onChange: (v: string) => void; options: string[]; required?: boolean; testId: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">
        {label} | {labelEn} {required && <span className="text-primary">*</span>}
      </label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all appearance-none"
        data-testid={testId}
      >
        <option value="">اختر | Select</option>
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    </div>
  );
}

function TagSelector({ label, labelEn, options, selected, onToggle, desc, testId }: {
  label: string; labelEn: string; options: string[]; selected: string[]; onToggle: (item: string) => void; desc?: string; testId: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">
        {label} | {labelEn}
      </label>
      {desc && <p className="text-xs text-muted-foreground mb-3">{desc}</p>}
      <div className="flex flex-wrap gap-2" data-testid={testId}>
        {options.map(opt => (
          <button
            key={opt}
            type="button"
            onClick={() => onToggle(opt)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selected.includes(opt)
                ? "bg-gradient-to-r from-primary to-purple-500 text-white"
                : "bg-background border border-border text-muted-foreground hover:border-primary/50"
            }`}
            data-testid={`tag-${opt}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function Step1({ formData, updateField }: { formData: FormData; updateField: (f: keyof FormData, v: string) => void }) {
  return (
    <div className="space-y-5">
      <StepTitle ar="المعلومات الأساسية" en="Basic Info" desc="عرّفنا عليك وعلى نشاطك التجاري | Tell us who you are and the business we're working with" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput label="الاسم الكامل" labelEn="Full Name" value={formData.fullName} onChange={v => updateField("fullName", v)} placeholder="أحمد" required testId="input-full-name" />
        <FormInput label="اسم النشاط" labelEn="Business Name" value={formData.businessName} onChange={v => updateField("businessName", v)} placeholder="اسم شركتك أو مشروعك" required testId="input-business-name" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormSelect label="المدينة" labelEn="City" value={formData.city} onChange={v => updateField("city", v)} options={cities} required testId="select-city" />
        <FormSelect label="دورك في المشروع" labelEn="Role" value={formData.role} onChange={v => updateField("role", v)} options={roles} required testId="select-role" />
      </div>
    </div>
  );
}

function Step2({ formData, updateField, toggleArrayItem }: { formData: FormData; updateField: (f: keyof FormData, v: string) => void; toggleArrayItem: (f: keyof FormData, item: string) => void }) {
  return (
    <div className="space-y-5">
      <StepTitle ar="نوع النشاط والجمهور" en="Business Type & Audience" desc="وش نوع نشاطك ومين جمهورك المستهدف؟ | What kind of business are you, and who are you serving?" />
      <FormSelect label="نوع النشاط" labelEn="Business Type" value={formData.businessType} onChange={v => updateField("businessType", v)} options={businessTypes} required testId="select-business-type" />
      <TagSelector label="الجمهور المستهدف" labelEn="Target Audience" options={audienceOptions} selected={formData.targetAudience} onToggle={item => toggleArrayItem("targetAudience", item)} desc="اختر كل ما ينطبق | Select all that apply" testId="tags-audience" />
      <FormSelect label="حجم الشركة" labelEn="Company Size" value={formData.companySize} onChange={v => updateField("companySize", v)} options={companySizes} required testId="select-company-size" />
    </div>
  );
}

function Step3({ formData, updateField, toggleArrayItem }: { formData: FormData; updateField: (f: keyof FormData, v: string) => void; toggleArrayItem: (f: keyof FormData, item: string) => void }) {
  return (
    <div className="space-y-5">
      <StepTitle ar="هوية العلامة" en="Brand Identity" desc="كيف تحب يكون إحساس البراند عند العميل؟ | How should your brand feel?" />
      <TagSelector label="أسلوب البراند" labelEn="Brand Style" options={brandStyles} selected={formData.brandStyle} onToggle={item => toggleArrayItem("brandStyle", item)} testId="tags-brand-style" />
      <TagSelector label="أسلوب المحتوى" labelEn="Tone of Voice" options={toneOptions} selected={formData.toneOfVoice} onToggle={item => toggleArrayItem("toneOfVoice", item)} testId="tags-tone" />
      <div>
        <label className="block text-sm font-medium mb-2">ما الذي يميز نشاطك؟ | What makes your business unique?</label>
        <textarea
          value={formData.uniqueness}
          onChange={e => updateField("uniqueness", e.target.value)}
          placeholder="تجربة خاصة، موقع، فكرة... | Special experience, location, concept"
          rows={3}
          className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
          data-testid="textarea-uniqueness"
        />
      </div>
    </div>
  );
}

function Step4({ formData, updateField, toggleArrayItem }: { formData: FormData; updateField: (f: keyof FormData, v: string) => void; toggleArrayItem: (f: keyof FormData, item: string) => void }) {
  return (
    <div className="space-y-5">
      <StepTitle ar="التواجد الرقمي والتسويق" en="Digital Presence & Marketing" desc="وش وضعك الحالي في التسويق الرقمي؟ | What have you tried so far?" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput label="الموقع الإلكتروني" labelEn="Website" value={formData.website} onChange={v => updateField("website", v)} placeholder="www.example.com" testId="input-website" />
        <FormInput label="روابط السوشال ميديا" labelEn="Social Media Links" value={formData.socialLinks} onChange={v => updateField("socialLinks", v)} placeholder="Instagram / Snapchat / TikTok" testId="input-social" />
      </div>
      <div>
        <label className="block text-sm font-medium mb-3">هل سبق وسويت إعلانات مدفوعة؟ | Have you run paid ads before?</label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="hasRunAds" checked={formData.hasRunAds === true} onChange={() => updateField("hasRunAds", true as any)} className="accent-primary" data-testid="radio-ads-yes" />
            <span className="text-sm">نعم | Yes</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="hasRunAds" checked={formData.hasRunAds === false} onChange={() => updateField("hasRunAds", false as any)} className="accent-primary" data-testid="radio-ads-no" />
            <span className="text-sm">لا | No</span>
          </label>
        </div>
      </div>
      <TagSelector label="المنصات المستخدمة" labelEn="Platforms used" options={platformOptions} selected={formData.platforms} onToggle={item => toggleArrayItem("platforms", item)} desc="إذا سبق وسويت إعلانات | If you ran ads" testId="tags-platforms" />
      <div>
        <label className="block text-sm font-medium mb-2">أكبر مشكلة تواجهك في التسويق؟ | Main challenge</label>
        <textarea
          value={formData.mainChallenge}
          onChange={e => updateField("mainChallenge", e.target.value)}
          placeholder="مثال: الإعلانات تجيب زيارات بدون مبيعات، التفاعل ضعيف، المنافسة عالية."
          rows={3}
          className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
          data-testid="textarea-challenge"
        />
      </div>
    </div>
  );
}

function Step5({ formData, updateField, toggleArrayItem }: { formData: FormData; updateField: (f: keyof FormData, v: string) => void; toggleArrayItem: (f: keyof FormData, item: string) => void }) {
  return (
    <div className="space-y-5">
      <StepTitle ar="الميزانية والأهداف" en="Budget & Goals" desc="إلى أي مستوى تبي توصل؟ وكم ميزانيتك؟ | Where do you want to go, and how much can you invest?" />
      <div>
        <label className="block text-sm font-medium mb-3">الميزانية التسويقية الشهرية | Monthly Marketing Budget <span className="text-primary">*</span></label>
        <div className="flex flex-wrap gap-3">
          {budgetOptions.map(opt => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="budget"
                checked={formData.monthlyBudget === opt}
                onChange={() => updateField("monthlyBudget", opt)}
                className="accent-primary"
                data-testid={`radio-budget-${opt}`}
              />
              <span className="text-sm">{opt}</span>
            </label>
          ))}
        </div>
      </div>
      <TagSelector label="أهم أهدافك التسويقية" labelEn="Primary Marketing Goals" options={goalOptions} selected={formData.marketingGoals} onToggle={item => toggleArrayItem("marketingGoals", item)} desc="اختر حتى ٣ أهداف | Select up to 3" testId="tags-goals" />
      <FormSelect label="مدى الاستعجال" labelEn="Urgency" value={formData.urgency} onChange={v => updateField("urgency", v)} options={urgencyOptions} required testId="select-urgency" />
    </div>
  );
}

function Step6({ formData, updateField }: { formData: FormData; updateField: (f: keyof FormData, v: string | boolean) => void }) {
  return (
    <div className="space-y-5">
      <StepTitle ar="معلومات التواصل" en="Contact Info" desc="كيف نقدر نتواصل معك ونرسل خطتك؟ | How can we reach you and send your AI-powered plan?" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormInput label="رقم الواتساب" labelEn="WhatsApp Number" value={formData.whatsapp} onChange={v => updateField("whatsapp", v)} placeholder="966XXXXXXXXX" required type="tel" testId="input-whatsapp" />
        <FormInput label="الإيميل (اختياري)" labelEn="Email (optional)" value={formData.email} onChange={v => updateField("email", v)} placeholder="example@domain.com" type="email" testId="input-email" />
      </div>
      <FormSelect label="أفضل وقت للتواصل" labelEn="Best time to contact" value={formData.bestContactTime} onChange={v => updateField("bestContactTime", v)} options={contactTimeOptions} testId="select-contact-time" />
      <FormInput label="روابط السوشال ميديا" labelEn="Social Media Links" value={formData.socialLinks} onChange={v => updateField("socialLinks", v)} placeholder="أضف روابط حساباتك (انستقرام، سناب، تيك توك...)" testId="input-social-links" />
      <label className="flex items-start gap-3 cursor-pointer mt-4">
        <input
          type="checkbox"
          checked={formData.consent}
          onChange={e => updateField("consent", e.target.checked)}
          className="accent-primary mt-1"
          data-testid="checkbox-consent"
        />
        <span className="text-sm text-muted-foreground">
          أوافق على استلام التحديثات من وكالة أولون | I agree to receive communications from Olon AI Marketing
        </span>
      </label>
    </div>
  );
}
