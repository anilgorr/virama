import Link from "next/link";

const DATASET = [
  { theme: "Service / hospitality / hosts", count: 429, percent: "61.3%" },
  { theme: "Food / meals", count: 396, percent: "56.6%" },
  { theme: "Peace / relaxation / escape", count: 361, percent: "51.6%" },
  { theme: "Family / friends / groups", count: 284, percent: "40.6%" },
  { theme: "Rooms / comfort", count: 250, percent: "35.7%" },
  { theme: "Nature / greenery / scenery", count: 233, percent: "33.3%" },
  { theme: "Cleanliness / maintenance", count: 211, percent: "30.1%" },
  { theme: "Weekend / getaway / outing", count: 201, percent: "28.7%" },
  { theme: "Pet friendliness", count: 107, percent: "15.3%" },
  { theme: "Swimming pool", count: 101, percent: "14.4%" },
  { theme: "Activities / recreation", count: 99, percent: "14.1%" },
  { theme: "Proximity / accessibility", count: 80, percent: "11.4%" },
  { theme: "Value / price", count: 54, percent: "7.7%" },
  { theme: "Privacy / exclusivity", count: 37, percent: "5.3%" },
];

export default function ResearchStudy() {
  return (
    <main className="w-full bg-background pb-20">
      <article>
        {/* HERO */}
        <header className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-secondary/30 border-b border-border">
          <div className="max-w-4xl mx-auto text-center">
            <nav aria-label="Breadcrumb" className="mb-8 flex justify-center">
              <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                </li>
                <li>
                  <span className="text-muted-foreground/50">/</span>
                </li>
                <li>
                  <Link href="/research" className="hover:text-primary transition-colors">Research</Link>
                </li>
                <li>
                  <span className="text-muted-foreground/50">/</span>
                </li>
                <li aria-current="page" className="font-medium text-foreground truncate max-w-[200px] sm:max-w-none">
                  Bangalore Farm Stay Review Study 2026
                </li>
              </ol>
            </nav>

            <span className="inline-block bg-primary/10 text-primary text-xs font-bold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">
              Research Report
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary mb-6 leading-tight">
              What Guests Mention Most About Farm Stays Near Bangalore
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-12">
              Virama analyzed 700 written Google reviews across seven Bangalore-area farm stays to understand which aspects of the experience reviewers discuss most frequently.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-10">
              <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex flex-col items-center justify-center">
                <span className="text-4xl md:text-5xl font-bold text-accent mb-2">700</span>
                <span className="text-sm font-semibold text-primary uppercase tracking-wide">Written Reviews</span>
              </div>
              <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex flex-col items-center justify-center">
                <span className="text-4xl md:text-5xl font-bold text-accent mb-2">7</span>
                <span className="text-sm font-semibold text-primary uppercase tracking-wide">Farm Stays</span>
              </div>
              <div className="bg-card p-6 rounded-2xl shadow-sm border border-border flex flex-col items-center justify-center">
                <span className="text-4xl md:text-5xl font-bold text-accent mb-2">14</span>
                <span className="text-sm font-semibold text-primary uppercase tracking-wide">Review Themes</span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground font-medium">
              Research conducted: September 2026
            </p>
          </div>
        </header>

        {/* CONTENT */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          
          {/* INTRODUCTION */}
          <section className="prose prose-lg prose-p:text-muted-foreground prose-headings:text-primary max-w-none mb-16">
            <p className="text-2xl font-display font-semibold text-primary mb-6">
              700 Reviews. Seven Farm Stays. One Question.
            </p>
            <p>
              What do people actually talk about after staying at a farm stay near Bangalore?
            </p>
            <p>
              Swimming pools, activities and amenities are prominent in farm-stay marketing. But an analysis of public guest reviews suggests that the aspects people discuss most often are different.
            </p>
            <p>
              Virama analyzed 700 written Google reviews across seven farm stays in and around Bangalore, using an equal sample of the 100 most recent written reviews available for each property.
            </p>
            <p>
              The analysis found that hospitality, food and the opportunity to relax or escape city life were the three most frequently discussed themes.
            </p>
          </section>

          {/* PRIMARY FINDING */}
          <section className="mb-20">
            <div className="bg-primary/5 rounded-3xl p-8 sm:p-12 border border-primary/10">
              <span className="block text-6xl sm:text-7xl font-bold text-accent mb-6 leading-none">
                61.3%
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-primary mb-6">
                Hospitality Appeared in More Than 60% of Reviews
              </h2>
              <div className="text-lg text-foreground space-y-4 mb-8">
                <p>Of the 700 reviews analyzed:</p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li><strong className="text-foreground">61.3%</strong> mentioned service, hospitality, hosts or staff.</li>
                  <li><strong className="text-foreground">56.6%</strong> mentioned food or meals.</li>
                  <li><strong className="text-foreground">51.6%</strong> mentioned peace, relaxation or escaping city life.</li>
                </ul>
                <p className="text-muted-foreground pt-4">
                  By comparison, 14.4% explicitly mentioned a swimming pool.
                </p>
                <p className="font-semibold text-primary">
                  Hospitality-related language therefore appeared more than four times as often as swimming-pool mentions.
                </p>
              </div>
              <div className="bg-card p-5 rounded-xl border border-border text-sm text-muted-foreground italic">
                This does not mean guests do not value swimming pools. Review mentions are not the same as stated preferences. The study measures which aspects of a stay reviewers chose to discuss in their written reviews.
              </div>
            </div>
          </section>

          {/* MAIN DATA TABLE + CHART */}
          <section className="mb-20">
            <h2 className="text-3xl font-display font-bold text-primary mb-8 text-center sm:text-left">
              What Reviewers Mentioned Most
            </h2>
            
            {/* CSS Horizontal Bar Chart */}
            <figure
              aria-label="Share of 700 reviews mentioning each of 14 farm-stay themes"
              className="mb-12 bg-card p-6 sm:p-8 rounded-2xl border border-border shadow-sm"
            >
              <div className="space-y-5">
                {DATASET.map((item) => (
                  <div key={item.theme} className="flex flex-col sm:flex-row items-start sm:items-center w-full group">
                    <div className="w-full sm:w-[35%] mb-2 sm:mb-0 font-medium text-sm text-foreground pr-4">
                      {item.theme}
                    </div>
                    <div className="w-full sm:w-[65%] flex items-center h-8">
                      <div className="bg-secondary h-full flex-grow rounded-md overflow-hidden relative">
                        {/* 
                          Using a pseudo inline style for width percentage to render server-side
                          without client JS chart libraries. 
                        */}
                        <div 
                          className="bg-primary h-full rounded-md transition-all duration-500 group-hover:bg-accent" 
                          style={{ width: item.percent }} 
                        />
                      </div>
                      <div className="ml-4 font-bold text-sm w-12 text-right text-primary">
                        {item.percent}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </figure>

            {/* HTML Table (Accessible/Crawlable fallback) */}
            <div className="overflow-x-auto rounded-xl border border-border shadow-sm mb-6">
              <table className="w-full text-sm text-left">
                <thead className="bg-secondary/50 text-primary">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-bold">Theme</th>
                    <th scope="col" className="px-6 py-4 font-bold text-right">Reviews mentioning theme</th>
                    <th scope="col" className="px-6 py-4 font-bold text-right">Share of 700 reviews</th>
                  </tr>
                </thead>
                <tbody className="bg-card">
                  {DATASET.map((item, i) => (
                    <tr key={item.theme} className={`border-t border-border ${i % 2 === 0 ? "bg-card" : "bg-secondary/20"}`}>
                      <td className="px-6 py-4 font-medium text-foreground">{item.theme}</td>
                      <td className="px-6 py-4 text-muted-foreground text-right">{item.count}</td>
                      <td className="px-6 py-4 font-semibold text-primary text-right">{item.percent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <p className="text-sm text-muted-foreground italic">
              A single review could be assigned to more than one theme, so percentages should not be added together.
            </p>
          </section>

          {/* FINDING SECTIONS */}
          <div className="space-y-16 mb-20">
            <section>
              <h2 className="text-2xl font-display font-bold text-primary mb-4">
                Hospitality Dominates the Conversation
              </h2>
              <div className="prose prose-lg prose-p:text-muted-foreground max-w-none">
                <p>Hospitality was the most frequently detected theme in the study.</p>
                <p>429 of 700 reviews — 61.3% — contained language related to service, hospitality, hosts, staff, caretakers, friendliness or helpfulness.</p>
                <p>That suggests that the human side of a farm-stay experience generates a substantial share of what reviewers choose to write about afterward.</p>
                <p>The finding appeared across multiple properties rather than being restricted to Virama.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-display font-bold text-primary mb-4">
                Food Is Almost as Prominent as Hospitality
              </h2>
              <div className="prose prose-lg prose-p:text-muted-foreground max-w-none">
                <p>Food appeared in 396 reviews, or 56.6% of the sample.</p>
                <p>The theme included references to food, meals, breakfast, lunch, dinner, home-cooked food, chefs, cooking, barbecue and related dining experiences.</p>
                <p>Farm-stay marketing often focuses heavily on facilities and scenery, but the review data shows that the meal experience frequently becomes part of what guests remember and describe.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-display font-bold text-primary mb-4">
                The Escape From City Life Is Central to the Experience
              </h2>
              <div className="prose prose-lg prose-p:text-muted-foreground max-w-none">
                <p>361 reviews — 51.6% — contained language associated with peace, relaxation, serenity, quiet, unwinding, rejuvenation, getaways or escaping city life.</p>
                <p>This was one of the clearest patterns in the dataset.</p>
                <p>Reviewers frequently described farm stays not simply as accommodation, but as places to slow down, spend time away from the city and reconnect with quieter surroundings.</p>
                <p>This is particularly relevant to Bangalore residents looking for short weekend breaks rather than conventional destination holidays.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-display font-bold text-primary mb-4">
                Farm Stays Are Strongly Social Experiences
              </h2>
              <div className="prose prose-lg prose-p:text-muted-foreground max-w-none">
                <p>References to family, friends, children, groups, teams or get-togethers appeared in 40.6% of reviews.</p>
                <p>This indicates that a significant part of the farm-stay experience around Bangalore revolves around shared stays.</p>
                <p>Family weekends, groups of friends, celebrations and small team outings all appear repeatedly in review language.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-display font-bold text-primary mb-4">
                Nature Matters, But So Does Comfort
              </h2>
              <div className="prose prose-lg prose-p:text-muted-foreground max-w-none">
                <p>Nature, greenery, trees, gardens, birds, scenery and related language appeared in 33.3% of reviews.</p>
                <p>At the same time, rooms, cottages, beds, bathrooms and comfort appeared in 35.7%.</p>
                <p>The two findings together suggest that reviewers often discuss both the rural environment and the quality of the accommodation.</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-display font-bold text-primary mb-4">
                Pools Get Attention — But Much Less Than Hospitality or Food
              </h2>
              <div className="prose prose-lg prose-p:text-muted-foreground max-w-none">
                <p>Swimming pools appeared explicitly in 101 of the 700 reviews, or 14.4%.</p>
                <p>That is meaningful, but significantly lower than hospitality at 61.3%, food at 56.6%, or peace and relaxation at 51.6%.</p>
                <p>The finding should not be interpreted as evidence that pools are unimportant in booking decisions. The study did not measure booking conversion or ask guests to rank amenities.</p>
                <p>It shows something narrower: when people voluntarily write about their farm-stay experience, hospitality, food and relaxation appear considerably more often in the text than swimming pools.</p>
                <p className="text-sm">
                  Related context: Virama also publishes a practical guide to choosing a{" "}
                  <Link href="/farm-stay-with-pool-near-bangalore" className="text-accent font-semibold hover:underline">
                    farm stay near Bangalore with a pool
                  </Link>.
                </p>
              </div>
            </section>
          </div>

          <hr className="border-border my-16" />

          {/* METHODOLOGY */}
          <section className="mb-16">
            <h2 className="text-3xl font-display font-bold text-primary mb-8">
              Methodology
            </h2>

            <div className="space-y-12">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Property Selection</h3>
                <div className="prose prose-p:text-muted-foreground max-w-none mb-6">
                  <p>The study covers seven farm-stay or farm-stay-style properties serving the wider Bangalore weekend-travel market.</p>
                </div>
                
                <div className="overflow-x-auto rounded-xl border border-border shadow-sm mb-6">
                  <table className="w-full text-sm text-left">
                    <tbody className="bg-card">
                      <tr className="border-t border-border bg-secondary/10">
                        <td className="px-6 py-4 font-medium text-foreground">Virama Farm Stay</td>
                        <td className="px-6 py-4 text-muted-foreground text-right">100</td>
                      </tr>
                      <tr className="border-t border-border">
                        <td className="px-6 py-4 font-medium text-foreground">Roy Farm Bangalore</td>
                        <td className="px-6 py-4 text-muted-foreground text-right">100</td>
                      </tr>
                      <tr className="border-t border-border bg-secondary/10">
                        <td className="px-6 py-4 font-medium text-foreground">The Little Ranch</td>
                        <td className="px-6 py-4 text-muted-foreground text-right">100</td>
                      </tr>
                      <tr className="border-t border-border">
                        <td className="px-6 py-4 font-medium text-foreground">Sattva Farmstay</td>
                        <td className="px-6 py-4 text-muted-foreground text-right">100</td>
                      </tr>
                      <tr className="border-t border-border bg-secondary/10">
                        <td className="px-6 py-4 font-medium text-foreground">Prakruti Farms</td>
                        <td className="px-6 py-4 text-muted-foreground text-right">100</td>
                      </tr>
                      <tr className="border-t border-border">
                        <td className="px-6 py-4 font-medium text-foreground">Yash Farm Stays</td>
                        <td className="px-6 py-4 text-muted-foreground text-right">100</td>
                      </tr>
                      <tr className="border-t border-border bg-secondary/10">
                        <td className="px-6 py-4 font-medium text-foreground">Sambhrama Organic Farm Stay at Channapatna</td>
                        <td className="px-6 py-4 text-muted-foreground text-right">100</td>
                      </tr>
                      <tr className="border-t-2 border-border bg-card">
                        <td className="px-6 py-4 font-bold text-primary">Total</td>
                        <td className="px-6 py-4 font-bold text-primary text-right">700</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="prose prose-p:text-muted-foreground max-w-none">
                  <p>Properties were required to fall within the wider Bengaluru-area weekend-travel geography, operate as a farm stay or closely comparable farm-based stay, and have at least 100 written public Google reviews available for analysis.</p>
                  <p>Properties outside the geographic scope and properties without 100 written reviews were excluded from the final equal-weight sample.</p>
                  <p>Using 100 reviews per property prevents properties with substantially larger review volumes from dominating the aggregate results.</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Review Selection</h3>
                <div className="prose prose-p:text-muted-foreground max-w-none">
                  <p>The research uses the 100 most recent written Google reviews available for each included property.</p>
                  <p>Reviews without written text were not used in the thematic analysis.</p>
                  <p>Duplicate review IDs were removed before analysis.</p>
                  <p>The selected review set spans multiple years through September 2026, with data collected in September 2026.</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Theme Classification</h3>
                <div className="prose prose-p:text-muted-foreground max-w-none">
                  <p>Review text was analyzed against a predefined theme dictionary covering 14 areas.</p>
                  <p>For example, the hospitality theme included terms and phrases associated with service, hosts, staff, caretakers, friendliness and helpfulness.</p>
                  <p>The food theme included references to food, meals, breakfast, lunch, dinner, home-cooked meals and related dining language.</p>
                  <p>The peace and relaxation theme included language such as peaceful, serene, calm, quiet, relaxing, unwind, rejuvenate, escape and getaway.</p>
                  <p>A review could match multiple themes.</p>
                  <p>The percentages therefore describe the share of reviews mentioning each theme, not mutually exclusive categories.</p>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">What the Study Measures</h3>
                <div className="prose prose-p:text-muted-foreground max-w-none">
                  <p>This research measures what reviewers mention in written Google reviews.</p>
                  <p>It does not directly measure which feature caused someone to book a property, which amenity they consider most important, or how satisfied they were with every individual feature.</p>
                  <p>Review frequency should therefore not be interpreted as a direct preference ranking.</p>
                </div>
              </div>
            </div>
          </section>

          <hr className="border-border my-16" />

          {/* LIMITATIONS */}
          <section className="mb-16">
            <h2 className="text-2xl font-display font-bold text-primary mb-6">
              Research Limitations
            </h2>
            <div className="prose prose-p:text-muted-foreground max-w-none">
              <p>The study is based on publicly available Google review text and has several limitations.</p>
              <p>Reviewers are self-selecting and are not necessarily representative of every farm-stay guest in Bangalore.</p>
              <p>The seven-property sample does not represent every farm stay near Bangalore.</p>
              <p>Automated rule-based thematic classification can miss unusual wording or classify some phrases imperfectly.</p>
              <p>Google reviews can be edited, removed or added after the research date.</p>
              <p>The study analyzes aggregate review themes and does not rank or score individual properties.</p>
              <p>The results should therefore be interpreted as a snapshot of recurring themes in public review text rather than a comprehensive survey of Bangalore travelers.</p>
            </div>
          </section>

          <hr className="border-border my-16" />

          {/* VIRAMA CONTEXT */}
          <section className="mb-16 bg-secondary/20 p-8 rounded-3xl border border-border">
            <h2 className="text-2xl font-display font-bold text-primary mb-4">
              About Virama Farm Stay
            </h2>
            <div className="prose prose-p:text-muted-foreground max-w-none">
              <p>
                Virama Farm Stay is located in Magadi Taluk, Karnataka and serves guests looking for a private <Link href="/" className="text-accent font-semibold hover:underline">farm stay near Bangalore</Link>.
              </p>
              <p>
                Virama publishes research into farm-stay experiences, guest expectations and weekend travel behavior to better understand what city travelers value when choosing rural stays.
              </p>
            </div>
          </section>

        </div>
      </article>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-8 text-center">
        <div className="rounded-3xl border border-border bg-secondary/20 p-8 sm:p-10">
          <h2 className="text-2xl font-display font-bold text-primary mb-4">
            Looking for a peaceful farm stay near Bangalore?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Escape the city for a private stay surrounded by nature at Virama Farm Stay.
          </p>
          <a href="https://virama.in/" className="inline-flex items-center justify-center rounded-full border border-primary px-6 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
            Explore Virama
          </a>
        </div>
      </section>
    </main>
  );
}
