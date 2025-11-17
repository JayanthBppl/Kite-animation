import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import UserForm from "./components/UserForm";
import LayoutSelection from "./components/LayoutSelection";
import CameraCapture from "./components/CameraCapture";
import KiteAnimation from "./components/KiteAnimation";

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<UserForm />} />
          <Route path="/layout" element={<LayoutSelection />} />
          <Route path="/camera" element={<CameraCapture />} />
          <Route path="/animation" element={<KiteAnimation />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
