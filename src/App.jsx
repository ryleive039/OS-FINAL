import { useState } from "react";
import Navbar from "./components/navbar";
import Profile from "./components/profile";
import About from "./components/about";
import Project from "./components/project";

function App() {
  const [currentView, setCurrentView] = useState("profile");

  return (
    <div>
      <Navbar onHomeClick={() => setCurrentView("profile")} onProjectsClick={() => setCurrentView("projects")} />
      {currentView === "profile" && <Profile onAboutClick={() => setCurrentView("about")} />}
      {currentView === "about" && <About onBackClick={() => setCurrentView("profile")} />}
      {currentView === "projects" && <Project onBackClick={() => setCurrentView("profile")} />}
    </div>
  );
}

export default App;