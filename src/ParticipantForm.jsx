import React, { useState } from "react";

const ParticipantForm = ({ addParticipant }) => {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() === "") return;
    if (!addParticipant(name.trim())) {
      setError("Ya existe un participante con ese nombre");
      return;
    }
    setError("");
    setName("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nombre del participante"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          setError("");
        }}
      />
      <button type="submit">Agregar</button>
      {error && <p>{error}</p>}
    </form>
  );
};

export default ParticipantForm;
