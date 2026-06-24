import LandingPage     from "./pages/LandingPage.jsx";
import WishViewPage    from "./pages/WishViewPage.jsx";
import HowItWorksPage  from "./pages/HowItWorksPage.jsx";
import GalleryPage     from "./pages/GalleryPage.jsx";

const App = () => {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, "");

  if (path === "how-it-works") return <HowItWorksPage />;
  if (path === "gallery")      return <GalleryPage />;

  if (path) {
    const slug = path.startsWith("wish/") ? path.replace(/^wish\//, "") : path;
    return <WishViewPage slug={slug} />;
  }

  return <LandingPage />;
};

export default App;
