import React, { useEffect, useState } from "react";
import "./App.css";
import ParticipantForm from "./ParticipantForm";
import ExpenseTable from "./ExpenseTable";
import CalculateDebts from "./CalculateDebts";
import Footer from "./Footer"; // Importa el Footer

const STORAGE_KEY = "participants";

const loadParticipants = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (!Array.isArray(saved)) return [];
        return saved
            .filter((p) => p && typeof p.name === "string" && Number.isFinite(p.expense) && p.expense >= 0)
            .map(({ name, expense }) => ({ name, expense }));
    } catch {
        return [];
    }
};

const App = () => {
    const [participants, setParticipants] = useState(loadParticipants);

    useEffect(() => {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(participants.map(({ name, expense }) => ({ name, expense })))
            );
        } catch {
            // Storage unavailable (private mode, quota): keep working in memory
        }
    }, [participants]);

    const addParticipant = (name) => {
        const exists = participants.some(
            (p) => p.name.toLowerCase() === name.toLowerCase()
        );
        if (exists) return false;
        setParticipants([...participants, { name, expense: 0 }]);
        return true;
    };

    const removeParticipant = (index) => {
        const newParticipants = participants.filter((_, i) => i !== index);
        setParticipants(newParticipants);
    };

    const clearParticipants = () => {
        if (window.confirm("¿Borrar todos los participantes y sus gastos?")) {
            setParticipants([]);
        }
    };

    const updateExpense = (index, expense, input) => {
        // No permitir valores negativos
        if (expense < 0) return;

        const newParticipants = [...participants];
        newParticipants[index] = { ...newParticipants[index], expense, input };
        setParticipants(newParticipants);
    };

    const handleExpenseChange = (index, event) => {
        const newValue = parseFloat(event.target.value.replace('$', '').trim());
        if (!isNaN(newValue)) {
            updateExpense(index, newValue);
        }
    };

    return (
        <div className="container">
            <h1>División de Gastos</h1>
            <ParticipantForm addParticipant={addParticipant} />
            {participants.length > 0 && (
                <ExpenseTable
                    participants={participants}
                    updateExpense={updateExpense}
                    removeParticipant={removeParticipant}
                    handleExpenseChange={handleExpenseChange} // Pasa la función al componente
                />
            )}
            {participants.length > 0 && (
                <button type="button" onClick={clearParticipants}>
                    Empezar de nuevo
                </button>
            )}
            <CalculateDebts participants={participants} />
            <Footer /> {/* Añade el Footer */}
        </div>
    );
};

export default App;
