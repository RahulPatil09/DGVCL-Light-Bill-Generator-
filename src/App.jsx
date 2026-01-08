import React from "react";
import Form from "./Components/Form";
import Bill from "./Components/Bill";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Form />} />
      <Route path="/bill" element={<Bill />} />
    </Routes>
  );
}

export default App;

