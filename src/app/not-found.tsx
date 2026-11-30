import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { MarketingNav } from "@/components/marketing/nav";
import { Footer } from "@/components/marketing/closing";
import { buttonClass } from "@/lib/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-canvas">
      <MarketingNav />
      <main className="flex min-h-[calc(100vh-300px)] items-center justify-center px-5 py-16">
        <div className="w-full max-w-[520px] text-center">
          <div className="mx-auto mb-6 text-[120px] font-extrabold leading-none tracking-[-0.08em] text-brand/10">
            404
          </div>
          <h1 className="text-[2rem] font-extrabold leading-tight tracking-[-0.04em] text-ink">
            This page could not be found
          </h1>
          <p className="mt-4 text-[14px] leading-relaxed text-muted">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/" className={buttonClass("primary", "lg")}>
              <Home className="h-4 w-4" />
              Back to home
            </Link>
            <Link href="/request-demo" className={buttonClass("secondary", "lg")}>
              Request Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
