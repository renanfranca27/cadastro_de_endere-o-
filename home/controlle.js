
function limparFormulario() {
    document.getElementById('rua').value = "";
    document.getElementById('bairro').value = "";
    document.getElementById('cidade').value = "";
    document.getElementById('estado').value = "";
}   

function preencherFormulario(dados) {
 if (!( " erro" in dados )){
    document.getElementById('rua').value = dados.logradouro;
    document.getElementById('bairro').value = dados.bairro;
    document.getElementById('cidade').value = dados.localidade;
    document.getElementById('estado').value = dados.uf; 

 }
 else {
    limparFormulario();
    alert("CEP não encontrado.");   

 }

}

function pesquisarcep (valor) {
    var cep = valor.replace(/\D/g, '').trim();
    if (cep != ""){
        valor = cep;
        var validacep = /^[0-9]{8}$/;
        if (validacep.test(cep)){
            document.getElementById('rua').value = "...";
            document.getElementById('bairro').value = "...";
            document.getElementById('cidade').value = "...";
            document.getElementById('estado').value = "...";    
            var script = document.createElement('script');
            script.src = 'https://viacep.com.br/ws/' + cep + '/json/?callback=preencherFormulario';
            document.body.appendChild(script);
        }
        else{
            limparFormulario();
            alert("Formato de CEP inválido.");
        }

    }

}

function cadastrar(){
    var cep = document.getElementById('cep').value;
    var rua = document.getElementById('rua').value;
    var bairro = document.getElementById('bairro').value;
    var cidade = document.getElementById('cidade').value;
    var estado = document.getElementById('estado').value;
    if (cep === "" || rua === "" || bairro === "" || cidade === "" || estado === ""){
        alert("Por favor, preencha todos os campos antes de cadastrar.");
    }   
    else {
        alert("Endereço cadastrado com sucesso!\nCEP: " + cep + "\nRua: " + rua + "\nBairro: " + bairro + "\nCidade: " + cidade + "\nEstado: " + estado);
    }   
}

document.getElementById('Cadastrar').addEventListener('click', function(event){
    event.preventDefault();
    cadastrar();
});
 