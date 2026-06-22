import "@/App.css";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Home from "@/pages/Home";
import { Toaster } from "@/components/ui/sonner";

function App() {
  useEffect(() => {
    const removeBadge = () => {
      const b = document.getElementById("emergent-badge");
      if (b && b.parentNode) b.parentNode.removeChild(b);
    };
    removeBadge();
    // re-check in case the badge is re-injected
    const interval = setInterval(removeBadge, 500);
    const stopAt = setTimeout(() => clearInterval(interval), 5000);
    return () => {
      clearInterval(interval);
      clearTimeout(stopAt);
    };
  }, []);

  return (
    <div className="App">
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
          <Toaster position="bottom-right" />
        </BrowserRouter>
      </LanguageProvider>
    </div>
  );
}

export default App;
