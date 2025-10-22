import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Pacientes from "./pages/Pacientes";
import Agenda from "./pages/Agenda";
import Chat from "./pages/Chat";
import "./index.css";

function App() {
  return (
    <Router>
      <div className="container">
        {/* Menu lateral */}
        <aside className="sidebar">
          <h1 className="title">Clínica</h1>
          <nav>
            <Link to="/pacientes" className="nav-link">
              Pacientes
            </Link>
            <Link to="/agenda" className="nav-link">
              Agenda
            </Link>
            <Link to="/chat" className="nav-link">
              Chat
            </Link>
          </nav>
        </aside>

        {/* Área principal */}
        <main className="main">
          <Routes>
            <Route path="/pacientes" element={<Pacientes />} />
            <Route path="/agenda" element={<Agenda />} />
            <Route path="/chat" element={<Chat />} />
            <Route
              path="*"
              element={<h2>Bem-vindo! Selecione uma opção no menu.</h2>}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
