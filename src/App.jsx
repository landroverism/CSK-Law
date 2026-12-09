import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import { MobileActionBar, ScrollProgress } from "./components/SiteChrome";
import HomePage from "./pages/HomePage";
import NotFound from "./pages/NotFound";
import { BlogListPage, BlogPostPage } from "./blog/BlogPublic";
import BlogPanel from "./blog/BlogPanel";
import { scrollToTop } from "./lib/scroll";

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    scrollToTop();
  }, [pathname]);
  return null;
}

/** Public marketing pages: header, footer and mobile quick actions. */
function MarketingLayout({ children }) {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToTopOnNavigate />
      <ScrollProgress />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}

/** Private admin workspace: no marketing chrome. */
function WorkspaceLayout({ children }) {
  return (
    <div className="workspace-shell">
      <ScrollToTopOnNavigate />
      {children}
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <MarketingLayout>
            <HomePage />
          </MarketingLayout>
        }
      />
      <Route
        path="/blog/panel"
        element={
          <WorkspaceLayout>
            <BlogPanel />
          </WorkspaceLayout>
        }
      />
      <Route
        path="/blog"
        element={
          <MarketingLayout>
            <BlogListPage />
          </MarketingLayout>
        }
      />
      <Route
        path="/blog/:slug"
        element={
          <MarketingLayout>
            <BlogPostPage />
          </MarketingLayout>
        }
      />
      <Route
        path="*"
        element={
          <MarketingLayout>
            <NotFound />
          </MarketingLayout>
        }
      />
    </Routes>
  );
}
