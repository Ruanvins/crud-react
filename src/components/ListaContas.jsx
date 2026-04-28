export default function ListaContas({ contas, onDelete, onEdit }) {
  return (
    <ul>
      {contas.map((conta) => (
        <li key={conta.id}>
          {conta.descricao} - R$ {Number(conta.valor).toFixed(2)}
          <button onClick={() => onEdit(conta)}>Editar</button>
          <button onClick={() => onDelete(conta.id)}>Excluir</button>
        </li>
      ))}
    </ul>
  );
}
