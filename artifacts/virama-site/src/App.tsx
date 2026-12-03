import { lazy, Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout/Layout";

import Home from "@/pages/Home";

const Pricing        = lazy(() => import("@/pages/Pricing"));
const Gallery        = lazy(() => import("@/pages/Gallery"));
const Stay           = lazy(() => import("@/pages/Stay"));
const Events         = lazy(() => import("@/pages/Events"));
const Contact        = lazy(() => import("@/pages/Contact"));
const Photoshoots    = lazy(() => import("@/pages/Photoshoots"));
const Blog           = lazy(() => import("@/pages/Blog"));

const VillaBhk       = lazy(() => import("@/pages/stay/VillaBhk"));
const KingRooms      = lazy(() => import("@/pages/stay/KingRooms"));
const BunkerRoom     = lazy(() => import("@/pages/stay/BunkerRoom"));

const Weddings           = lazy(() => import("@/pages/events/Weddings"));
const CorporateRetreat   = lazy(() => import("@/pages/events/CorporateRetreat"));
const BirthdayParty      = lazy(() => import("@/pages/events/BirthdayParty"));
const FamilyReunion      = lazy(() => import("@/pages/events/FamilyReunion"));
const About              = lazy(() => import("@/pages/About"));
const FarmStaysInAndAroundBangalore = lazy(() => import("@/views/FarmStaysInAndAroundBangalore"));

const BestFarmStayNearBangalore          = lazy(() => import("@/pages/blog/BestFarmStayNearBangalore"));
const BirthdayPartyNearBangalore         = lazy(() => import("@/pages/blog/BirthdayPartyNearBangalore"));
const PetFriendlyFarmStayNearBangalore   = lazy(() => import("@/pages/blog/PetFriendlyFarmStayNearBangalore"));
const PreWeddingPhotoshootNearBangalore  = lazy(() => import("@/pages/blog/PreWeddingPhotoshootNearBangalore"));
const WeekendGetawayFromBangalore        = lazy(() => import("@/pages/blog/WeekendGetawayFromBangalore"));
const CorporateOutingNearBangalore       = lazy(() => import("@/pages/blog/CorporateOutingNearBangalore"));

const queryClient = new QueryClient();

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/pricing" component={Pricing} />
          <Route path="/gallery" component={Gallery} />
          <Route path="/stay" component={Stay} />
          <Route path="/stay/6bhk-villa" component={VillaBhk} />
          <Route path="/stay/king-rooms" component={KingRooms} />
          <Route path="/stay/bunker-room" component={BunkerRoom} />
          <Route path="/photoshoots" component={Photoshoots} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/best-farm-stay-near-bangalore" component={BestFarmStayNearBangalore} />
          <Route path="/blog/birthday-party-near-bangalore" component={BirthdayPartyNearBangalore} />
          <Route path="/blog/pet-friendly-farm-stay-near-bangalore" component={PetFriendlyFarmStayNearBangalore} />
          <Route path="/blog/pre-wedding-photoshoot-near-bangalore" component={PreWeddingPhotoshootNearBangalore} />
          <Route path="/blog/weekend-getaway-from-bangalore" component={WeekendGetawayFromBangalore} />
          <Route path="/blog/corporate-outing-near-bangalore" component={CorporateOutingNearBangalore} />
          <Route path="/events" component={Events} />
          <Route path="/events/weddings" component={Weddings} />
          <Route path="/events/corporate-retreat" component={CorporateRetreat} />
          <Route path="/events/birthday-party" component={BirthdayParty} />
          <Route path="/events/family-reunion" component={FamilyReunion} />
          <Route path="/contact" component={Contact} />
          <Route path="/about" component={About} />
          <Route path="/farm-stays-in-and-around-bangalore" component={FarmStaysInAndAroundBangalore} />
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
