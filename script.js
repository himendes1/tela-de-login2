function mostrarLogin(){

document.getElementById("login").style.display="block"
document.getElementById("cadastro").style.display="none"

}

function mostrarCadastro(){

document.getElementById("login").style.display="none"
document.getElementById("cadastro").style.display="block"

}


function cadastrar(){

let usuario = document.getElementById("novoUsuario").value
let senha = document.getElementById("novaSenha").value

if(usuario === "" || senha === ""){

document.getElementById("mensagem").innerText="Preencha usuário e senha"
return

}

let usuarioExistente = localStorage.getItem(usuario)

if(usuarioExistente !== null){

let msg = document.getElementById("mensagem")

msg.innerText="Usuário já cadastrado"
msg.className="erro"
setTimeout(function(){
msg.innerText=""
},3000)

return

}

localStorage.setItem(usuario,senha)

let msg = document.getElementById("mensagem")

msg.innerText="Cadastro realizado com sucesso"
msg.className="sucesso"
setTimeout(function(){
msg.innerText=""
},3000)

document.getElementById("novoUsuario").value=""
document.getElementById("novaSenha").value=""

}


function logar(){

let usuario = document.getElementById("usuario").value
let senha = document.getElementById("senha").value

let senhaSalva = localStorage.getItem(usuario)

if(senhaSalva === senha){

localStorage.setItem("usuarioLogado",usuario)

window.location.href="painel.html"

}else{

document.getElementById("mensagem").innerText="Usuário ou senha incorretos"

}

}


function logout(){

localStorage.removeItem("usuarioLogado")

window.location.href="index.html"

}


window.onload = function(){

let usuario = localStorage.getItem("usuarioLogado")

if(usuario && document.getElementById("bemvindo")){

document.getElementById("bemvindo").innerText="Bem vindo, "+usuario

}

}