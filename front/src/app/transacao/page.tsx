import Image from "next/image";


type Transacao = {
    id: number;
    valor: number;
    data: Date;
    tipo: string;
    parcelas: number;
    cliente_nome: string;
}

async function criarTransacao(formData: FormData){
  'use server';

  const dados = {
    valor: Number(formData.get("valor")),
    data: new Date(),
    tipo: String(formData.get("tipo")),
    parcelas: Number(formData.get("parcelas")),
    cliente_nome: String(formData.get("cliente_nome"))
  };

    fetch("http://localhost:3000/transacao", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(dados)
    });
}

async function deletarTransacao(formData: FormData){
  'use server';

  const id = (formData.get("id"));

  let url = ("http://localhost:3000/transacao/" + id);

    fetch(url, {
      method: "DELETE"
    });
}

export default async function Home() {

  const response = await fetch("http://localhost:3000/transacao")
  const transacoes = await response.json();

  return (

    <div className="flex justify-center items-center min-h-screen w-full">
      <div className="card w-50 h-50 p-5 rounded-4">
        <h1 className="center"> Transações: </h1>
        <br></br>
        {transacoes.map((transacao: Transacao) => (
          <div key={transacao.id} className="mb-2">
            <p>Id: {transacao.id}</p>
            <p>Valor: {transacao.valor}</p>
            <p>Data: {transacao.data.toString()}</p>
            <p>Tipo: {transacao.tipo}</p>
            <p>Parcelas: {transacao.parcelas}</p>
            <p>Cliente: {transacao.cliente_nome}</p>
            <p className="w-100">-------------------------------------------------------------------------------------------</p>
          </div>
        ))}
      </div>
      <div className="card ml-3 p-5 rounded-4">
        <h3 className="center">Nova transação:</h3>
        <form action={(criarTransacao)}><br></br>
              <span className="text-black">Valor:</span><input className="input-group-text mb-3" type="text" name="valor"/>
              <span className="text-black">Tipo:</span><input className="input-group-text mb-3" type="text" name="tipo"/>
              <span className="text-black">Parcelas:</span><input className="input-group-text mb-3" type="text" name="parcelas"/>
              <span className="text-black">Nome do Cliente:</span><input className="input-group-text mb-3" type="text" name="cliente_nome"/>
              <button className="btn btn-success" type="submit">Confirmar transação</button>
              <a className="btn btn-success m-3" href="/">Voltar para a home</a>
        </form>
        <h3>Deletar transação:</h3>
        <form action={(deletarTransacao)}>
            <span className="text-black">Id da transação:</span><input className="input-group-text mb-3" type="text" name="id"/>
            <button className="btn btn-danger" type="submit">Deletar</button>
        </form>
      </div>
    </div>
    
  );
}
