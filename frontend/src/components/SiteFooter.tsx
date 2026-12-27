import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2 } from "lucide-react";
import { BrandMark } from "@components/BrandMark";
import { Button } from "@components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@components/ui/form";
import { Input } from "@components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { getWeb3FormsAccessKey, submitWeb3Form } from "@/lib/web3forms-submit";
import { footerColumns, type FooterLink } from "@/content/site-map";

const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email address"),
});

type NewsletterFormValues = z.infer<typeof newsletterSchema>;

const linkClassName =
  "text-[#E4E6EA] transition-colors hover:text-primary-on-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-on-dark";

/** Site-wide footer. Its link columns come from the site map, like the nav's menus. */
export const SiteFooter = () => {
  const { toast } = useToast();
  const [pending, setPending] = useState(false);

  const form = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit(data: NewsletterFormValues) {
    if (!getWeb3FormsAccessKey()) {
      toast({
        title: "Email us directly",
        description: "Set VITE_WEB3FORMS_ACCESS_KEY for the newsletter, or write to code@radcrew.org.",
        variant: "destructive",
      });
      return;
    }
    setPending(true);
    try {
      await submitWeb3Form({
        subject: "RadCrew — newsletter signup",
        email: data.email,
        message: `Newsletter signup: ${data.email}`,
      });
      toast({ title: "Subscribed.", description: "You'll get our engineering notes once a month." });
      form.reset();
    } catch {
      toast({ title: "Subscription failed.", description: "Please try again later.", variant: "destructive" });
    } finally {
      setPending(false);
    }
  }

  const renderLink = (link: FooterLink) => {
    if ("href" in link) {
      return (
        <a href={link.href} className={linkClassName} {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {link.label}
        </a>
      );
    }
    return (
      <Link to={link.to} className={linkClassName}>
        {link.label}
      </Link>
    );
  };

  return (
    <footer className="border-t border-white/10 bg-background text-white">
      <div className="container-site flex flex-wrap gap-12 pb-10 pt-[72px]">
        <div className="flex min-w-0 flex-[1.4_1_320px] flex-col gap-5">
          <Link to="/" className="flex items-center gap-2.5 self-start text-[1.3rem] font-semibold tracking-[-0.03em]">
            <BrandMark />
            RadCrew
          </Link>
          <p className="max-w-[34ch] text-[0.9375rem] text-white/60">
            Veteran engineers for AI, web, mobile and blockchain products. We build, rescue and mentor.
          </p>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="max-w-[380px]">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-sm font-normal text-white/75">Get our engineering notes, once a month</FormLabel>
                    <div className="flex gap-2">
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="you@company.com"
                          {...field}
                          className="h-11 flex-1 rounded-full border-white/15 px-4 bg-white/[0.06] text-white placeholder:text-white/40 focus-visible:ring-primary-on-dark focus-visible:ring-offset-0"
                          data-testid="newsletter-email"
                        />
                      </FormControl>
                      <Button
                        type="submit"
                        className="h-11 rounded-full bg-foreground px-5 font-semibold text-background hover:bg-foreground/90"
                        disabled={pending}
                        data-testid="newsletter-submit"
                      >
                        {pending ? <Loader2 className="h-4 w-4 animate-spin" aria-label="Subscribing" /> : "Subscribe"}
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex flex-[1_1_160px] flex-col gap-2.5 text-[0.9375rem]">
            <span className="pb-1.5 text-white/60">{column.title}</span>
            {column.links.map((link) => (
              <span key={link.label}>{renderLink(link)}</span>
            ))}
          </nav>
        ))}

        <div className="flex basis-full flex-wrap justify-between gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-white/60">
          <span>© {new Date().getFullYear()} RadCrew. All rights reserved.</span>
          <a href="mailto:code@radcrew.org" className="transition-colors hover:text-white">
            code@radcrew.org
          </a>
        </div>
      </div>
      <div aria-hidden="true" className="container-site overflow-hidden">
        <p className="select-none whitespace-nowrap bg-gradient-to-b from-white/[0.16] to-white/0 bg-clip-text text-center text-[clamp(5rem,19vw,20rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-transparent">
          RadCrew
        </p>
      </div>
    </footer>
  );
};
