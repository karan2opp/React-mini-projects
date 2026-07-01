import { BrowserRouter, Routes, Route } from "react-router-dom";

import AUTH from "./AUTH";
import Profile from "./Profile";
import Todo from "./Todo";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AUTH />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/todo" element={<Todo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;