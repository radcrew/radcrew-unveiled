import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@components/ui/button";
import { Checkbox } from "@components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@components/ui/form";
import { Input } from "@components/ui/input";
import { Textarea } from "@components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { getWeb3FormsAccessKey, submitWeb3Form } from "@/lib/web3forms-submit";

const optionalUrl = z.union([z.literal(""), z.string().url("Enter a full link, starting with https://")]);

const applicationSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email address"),
  location: z.string().optional(),
  profileUrl: optionalUrl.optional(),
  // A link rather than an upload: Web3Forms only accepts attachments on paid plans.
  cvUrl: z.string().url("Enter a link to your CV, starting with https://"),
  story: z.string().min(20, "Tell us a little more, a couple of sentences is plenty"),
  consent: z.boolean().refine((value) => value, "Please confirm so we can review your application"),
});

type ApplicationValues = z.infer<typeof applicationSchema>;

const fieldClassName = "h-12 rounded-lg border-[#CFD2D8] focus-visible:ring-primary";
const labelClassName = "text-[0.9375rem] font-medium";

export const JobApplicationForm = ({ roleTitle }: { roleTitle: string }) => {
  const { toast } = useToast();
  const [pending, setPending] = useState(false);

  const form = useForm<ApplicationValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: { name: "", email: "", location: "", profileUrl: "", cvUrl: "", story: "", consent: false },
  });

  async function onSubmit(data: ApplicationValues) {
    if (!getWeb3FormsAccessKey()) {
      toast({
        title: "Email us directly",
        description: `Set VITE_WEB3FORMS_ACCESS_KEY for the form, or send your application for ${roleTitle} to code@radcrew.org.`,
        variant: "destructive",
      });
      return;
    }
    setPending(true);
    try {
      const lines = [
        `Role: ${roleTitle}`,
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.location ? `Location: ${data.location}` : "",
        data.profileUrl ? `GitHub or portfolio: ${data.profileUrl}` : "",
        `CV: ${data.cvUrl}`,
        "",
        data.story,
      ].filter(Boolean);
      await submitWeb3Form({
        subject: `RadCrew — application: ${roleTitle}`,
        from_name: data.name,
        email: data.email,
        message: lines.join("\n"),
      });
      toast({ title: "Application received.", description: "An engineer on the team will read it and reply." });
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
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5 md:grid-cols-2">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={labelClassName}>Full name (required)</FormLabel>
              <FormControl>
                <Input autoComplete="name" {...field} className={fieldClassName} />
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
              <FormLabel className={labelClassName}>Email (required)</FormLabel>
              <FormControl>
                <Input type="email" autoComplete="email" {...field} className={fieldClassName} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={labelClassName}>Location and time zone</FormLabel>
              <FormControl>
                <Input placeholder="Lisbon, UTC+0" {...field} className={fieldClassName} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="profileUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={labelClassName}>GitHub or portfolio link</FormLabel>
              <FormControl>
                <Input type="url" placeholder="https://" {...field} className={fieldClassName} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="cvUrl"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel className={labelClassName}>Link to your CV (required)</FormLabel>
              <FormControl>
                <Input type="url" placeholder="A shared Google Drive, Dropbox or website link" {...field} className={fieldClassName} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="story"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel className={labelClassName}>
                Tell us about something you shipped, and what you would change about it today (required)
              </FormLabel>
              <FormControl>
                <Textarea rows={5} {...field} className="min-h-[140px] resize-y rounded-lg border-[#CFD2D8] focus-visible:ring-primary" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="consent"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <div className="flex items-start gap-3">
                <FormControl>
                  <Checkbox checked={field.value} onCheckedChange={(checked) => field.onChange(checked === true)} className="mt-0.5" />
                </FormControl>
                <FormLabel className="text-[0.9375rem] font-normal leading-snug text-[#33363C]">
                  I agree that RadCrew may store my application for this hiring process.
                </FormLabel>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="md:col-span-2">
          <Button type="submit" disabled={pending} className="h-12 rounded-lg bg-foreground px-7 font-medium text-background hover:bg-foreground/90">
            {pending ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending
              </span>
            ) : (
              "Submit application"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
};
