import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@components/ui/form";
import { Input } from "@components/ui/input";
import { Textarea } from "@components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@components/ui/select";
import { Reveal } from "@components/motion/Reveal";
import { useToast } from "@/hooks/use-toast";
import { getWeb3FormsAccessKey, submitWeb3Form } from "@/lib/web3forms-submit";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  projectType: z.enum(["ai", "web", "mobile", "web3", "audit", "rescue", "mentoring", "team"], {
    required_error: "Please select a project type",
  }),
  message: z.string().min(10, "Please provide more details about your project"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const projectTypes = [
  { value: "ai", label: "AI product or agentic system" },
  { value: "web", label: "Web platform" },
  { value: "mobile", label: "iOS or Android app" },
  { value: "web3", label: "Blockchain and smart contracts" },
  { value: "audit", label: "Code or architecture audit" },
  { value: "rescue", label: "Rescue a stalled project" },
  { value: "mentoring", label: "Mentoring or technical leadership" },
  { value: "team", label: "Dedicated team" },
] as const;

const fieldClassName =
  "h-12 rounded-lg border-white/15 bg-white/[0.06] text-white placeholder:text-white/40 focus-visible:ring-primary-on-dark focus-visible:ring-offset-0";
const labelClassName = "text-sm font-medium text-white/80";

export const ContactSection = () => {
  const { toast } = useToast();
  const [pending, setPending] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", company: "", projectType: undefined, message: "" },
  });

  async function onSubmit(data: ContactFormValues) {
    if (!getWeb3FormsAccessKey()) {
      toast({
        title: "Email us directly",
        description: "Set VITE_WEB3FORMS_ACCESS_KEY for the form, or write to code@radcrew.org.",
        variant: "destructive",
      });
      return;
    }
    setPending(true);
    try {
      const projectLabel = projectTypes.find((type) => type.value === data.projectType)?.label ?? data.projectType;
      const lines = [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.company ? `Company: ${data.company}` : "",
        `Project type: ${projectLabel}`,
        "",
        data.message,
      ].filter(Boolean);
      await submitWeb3Form({
        subject: "RadCrew — website inquiry",
        from_name: data.name,
        email: data.email,
        message: lines.join("\n"),
      });
      toast({ title: "Inquiry received.", description: "The engineer who would lead it will reply shortly." });
      form.reset();
    } catch {
      toast({
        title: "Something went wrong.",
        description: "Please try again later or email code@radcrew.org.",
        variant: "destructive",
      });
    } finally {
      setPending(false);
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden border-t border-white/10 bg-background text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 70% at 85% 30%, rgb(74 99 255 / 0.2) 0%, rgb(74 99 255 / 0) 70%), radial-gradient(40% 50% at 0% 100%, rgb(154 125 255 / 0.12) 0%, rgb(154 125 255 / 0) 70%)",
        }}
      />
      <div className="container-site relative flex flex-wrap items-start gap-x-16 gap-y-12 py-28 md:py-36">
        <Reveal className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
          <h2 id="contact-heading" className="text-[clamp(3rem,6.4vw,6rem)] font-medium leading-[0.96] tracking-[-0.045em]">
            Have a product <span className="accent-serif">to build?</span>
          </h2>
          <p className="max-w-[46ch] text-lg text-muted-foreground md:text-[1.1875rem]">
            Tell us what you are working on. You will talk to the engineer who would lead it, and we can typically start
            within two weeks of signing.
          </p>
          <p className="text-white/60">
            Or write to{" "}
            <a href="mailto:code@radcrew.org" className="text-white underline underline-offset-4">
              code@radcrew.org
            </a>
          </p>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0 flex-[1.2_1_480px]">
          <div className="glass rounded-2xl p-6 md:p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClassName}>Full name</FormLabel>
                      <FormControl>
                        <Input placeholder="Jane Doe" {...field} className={fieldClassName} data-testid="contact-name" />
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
                      <FormLabel className={labelClassName}>Work email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="jane@company.com"
                          {...field}
                          className={fieldClassName}
                          data-testid="contact-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClassName}>Company (optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Company Inc." {...field} className={fieldClassName} data-testid="contact-company" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="projectType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClassName}>What do you need?</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value ?? ""}>
                        <FormControl>
                          <SelectTrigger className={fieldClassName} data-testid="contact-project-type">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {projectTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value} className="cursor-pointer">
                              {type.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel className={labelClassName}>Project details</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="What you are building, your timeline, and anything we should know."
                          className={`min-h-[140px] resize-y ${fieldClassName} h-auto py-3`}
                          {...field}
                          data-testid="contact-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="btn-primary h-auto rounded-full px-7 text-base hover:bg-transparent md:col-span-2"
                  disabled={pending}
                  data-testid="contact-submit"
                >
                  {pending ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending
                    </span>
                  ) : (
                    "Send inquiry"
                  )}
                </Button>
              </form>
            </Form>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
