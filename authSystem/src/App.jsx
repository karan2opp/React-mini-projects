import { BrowserRouter, Routes, Route } from "react-router-dom";

import AUTH from "./AUTH";
import Profile from "./Profile";
import SpeechToText from "./SpeechToText";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AUTH />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/speech" element={<SpeechToText />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;