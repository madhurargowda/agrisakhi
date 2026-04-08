import { BrowserRouter, Routes, Route } from "react-router-dom";
import Splash from "./pages/Splash";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Farmer from "./pages/Farmer";
import Labourer from "./pages/Labourer";
import Service from "./pages/Service";
import PostJob from "./pages/PostJob";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/farmer" element={<Farmer />} />
        <Route path="/labourer" element={<Labourer />} />
        <Route path="/service" element={<Service />} />

        <Route path="/post-job" element={<PostJob />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;