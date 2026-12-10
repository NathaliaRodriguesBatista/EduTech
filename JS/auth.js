const formCadastro = document.getElementById("formCadastro");

//CRIA UMA VARIAVEL PARA RECEBER A URL DA REQUISISCAO API
const API_URL = "http://localhost:3000"
//Use localhost para desenvolvimento local
//Use o link do Render para producao / quando publicar o site

if(formCadastro){
    formCadastro.addEventListener("submit", function(evento){
      evento.preventDefault() // Evita que o form atualize a pagina

      const nome = document.getElementById("nomeCadastro").value;
      const email = document.getElementById("emailCadastro").value;
      const senha = document.getElementById("senhaCadastro").value;
      const confirmarsenha = document.getElementById("confirmarSenhaCadastro").value;
      const mensagem = document.getElementById("mensagemCadastro");

      //acessar o paragrafo e limpar ele
       mensagem.textContent = ""

      // VALIDACAO - Campo vazio > interrompe
      if(!nome || !email || !senha || !confirmarsenha) {
         mensagem.textContent = "Preencha todos os campos"
         return
      }
      // VALIDACAO - Senhas diferentes > interrompe
      if(senha !== confirmarsenha){
         mensagem.textContent = "Porfavor digitar senhas iguais e corretas."
         return
      }
    })

    try {
       //Envair os dados para o servidor
        const resposta = fetch(`${API_URL}/cadastro`, {
          method: "POST",
          headers: {"Content-Type":"application/json"},
          body: JSON.stringify({nome,email,senha})
        });

        //LE A RESPOSTA COMO OBJETO JS
        const dados = resposta.json();

        //Exibe mensagem de sucesso JS
        mensagem.textContent = dados.mensagem || dados.erro

        // 200 - 299 = sucesso > limpa o form
        if(resposta.ok) {
            formCadastro.resert()
        }

        } catch(erro) {
           mensagem.textContent = erro
    }
}


const formLogin = document.getElementById("formLogin")

if(formLogin){
  // Escuta o envio do form
  formLogin.addEventListener("submit", function(event) {
    event.preventDefault(); //CANCELA O RECARREGAMENTO

  // Le o que o usario digitou
  const email = document.getElementById("emailLogin").value;
  const senha = document.getElementById("senhaLogin").value;
  const mensagem = document.getElementById("mensagemLogin");
  mensagem.textContent = ""; //APAGA MENSAGEM NO PARAGRAFO

  // VALIDACAO DE CAMPOS OBRIGATORIOS
  if(!email || !senha){
     mensagem.textContent = "Preenche e-mail e senha"
     return
  }

})

}