import { useState, useEffect } from "react";

export default function FormConta({ onAdd, contaEditando, onUpdate }) {
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");

  useEffect(() => {
    if (contaEditando) {
      //linha para tirar o erro de setDescicao
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDescricao(contaEditando.descricao || "");
      setValor(contaEditando.valor || "");
    } else {
      // Serve para limpar quando não estiver editando
      setDescricao("");
      setValor("");
    }
  }, [contaEditando]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!descricao || !valor) return;

    if (contaEditando) {
      onUpdate({
        ...contaEditando,
        descricao,
        valor,
      });
    } else {
      onAdd({
        id: Date.now(),
        descricao,
        valor,
      });
    }

    setDescricao("");
    setValor("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Descrição"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />

      <input
        type="number"
        placeholder="Valor"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />

      <button type="submit">{contaEditando ? "Atualizar" : "Adicionar"}</button>
    </form>
  );
}
