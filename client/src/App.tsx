import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { StayProvider } from "./contexts/StayContext";
import Home from "./pages/Home";
import Listing from "./pages/Listing";
import Booking from "./pages/Booking";
import NotFound from "./pages/NotFound";
function Router() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/listing/:id" component={Listing} />
      <Route path="/booking/:id" component={Booking} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}
export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <StayProvider>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Router />
          <Toaster />
        </StayProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
