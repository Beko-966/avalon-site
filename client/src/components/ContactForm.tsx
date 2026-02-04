import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertMessageSchema, type InsertMessage } from "@shared/schema";
import { useCreateMessage } from "@/hooks/use-messages";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Loader2, Send } from "lucide-react";

export function ContactForm() {
  const { toast } = useToast();
  const createMessage = useCreateMessage();

  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertMessage) => {
    createMessage.mutate(data, {
      onSuccess: () => {
        toast({
          title: "تم إرسال رسالتك بنجاح",
          description: "شكراً لتواصلك معنا. سنقوم بالرد عليك قريباً.",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "حدث خطأ",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white/80">الاسم الكامل</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="محمد عبدالله" 
                    {...field} 
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/20 h-12 rounded-lg focus:border-primary/50 transition-all"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-white/80">البريد الإلكتروني</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="example@company.com" 
                    {...field} 
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/20 h-12 rounded-lg focus:border-primary/50 transition-all"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="company"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-white/80">الشركة / المنظمة (اختياري)</FormLabel>
              <FormControl>
                <Input 
                  placeholder="اسم شركتك" 
                  {...field}
                  value={field.value || ""} 
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/20 h-12 rounded-lg focus:border-primary/50 transition-all"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-white/80">رسالتك</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="أخبرنا المزيد عن مشروعك..." 
                  {...field} 
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/20 min-h-[150px] rounded-lg focus:border-primary/50 transition-all resize-none"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button 
          type="submit" 
          disabled={createMessage.isPending}
          className="w-full h-14 bg-gradient-to-r from-primary to-purple-600 hover:opacity-90 transition-all rounded-lg text-lg font-bold"
        >
          {createMessage.isPending ? (
            <>
              <Loader2 className="ml-2 h-5 w-5 animate-spin" />
              جاري الإرسال...
            </>
          ) : (
            <>
              إرسال الرسالة
              <Send className="mr-2 h-5 w-5" />
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
