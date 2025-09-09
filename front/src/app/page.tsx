import Image from "next/image";


export default async function Home() {

  return (

    <div className="flex justify-center items-center min-h-screen w-full">
      <div className="card w-50 h-50 p-5 rounded-4">
        <h1 className="center"> Rotas disponíveis: </h1>
        <br></br>
        <a className="btn btn-success m-3" href="/transacao">Histórico de transações</a>
        <a className="btn btn-success m-3" href="/user">Usuários cadastrados</a>
      </div>
    </div>
    
  );
}
