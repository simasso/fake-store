import "./App.css";
import { Home } from "./pages/Home";
import { Category } from "./pages/Category";
import { Routes, Route } from "react-router";
import { MainLayout } from "./assets/layouts/MainLayout";

function App() {
  return (
    <Routes>
      {/* Routes-Container definiert alle verfügbaren Routen */}
      {/* Parent-Route mit MainLayout als Wrapper */}
      <Route path="/" element={<MainLayout />}>
        {/* index-Route wird bei exakt "/" angezeigt */}
        <Route index element={<Home />} />
        {/* Dynamische Route mit Parameter :slug */}
        <Route path="/category/:slug" element={<Category />} />
        {/* Catch-all Route für nicht existierende Pfade */}
        <Route path="*" element={<h1>Not Found</h1>} />
      </Route>
    </Routes>
  );
}

export default App;
