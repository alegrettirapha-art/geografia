import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";

import Home from "./Pages/Home/Home";
import Sobre from "./Pages/Sobre/Sobre";
import Vitrine from "./Pages/Vitrine/Vitrine";
import Cadastro from "./Pages/Produtos/Produtos";
import Contato from "./Pages/Contato/Contato";
import NotFound from "./Pages/NotFound/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/vitrine" element={<Vitrine />} />
        <Route path="/produtos" element={<Cadastro />} />
        <Route path="/contato" element={<Contato />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;