// ===== Login Admin =====
let admins = [{user:"admin", pass:"1234"}];
function login(){
  const user = document.getElementById("adminUser").value;
  const pass = document.getElementById("adminPass").value;
  let valid = admins.find(a=>a.user===user && a.pass===pass);
  if(valid){ 
    document.getElementById("loginForm").style.display="none";
    document.getElementById("adminPanel").style.display="block";
    updateBarSelector();
  } else {
    document.getElementById("loginMsg").innerText="Usuário ou senha incorretos!";
  }
}

// ===== Barras Dinâmicas =====
let bars = []; // {name:"Nome Barra", progress:0}
function createBar(){
  let name = document.getElementById("newBarName").value;
  if(!name) return alert("Digite o nome da barra");
  bars.push({name:name, progress:0});
  renderBars();
  updateBarSelector();
}

function renderBars(){
  const container = document.getElementById("barsContainer");
  container.innerHTML="";
  bars.forEach((b,i)=>{
    container.innerHTML+=`
      <div class="card">
        <h3>${b.name}</h3>
        <div class="progress-container">
          <div class="progress-bar" id="bar-${i}" style="width:${b.progress}%"></div>
        </div>
        <p>${b.progress.toFixed(0)}%</p>
      </div>
    `;
  });
}

function updateBarSelector(){
  const select = document.getElementById("selectBar");
  select.innerHTML="";
  bars.forEach((b,i)=>{
    select.innerHTML+=`<option value="${i}">${b.name}</option>`;
  });
}

// ===== Envio de Prova =====
function sendProof(){
  const file = document.getElementById("proofFile").files[0];
  const index = document.getElementById("selectBar").value;
  if(!file) return alert("Escolha um arquivo!");
  if(index==="") return alert("Selecione uma barra!");
  alert(`Prova enviada: ${file.name}`);
  bars[index].progress += 20; 
  if(bars[index].progress>100) bars[index].progress=100;
  renderBars();
}

// ===== Mensagem Global =====
function announceMessage(){
  const msg = document.getElementById("globalMsg").value;
  if(!msg) return;
  document.getElementById("announceDisplay").innerText = `📢 ${msg}`;
}
