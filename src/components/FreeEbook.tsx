import { useEffect, useState } from "react";
import { Download, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import ebook from "@/assets/books/what-is-freedom.pdf.asset.json";
import cover from "@/assets/books/what-is-freedom-cover.jpg.asset.json";

const assetOrigin = "https://avacoachingacademy.lovable.app";
const ebookUrl = new URL(ebook.url, assetOrigin).href;
const coverUrl = new URL(cover.url, assetOrigin).href;

export function FreeEbook() {
  const [downloadUrl, setDownloadUrl] = useState<string>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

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
    <aside aria-label="Free e-book announcement" className="mt-12 grid items-center gap-8 border-y border-gold/40 py-10 sm:grid-cols-[10rem_1fr] sm:gap-12">
      <img src={coverUrl} alt="What Is Freedom? by Ava Naeini — e-book cover" loading="lazy" className="mx-auto w-40 border border-border object-contain" />
      <div>
        <p className="eyebrow">Now available · Free e-book</p>
        <h3 className="mt-4 font-display text-3xl sm:text-4xl">What Is Freedom?</h3>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">Exploring the Meaning of Freedom in the New Age</p>
        <p className="mt-2 text-sm text-muted-foreground">By Ava Naeini</p>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">My new e-book is now available as a free PDF. Download your copy below.</p>
        <div className="mt-6">
          {downloadUrl ? (
            <Button asChild className="h-auto min-h-11 whitespace-normal rounded-xs px-5 py-3">
              <a href={downloadUrl} download="What-Is-Freedom.pdf"><Download aria-hidden />Download What Is Freedom</a>
            </Button>
          ) : failed ? (
            <div>
              <p role="status" className="mb-3 text-sm text-muted-foreground">The download is temporarily unavailable. Please try again.</p>
              <Button variant="outline" onClick={() => setAttempt((value) => value + 1)}><RefreshCw aria-hidden />Try again</Button>
            </div>
          ) : (
            <Button disabled className="h-auto min-h-11 whitespace-normal rounded-xs px-5 py-3"><Download aria-hidden />Preparing your free e-book…</Button>
          )}
        </div>
      </div>
    </aside>
  );
}