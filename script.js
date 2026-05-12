// --- 1. CONTROLE DE ACESSO (PROTEÇÃO) ---
document.addEventListener('DOMContentLoaded', () => {
    const usuarioLogado = localStorage.getItem('logado');
    const path = window.location.pathname;
    const ehPaginaLogin = path.endsWith('index.html') || path === '/' || path.endsWith('index');

    // Se NÃO estiver logado e NÃO estiver na página de login, redireciona
    if (!usuarioLogado && !ehPaginaLogin) {
        alert("Acesso restrito! Por favor, faça login.");
        window.location.href = 'index.html';
        return;
    }

    // Configura o botão de entrar se estiver na tela de login
    const btnEntrar = document.getElementById('btnEntrar');
    if (btnEntrar) {
        btnEntrar.addEventListener('click', () => {
            const email = document.getElementById('email').value;
            const senha = document.getElementById('senha').value;

            // Verificação simples (você pode colocar o e-mail/senha que quiser)
            if (email !== "" && senha !== "") {
                localStorage.setItem('logado', 'true'); // Cria a chave de acesso
                window.location.href = 'PainelControle.html';
            } else {
                alert("Preencha os campos de login!");
            }
        });
    }
});

// --- 2. NAVEGAÇÃO ---
function navegar(destino) {
    const paginas = {
        'painel': 'PainelControle.html',
        'mapa': 'MapadeHorta.html',
        'novo': 'novoPlantio.html'
    };

    if (paginas[destino]) {
        window.location.href = paginas[destino];
    }
}

function sair() {
    if (confirm("Deseja sair do sistema?")) {
        localStorage.removeItem('logado'); // Destrói a chave de acesso
        window.location.href = 'index.html';
    }
}

// --- 3. LÓGICA DE PLANTIO ---
function adicionarPlanta() {
    const nome = document.getElementById('nomePlanta').value;
    const freq = document.getElementById('freqRega').value;
    const data = document.getElementById('dataColheita').value;

    if (!nome || !freq || !data) {
        alert("Preencha todos os campos do plantio!");
        return;
    }

    const painel = document.getElementById('painelHorta');
    if (painel) {
        const card = document.createElement('div');
        card.className = 'card-planta';
        card.innerHTML = `
            <h3>🌿 ${nome.toUpperCase()}</h3>
            <p>Regar a cada: ${freq} dias</p>
            <p>Colheita: ${data}</p>
            <button onclick="this.parentElement.remove()" style="background:red; color:white; border:none; padding:5px; border-radius:5px; cursor:pointer;">Remover</button>
        `;
        painel.appendChild(card);
    }

    // Limpa os campos
    document.getElementById('nomePlanta').value = '';
    document.getElementById('freqRega').value = '';
    document.getElementById('dataColheita').value = '';
}

function adicionarPlanta() {
    const nome = document.getElementById('nomePlanta').value;
    const freq = document.getElementById('freqRega').value;
    const dataColheitaInput = document.getElementById('dataColheita').value;

    if (!nome || !freq || !dataColheitaInput) {
        alert("Por favor, preencha todas as informações!");
        return;
    }

    // Cálculos de Tempo e Data
    const agora = new Date();
    const dataColheita = new Date(dataColheitaInput);
    const dataFormatada = dataColheita.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
    const horaRegistro = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    
    // Cálculo de dias restantes
    const diffTempo = dataColheita - agora;
    const diffDias = Math.ceil(diffTempo / (1000 * 60 * 60 * 24));

    // Lógica de Status
    let statusText = "Em crescimento";
    let statusClass = "status-crescendo";

    if (diffDias <= 0) {
        statusText = "Pronta para colheita! 🎉";
        statusClass = "status-colheita";
    } else if (diffDias <= 3) {
        statusText = "Colheita próxima ⚠️";
        statusClass = "status-atencao";
    }

    // Criando o Card
    const painel = document.getElementById('painelHorta');
    const card = document.createElement('div');
    card.className = 'card-planta';

    card.innerHTML = `
        <span class="status-badge ${statusClass}">${statusText}</span>
        <h3>🌿 ${nome.toUpperCase()}</h3>
        <hr>
        <div class="info-item"><strong>📅 Dia da Colheita:</strong> <span>${dataFormatada}</span></div>
        <div class="info-item"><strong>⏳ Faltam:</strong> <span>${diffDias > 0 ? diffDias + ' dias' : 'Hoje!'}</span></div>
        <div class="info-item"><strong>💧 Rega:</strong> <span>A cada ${freq} dias</span></div>
        <div class="info-item"><strong>⏰ Cadastrado às:</strong> <span>${horaRegistro}</span></div>
        <div class="info-item"><strong>🌱 Solo:</strong> <span>Monitorado</span></div>
        <button class="btn-remover" onclick="this.parentElement.remove()">Remover</button>
    `;

    painel.appendChild(card);

    // Limpar formulário
    document.getElementById('nomePlanta').value = '';
    document.getElementById('freqRega').value = '';
    document.getElementById('dataColheita').value = '';
}

