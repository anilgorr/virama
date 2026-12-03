import Link from "next/link";
import { ChevronRight, BarChart3 } from "lucide-react";

export default function ResearchIndex() {
  return (
    <main className="w-full bg-background min-h-screen pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            </li>
            <li>
              <span className="text-muted-foreground/50">/</span>
            </li>
            <li aria-current="page" className="font-medium text-foreground">
              Research
            </li>
          </ol>
        </nav>

        <header className="mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
            Virama Research
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Original research and analysis into farm stays, guest experiences and weekend travel around Bangalore.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link href="/research/bangalore-farm-stay-review-study-2026" className="group block bg-card rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-border transition-all hover:-translate-y-1">
            <div className="p-8 sm:p-10 flex flex-col h-full">
              <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-display font-bold text-primary mb-4 group-hover:text-accent transition-colors">
                Bangalore Farm Stay Review Study 2026
              </h2>
              <p className="text-muted-foreground leading-relaxed flex-grow">
                Analysis of 700 written Google reviews across seven Bangalore-area farm stays reveals what guests mention most about hospitality, food, relaxation, nature, pools and more.
              </p>
              <div className="mt-8 flex items-center text-sm font-bold text-primary group-hover:text-accent transition-colors">
                Read the full study <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </Link>
        </section>
      </div>
    </main>
  );
}
