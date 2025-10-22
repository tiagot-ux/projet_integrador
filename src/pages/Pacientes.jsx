import React, { useState } from "react";

function Pacientes() {
  const [pacientes, setPacientes] = useState([]);
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [telefone, setTelefone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nome || !idade || !telefone) return;

    const novoPaciente = { nome, idade, telefone };
    setPacientes([...pacientes, novoPaciente]);

    // Limpar inputs
    setNome("");
    setIdade("");
    setTelefone("");
  };

  return (
    <div>
      <h2>Pacientes</h2>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          type="number"
          placeholder="Idade"
          value={idade}
          onChange={(e) => setIdade(e.target.value)}
        />
        <input
          type="text"
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
        />
        <button type="submit">Adicionar Paciente</button>
      </form>

      <h3>Lista de Pacientes</h3>
      <ul>
        {pacientes.map(({ nome, idade, telefone, p, index }) => (
          <li key={index}>
            {nome} - {idade} anos - {telefone}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Pacientes;
