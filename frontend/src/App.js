// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import HomePage from "./pages/HomePage";
// import WateringPage from "./pages/WateringPage";
// import FertilizerPage from "./pages/FertilizerPage";
// import DiseasePage from "./pages/DiseasePage";
// import GrowthPage from "./pages/GrowthPage";
// import './styles/main.css';


// function App() {
//   return (
//     <Router>
//       <div>
//         {/* Navigation Bar */}
//         <nav>
//           <ul>
//             <li><Link to="/">Home</Link></li>
//             <li><Link to="/watering">Watering</Link></li>
//             <li><Link to="/fertilizer">Fertilizer</Link></li>
//             <li><Link to="/disease">Disease</Link></li>
//             <li><Link to="/growth">Growth</Link></li>
//           </ul>
//         </nav>

//         {/* Page Routes */}
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/watering" element={<WateringPage />} />
//           <Route path="/fertilizer" element={<FertilizerPage />} />
//           <Route path="/disease" element={<DiseasePage />} />
//           <Route path="/growth" element={<GrowthPage />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;


// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Sidebar from "./components/Sidebar";
// import HomePage from "./pages/HomePage";
// import WateringPage from "./pages/WateringPage";
// import FertilizerPage from "./pages/FertilizerPage";
// import DiseasePage from "./pages/DiseasePage";
// import GrowthPage from "./pages/GrowthPage";
// import './styles/main.css';

// function App() {
//   return (
//     <Router>
//       <Sidebar />
//       <div className="page-content">
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           <Route path="/watering" element={<WateringPage />} />
//           <Route path="/fertilizer" element={<FertilizerPage />} />
//           <Route path="/disease" element={<DiseasePage />} />
//           <Route path="/growth" element={<GrowthPage />} />
//         </Routes>
//       </div>
//       <div className="leaf-container">
//       <div className="leaf leaf1">🍃</div>
//       <div className="leaf leaf2">🍂</div>
//       <div className="leaf leaf3">🍃</div>
//       </div>

//     </Router>
//   );
// }

// export default App;



// frontend/src/App.js

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import HomePage from "./pages/HomePage";
import WateringPage from "./pages/WateringPage";
import FertilizerPage from "./pages/FertilizerPage";
import DiseasePage from "./pages/DiseasePage";
import GrowthPage from "./pages/GrowthPage";
import './styles/main.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Sidebar Navigation */}
        <Sidebar />
        
        {/* Main Content Area */}
        <div className="page-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/watering" element={<WateringPage />} />
            <Route path="/fertilizer" element={<FertilizerPage />} />
            <Route path="/disease" element={<DiseasePage />} />
            <Route path="/growth" element={<GrowthPage />} />
          </Routes>
        </div>

        {/* Animated Floating Leaves */}
        <div className="leaf-container">
          <div className="leaf leaf1">🍃</div>
          <div className="leaf leaf2">🍂</div>
          <div className="leaf leaf3">🍃</div>
          <div className="leaf leaf4">🌿</div>
          <div className="leaf leaf5">🍂</div>
        </div>
      </div>
    </Router>
  );
}

export default App;