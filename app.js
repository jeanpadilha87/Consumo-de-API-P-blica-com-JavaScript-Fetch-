
// API utilizada

const API_URL = "https://brasilapi.com.br/api/cnpj/v1/";

// Lista local de empresas consultadas
let empresas = [];

// Elementos do DOM
const lista = document.getElementById("listaEmpresas");
const detalhe = document.getElementById("detalheEmpresa");
const status = document.getElementById("status");

const inputCNPJ = document.getElementById("cnpjInput");
const filtroInput = document.getElementById("filtroInput");


// Função de consulta à API

async function consultarCNPJ(cnpj){

try{

status.textContent = "Carregando...";

const res = await fetch(API_URL + cnpj);   

if(!res.ok){
throw new Error("Erro HTTP " + res.status);
}

const data = await res.json();

// adiciona empresa à lista local
empresas.push(data);

renderList(empresas);

status.textContent = "";

}catch(err){

console.error("Erro:",err);

status.textContent = "Erro ao consultar empresa.";

}

}

// Renderização da lista

function renderList(listaEmpresas){

lista.innerHTML = "";

if(listaEmpresas.length === 0){
lista.innerHTML = "<li>Nenhuma empresa carregada</li>";
return;
}

listaEmpresas.forEach(empresa=>{

const li = document.createElement("li");

li.textContent = empresa.razao_social;

li.onclick = () => renderDetail(empresa);

lista.appendChild(li);

});

}

// Renderização do detalhe

function renderDetail(empresa){

detalhe.innerHTML = `
<p><strong>Razão Social:</strong> ${empresa.razao_social}</p>
<p><strong>CNPJ:</strong> ${empresa.cnpj}</p>
<p><strong>Natureza Jurídica:</strong> ${empresa.natureza_juridica}</p>
<p><strong>Porte:</strong> ${empresa.porte}</p>

<p><strong>Rua:</strong> ${empresa.descricao_tipo_de_logradouro} ${empresa.logradouro}, ${empresa.numero}</p>
<p><strong>Bairro:</strong> ${empresa.bairro}</p>

<p><strong>Cidade:</strong> ${empresa.municipio} - ${empresa.uf}</p>
<p><strong>Situação:</strong> ${empresa.descricao_situacao_cadastral}</p>
`;
}

// Filtro client-side

filtroInput.addEventListener("input",()=>{

const termo = filtroInput.value.toLowerCase();

const filtradas = empresas.filter(emp=>
emp.razao_social.toLowerCase().includes(termo)
);

renderList(filtradas);

});

// Evento do botão consultar

document.getElementById("btnBuscar").addEventListener("click",()=>{

const cnpj = inputCNPJ.value.trim();

if(!cnpj){
status.textContent = "Digite um CNPJ.";
return;
}

consultarCNPJ(cnpj);

});