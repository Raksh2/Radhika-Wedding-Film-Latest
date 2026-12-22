import { BrowserRouter, MemoryRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

/** The online preview build has no real URLs, so it uses an in-memory router. */
const Router = import.meta.env.VITE_ROUTER === "memory" ? MemoryRouter : BrowserRouter;

export default function App() {
  return (
    <Router>
      <Navbar />
      <Home />
    </Router>
  );
}
