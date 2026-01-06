import { BrowserRouter, Route, Routes } from "react-router-dom"
import About from "./Components/About"
import Home from "./Components/Home"
import Master from "./Components/Master"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Master />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App