// =========================================================================
// PROJETO 3: EU ENSINO JAVASCRIPT - TEMA 9
// Autores: Daniela Pires e Alexandre Bravo (12º7 - Grupo 1)
// Conteúdo: Seleção Múltipla (switch) e Operador Condicional Ternário (? :)
// =========================================================================

// FUNÇÃO 1: Demonstração da estrutura de seleção múltipla (switch)
function verificarMenu() {
    // 1. Obter o valor inserido pelo utilizador no input e converter para número inteiro
    let opcao = parseInt(document.getElementById("opcaoMenu").value);
    let mensagem = "";

    // 2. Avaliar a variável 'opcao' através de comparação estrita (===)
    switch (opcao) {
        case 1:
            mensagem = "Opção 1: Consultar horário das aulas de AIB.";
            break; // O 'break' impede que o código continue a executar os casos seguintes
        case 2:
            mensagem = "Opção 2: Aceder aos materiais de JavaScript no Google Sites.";
            break;
        case 3:
            mensagem = "Opção 3: Submeter projeto no repositório GitHub.";
            break;
        case 4:
            mensagem = "Opção 4: Falar com o professor da disciplina.";
            break;
        default:
            // O bloco 'default' é executado se nenhum dos casos anteriores corresponder
            mensagem = "Opção inválida! Por favor, escolhe um número entre 1 e 4.";
    }

    // 3. Mostrar o resultado na página HTML
    document.getElementById("resultadoSwitch").innerText = mensagem;
}

// FUNÇÃO 2: Demonstração do Operador Condicional Ternário (? :)
function verificarNota() {
    // 1. Obter a nota introduzida pelo utilizador
    let nota = parseFloat(document.getElementById("notaAluno").value);

    // 2. Validar se o número está dentro do intervalo permitido (0 a 20)
    if (isNaN(nota) || nota < 0 || nota > 20) {
        document.getElementById("resultadoTernario").innerText = "Por favor, insere uma nota válida entre 0 e 20.";
        return;
    }

    // 3. Aplicar o Operador Ternário: (condição) ? valor_se_verdadeiro : valor_se_falso
    // Substitui um bloco if/else tradicional numa única linha limpa
    let estado = (nota >= 10) ? "Aprovado! Parabéns pelo teu desempenho." : "Reprovado. Precisas de estudar um pouco mais.";

    // 4. Exibir o resultado final no ecrã
    document.getElementById("resultadoTernario").innerText = "Resultado: " + estado;
}
