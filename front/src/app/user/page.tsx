import Image from "next/image";


type User = {
    id: number;
    nome: string;
    email: string;
}

async function criarUser(formData: FormData){
  'use server';

  const dados = {
    nome: String(formData.get("nome")),
    email: String(formData.get("email")),
    senha: String(formData.get("senha"))
  };

    fetch("http://localhost:3000/user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(dados)
    });
}

async function deletarUser(formData: FormData){
  'use server';

  const id = (formData.get("id"));

  let url = ("http://localhost:3000/user/" + id);

    fetch(url, {
      method: "DELETE"
    });
}


export default async function Home() {

  const response = await fetch("http://localhost:3000/user")
  const users = await response.json();

  return (

    <div className="flex justify-center items-center min-h-screen w-full">
      <div className="card w-50 h-50 p-5 rounded-4">
        <h1 className="center"> Usuários cadastrados: </h1>
        <br></br>
        {users.map((user: User) => (
          <div key={user.id} className="mb-2">
            <p>Id: {user.id}</p>
            <p>Nome: {user.nome}</p>
            <p>Email: {user.email}</p>
            <p className="w-100">-------------------------------------------------------------------------------------------</p>
          </div>
        ))}
      </div>
      <div className="card ml-3 p-5 rounded-4">
        <h3 className="center">Novo usuário:</h3>
        <form action={(criarUser)}><br></br>
              <span className="text-black">Nome:</span><input className="input-group-text mb-3" type="text" name="nome"/>
              <span className="text-black">Email:</span><input className="input-group-text mb-3" type="text" name="email"/>
              <span className="text-black">Senha:</span><input className="input-group-text mb-3" type="text" name="senha"/>
              <button className="btn btn-success" type="submit">Criar usuário</button>
              <a className="btn btn-success m-3" href="/">Voltar para a home</a>
        </form>
        <h3>Deletar usuário:</h3>
        <form action={(deletarUser)}>
            <span className="text-black">Id du usuário:</span><input className="input-group-text mb-3" type="text" name="id"/>
            <button className="btn btn-danger" type="submit">Deletar</button>
        </form>
      </div>
    </div>
    
  );
}
