import { useState } from "react";
import FormConta from "./components/FormConta";
import ListaContas from "./components/ListaContas";

function App() {
  const [contas, setContas] = useState([]);
  const [contaEditando, setContaEditando] = useState(null);

  const adicionarConta = (conta) => {
    setContas([...contas, conta]);
  };

  const deletarConta = (id) => {
    setContas(contas.filter((c) => c.id !== id));
  };

  const editarConta = (conta) => {
    setContaEditando(conta);
  };

  const atualizarConta = (contaAtualizada) => {
    setContas(
      contas.map((c) => (c.id === contaAtualizada.id ? contaAtualizada : c)),
    );
    setContaEditando(null);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Contas a Pagar</h1>

      <FormConta
        onAdd={adicionarConta}
        contaEditando={contaEditando}
        onUpdate={atualizarConta}
      />

      <ListaContas
        contas={contas}
        onDelete={deletarConta}
        onEdit={editarConta}
      />
    </div>
  );
}

export default App;
