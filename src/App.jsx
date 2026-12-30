import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Welcome from "./components/Welcome";
import Rooms from "./pages/Rooms";
import Booking from "./pages/Booking";
import Receptionist from "./pages/Receptionist";
import Bar from "./pages/Bar";
function Home() {
  return (
    <>
      <Hero />
      <Welcome />
    </>
  );
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/receptionist" element={<Receptionist />} />

        <Route
          path="*"
          element={
            <>
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/rooms" element={<Rooms />} />
                <Route path="/booking" element={<Booking />} />
                <Route path="*" element={<Home />} />
                <Route path="/bar" element={<Bar />} />
              </Routes>
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App;