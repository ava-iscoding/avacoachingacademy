import { useEffect, useId, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  BookOpen,
  Download,
  Heart,
  Mail,
  RefreshCw,
  Scale,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ebookRequestSchema } from "@/lib/ebook-request";
import { requestFreeEbook } from "@/lib/ebook-request.functions";
import ebook from "@/assets/books/what-is-freedom.pdf.asset.json";
import cover from "@/assets/books/what-is-freedom-cover.jpg.asset.json";

const assetOrigin = "https://avacoachingacademy.lovable.app";
const ebookUrl = new URL(ebook.url, assetOrigin).href;
const coverUrl = new URL(cover.url, assetOrigin).href;

const FEATURES = [
  {
    icon: Sparkles,
    title: "What freedom means",
    text: "Freedom of mind, body, heart and spirit, held within faith.",
  },
  {
    icon: BookOpen,
    title: "Prophetic religions",
    text: "Prophetic religions are in perfect alignment with freedom and justice.",
  },
  {
    icon: Scale,
    title: "Karma: your transaction history",
    text: "What we accumulate, and how it shapes the choices ahead.",
  },
  {
    icon: Users,
    title: "Identity, adoption and marriage",
    text: "A faith-rooted conversation with the questions of our time.",
  },
  {
    icon: Heart,
    title: "Self-acceptance",
    text: "Where healing and hope begin for the person reading.",
  },
];

export function FreeEbook() {
  const [downloadUrl, setDownloadUrl] = useState<string>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const emailId = useId();
  const submitRequest = useServerFn(requestFreeEbook);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const result = ebookRequestSchema.safeParse({ email, website: form.get("website") ?? "" });
    if (!result.success) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    try {
      const response = await submitRequest({ data: result.data });
      setSaved(response.saved);
    } catch {
      setError("Your request could not be saved. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    let objectUrl: string | undefined;
    setFailed(false);
    setDownloadUrl(undefined);

    async function prepareDownload() {
      try {
        const response = await fetch(ebookUrl, { signal: controller.signal });
        if (!response.ok) throw new Error("E-book unavailable");
        const blob = await response.blob();
        if (!blob.size || !blob.type.includes("pdf")) throw new Error("Invalid e-book");
        if (controller.signal.aborted) return;
        objectUrl = URL.createObjectURL(blob);
        setDownloadUrl(objectUrl);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }

    void prepareDownload();
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [attempt]);

  return (
    <aside
      aria-label="Free e-book announcement"
      className="relative mt-14 overflow-hidden rounded-sm border border-white/70 shadow-[var(--shadow-lift)]"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/sky-clouds.jpg')" }}
      />
      <div aria-hidden className="absolute inset-0 bg-ivory/45" />

      <div className="relative grid items-center gap-10 px-6 py-14 sm:px-10 sm:py-16 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-14 md:px-14 md:py-20 lg:px-16">
        <img
          src={coverUrl}
          alt="What Is Freedom? by Ava Naeini — e-book cover"
          width={1800}
          height={2700}
          loading="lazy"
          className="mx-auto w-56 border border-white/80 object-contain shadow-[var(--shadow-lift)] sm:w-72 md:w-full md:max-w-[20rem]"
        />

        <div className="rounded-sm border border-white/60 bg-ivory/80 p-7 sm:p-9">
          <p className="eyebrow text-balance">
            Now available · Free e&#8209;book
          </p>
          <h3 className="mt-4 font-display text-4xl leading-[1.08] sm:text-5xl">
            What Is Freedom?
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Exploring the Meaning of Freedom in the New Age
          </p>
          <p className="mt-2 text-sm text-muted-foreground">By Ava Naeini</p>

          <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <li key={feature.title} className="flex gap-3">
                <feature.icon
                  aria-hidden
                  className="mt-1 size-4 shrink-0 text-gold"
                />
                <span>
                  <span className="block text-sm text-foreground">
                    {feature.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {feature.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 border-t border-gold/40 pt-8 text-center">
            <p className="font-display text-2xl leading-snug sm:text-3xl">
              Start your journey towards true freedom today.
            </p>
            <div className="mt-6 flex justify-center">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="h-auto min-h-11 rounded-xs bg-charcoal px-8 py-4 text-[0.7rem] uppercase tracking-[0.26em] text-ivory hover:bg-charcoal/85">
                    <Mail aria-hidden />
                    Email a free copy
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-sm p-7">
                  <DialogHeader>
                    <DialogTitle className="pr-5 font-display text-3xl font-normal tracking-normal">Your free e-book</DialogTitle>
                    <DialogDescription>What Is Freedom? by Ava Naeini</DialogDescription>
                  </DialogHeader>
                  {saved ? (
                    <div role="status" className="space-y-4">
                      <p>Your request has been saved.</p>
                      <p className="text-sm leading-relaxed text-muted-foreground">Email delivery is not available yet. You can download your free copy now.</p>
                      {downloadUrl && (
                        <Button asChild className="w-full">
                          <a href={downloadUrl} download="What-Is-Freedom.pdf"><Download aria-hidden />Download your free copy</a>
                        </Button>
                      )}
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="space-y-2">
                        <label htmlFor={emailId} className="text-sm">Email address</label>
                        <Input id={emailId} type="email" name="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="h-11" />
                      </div>
                      <div hidden aria-hidden="true"><label>Website<Input name="website" tabIndex={-1} autoComplete="off" /></label></div>
                      <p className="text-sm leading-relaxed text-muted-foreground">Save your request for a free copy. Email delivery is not available yet; the PDF is available to download.</p>
                      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
                      <Button type="submit" disabled={submitting} className="min-h-11 w-full"><Mail aria-hidden />{submitting ? "Saving…" : "Request my free copy"}</Button>
                      <p className="text-xs leading-relaxed text-muted-foreground">Your email is saved only for this e-book request.</p>
                    </form>
                  )}
                </DialogContent>
              </Dialog>
            </div>

            <div className="mt-5">
              {downloadUrl ? (
                <a
                  href={downloadUrl}
                  download="What-Is-Freedom.pdf"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >
                  <Download aria-hidden className="size-4" />
                  or download the PDF now
                </a>
              ) : failed ? (
                <div>
                  <p role="status" className="mb-3 text-sm text-muted-foreground">
                    The download is temporarily unavailable. Please try again.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setAttempt((value) => value + 1)}
                  >
                    <RefreshCw aria-hidden />
                    Try again
                  </Button>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Preparing your free e-book…
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
