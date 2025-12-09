// Gerenciador de Tarefas - JavaScript

// Array para armazenar as tarefas
let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];
let proximoId = parseInt(localStorage.getItem('proximoId')) || 1;
let filtroAtual = 'todas';

// Elementos do DOM
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const filterBtns = document.querySelectorAll('.filter-btn');

// Estatísticas
const totalTarefas = document.getElementById('totalTarefas');
const tarefasConcluidas = document.getElementById('tarefasConcluidas');
const tarefasPendentes = document.getElementById('tarefasPendentes');
const porcentagem = document.getElementById('porcentagem');
const progressBar = document.getElementById('progressBar');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    renderizarTarefas();
    atualizarEstatisticas();
});

// Event Listeners
taskForm.addEventListener('submit', adicionarTarefa);

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filtroAtual = btn.dataset.filter;
        renderizarTarefas();
    });
});

// Funções
function adicionarTarefa(e) {
    e.preventDefault();

    const titulo = taskInput.value.trim();
    if (!titulo) return;

    const tarefa = {
        id: proximoId++,
        titulo: titulo,
        concluida: false,
        dataCriacao: new Date().toLocaleString('pt-BR')
    };

    tarefas.push(tarefa);
    salvarDados();
    renderizarTarefas();
    atualizarEstatisticas();

    taskInput.value = '';
    taskInput.focus();

    // Feedback visual
    mostrarNotificacao(`Tarefa "${titulo}" adicionada!`);
}

function toggleConcluida(id) {
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) {
        tarefa.concluida = !tarefa.concluida;
        salvarDados();
        renderizarTarefas();
        atualizarEstatisticas();
    }
}

function removerTarefa(id) {
    const tarefa = tarefas.find(t => t.id === id);
    if (tarefa) {
        tarefas = tarefas.filter(t => t.id !== id);
        salvarDados();
        renderizarTarefas();
        atualizarEstatisticas();
        mostrarNotificacao(`Tarefa "${tarefa.titulo}" removida!`);
    }
}

function renderizarTarefas() {
    let tarefasFiltradas = tarefas;

    if (filtroAtual === 'pendentes') {
        tarefasFiltradas = tarefas.filter(t => !t.concluida);
    } else if (filtroAtual === 'concluidas') {
        tarefasFiltradas = tarefas.filter(t => t.concluida);
    }

    if (tarefasFiltradas.length === 0) {
        taskList.innerHTML = '';
        emptyState.classList.add('show');
    } else {
        emptyState.classList.remove('show');
        taskList.innerHTML = tarefasFiltradas.map(tarefa => `
            <div class="task-item ${tarefa.concluida ? 'concluida' : ''}" data-id="${tarefa.id}">
                <div class="task-checkbox ${tarefa.concluida ? 'checked' : ''}"
                     onclick="toggleConcluida(${tarefa.id})">
                </div>
                <div class="task-content">
                    <div class="task-title">${escapeHtml(tarefa.titulo)}</div>
                    <div class="task-date">Criada em: ${tarefa.dataCriacao}</div>
                </div>
                <button class="btn-remove" onclick="removerTarefa(${tarefa.id})" title="Remover tarefa">
                    🗑️
                </button>
            </div>
        `).join('');
    }
}

function atualizarEstatisticas() {
    const total = tarefas.length;
    const concluidas = tarefas.filter(t => t.concluida).length;
    const pendentes = total - concluidas;
    const percent = total > 0 ? Math.round((concluidas / total) * 100) : 0;

    totalTarefas.textContent = total;
    tarefasConcluidas.textContent = concluidas;
    tarefasPendentes.textContent = pendentes;
    porcentagem.textContent = percent + '%';
    progressBar.style.width = percent + '%';
}

function salvarDados() {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
    localStorage.setItem('proximoId', proximoId.toString());
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function mostrarNotificacao(mensagem) {
    // Criar notificação
    const notif = document.createElement('div');
    notif.className = 'notificacao';
    notif.textContent = mensagem;
    notif.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4ade80, #22c55e);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        font-weight: bold;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        animation: slideUp 0.3s ease;
        z-index: 1000;
    `;

    document.body.appendChild(notif);

    // Remover após 3 segundos
    setTimeout(() => {
        notif.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// Adicionar animações CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);
