function buscaCep(){
let cep = document.getElementById("cep").value
let url =`https://viacep.com.br/ws/${cep}/json/`
let rua = document.getElementById("RUA")
let bairro = document.getElementById("BAIRRO")
let cidade = document.getElementById("CIDADE")
let estado = document.getElementById("ESTADO")
let alerta = document.getElementById("alerta")

if(cep.length !==8){
    alerta.innerHTML = "CEP INVALIDO"
}else{
    alerta.innerHTML =" "
}

fetch(url)
.then((Response)=>{
    return Response.json();
})
.then((data) =>{
    rua.innerHTML = "RUA: " + data.logradouro.toUpperCase()
    bairro.innerHTML ="BAIRRO: " + data.bairro.toUpperCase()
    cidade.innerHTML ="CIDADE: " + data.localidade.toUpperCase()
    estado.innerHTML ="ESTADO: " + data.estado.toUpperCase()
})
}
