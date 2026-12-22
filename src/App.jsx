import React, { useState, useEffect } from "react";
import SolarHome from "./SolarHome";
import PrivacyPolicy from "./PrivacyPolicy";

export default function App() {
  const [page, setPage] = useState(
    window.location.pathname === "/privacy-policy" ? "privacy" : "home"
  );

  useEffect(() => {
    const onPopState = () => {
      setPage(
        window.location.pathname === "/privacy-policy" ? "privacy" : "home"
      );
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigateTo = (path, targetPage) => {
    window.history.pushState({}, "", path);
    setPage(targetPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (page === "privacy") {
    return <PrivacyPolicy onBack={() => navigateTo("/", "home")} />;
  }

  return <SolarHome onOpenPrivacy={() => navigateTo("/privacy-policy", "privacy")} />;
}
