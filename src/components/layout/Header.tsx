import Link from "next/link";
import { FileText } from "lucide-react";
import { Button } from "../ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight text-indigo-600">
          <FileText className="h-6 w-6" />
          <span>CV<span className="text-slate-900">Gen</span></span>
        </Link>
        <div className="ml-auto flex items-center gap-4">
          <Link href="/builder">
            <Button size="sm">Build Your CV</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
