
const ctaButton = document.getElementById("ctaButton");


const formContato = document.getElementById("formContato");
const inputNome = document.getElementById("nome");
const inputEmail = document.getElementById("email");
const inputMensagem = document.getElementById("mensagem");

const agradecimento = document.getElementById("agradecimento");
const nomeAgradecimento = document.getElementById("nomeAgradecimento");
const novaMensagemBtn = document.getElementById("novaMensagemBtn");

const inputCep = document.getElementById("cep");
const buscarCepBtn = document.getElementById("buscarCepBtn");
const cepResultado = document.getElementById("cepResultado");

ctaButton.addEventListener("click", function () {


  const secaoContato = document.getElementById("contato");


  secaoContato.scrollIntoView({ behavior: "smooth" });

});



buscarCepBtn.addEventListener("click", function () {

  let cepDigitado = inputCep.value;

 
  cepDigitado = cepDigitado.replace(/[^0-9]/g, "");

  if (cepDigitado.length !== 8) {
    cepResultado.textContent = "Digite um CEP com 8 números.";
    return;
  }


  cepResultado.textContent = "Buscando endereço...";


  const url = "https://viacep.com.br/ws/" + cepDigitado + "/json/";


  fetch(url)
    .then(function (resposta) {
    
      return resposta.json();
    })
    .then(function (dados) {

     
      if (dados.erro === true) {
        cepResultado.textContent = "CEP não encontrado. Confira e tente de novo.";
        return;
      }

      
      cepResultado.textContent =
        dados.logradouro + ", " + dados.bairro + " - " +
        dados.localidade + "/" + dados.uf;

    })
    .catch(function () {
     
      cepResultado.textContent = "Não deu para buscar o CEP agora. Tente de novo.";
    });

});



formContato.addEventListener("submit", function (evento) {

  evento.preventDefault();


  const nome = inputNome.value;
  const email = inputEmail.value;
  const mensagem = inputMensagem.value;


  if (nome === "" || email === "" || mensagem === "") {
    alert("Por favor, preencha nome, e-mail e mensagem.");
    return;
  }

  const posicaoDoArroba = email.indexOf("@");
  const posicaoDoPonto = email.indexOf(".", posicaoDoArroba);

  if (posicaoDoArroba === -1 || posicaoDoPonto === -1) {
    alert("Digite um e-mail válido, por exemplo: nome@email.com");
    return;
  }})


  formContato.hidden = true;


  nomeAgradecimento.textContent = inputNome.value;
  agradecimento.hidden = false;


novaMensagemBtn.addEventListener("click", function () {

  formContato.reset();           
  cepResultado.textContent = ""; 

  agradecimento.hidden = true;   
  formContato.hidden = false;    

});