// Aguarda o carregamento do DOM
$(document).ready(function () {
    // Função para adicionar uma nova tarefa
    $('#adicionarTarefa').click(function () {
        const textoTarefa = $('#novaTarefa').val().trim();

        if (textoTarefa === '') {
            alert('Por favor, insira uma tarefa.');
            return;
        }

        // Cria o elemento da tarefa
        const novaTarefa = $(`
            <li class="tarefa">
                <span></span>
                <button class="editar">Editar</button>
                <button class="deletar">Deletar</button>
            </li>
        `);

        novaTarefa.find('span').text(textoTarefa);
        $('#listaTarefas').append(novaTarefa);
        $('#novaTarefa').val('').focus();
    });

    // Permite adicionar tarefa ao pressionar Enter no input
    $('#novaTarefa').keypress(function (e) {
        if (e.which === 13) {
            $('#adicionarTarefa').click();
        }
    });

    // Evento para deletar tarefa
    $(document).on('click', '.deletar', function () {
        $(this).parent().remove();
    });

    // Evento para editar tarefa
    $(document).on('click', '.editar', function () {
        const tarefa = $(this).parent();
        const span = tarefa.find('span');
        const textoAtual = span.text();

        // Se já estiver editando, não faz nada
        if (tarefa.hasClass('editando')) return;

        // Cria input para edição
        const inputEdicao = $(`<input type="text" value="${textoAtual}" />`);
        tarefa.addClass('editando');
        span.hide();
        tarefa.prepend(inputEdicao);
        inputEdicao.focus();

        // Muda botão editar para salvar
        $(this).text('Salvar').removeClass('editar').addClass('salvar');
    });

    // Evento para salvar edição
    $(document).on('click', '.salvar', function () {
        const tarefa = $(this).parent();
        const inputEdicao = tarefa.find('input[type="text"]');
        const novoTexto = inputEdicao.val().trim();

        if (novoTexto === '') {
            alert('A tarefa não pode ficar vazia.');
            inputEdicao.focus();
            return;
        }

        tarefa.find('span').text(novoTexto).show();
        inputEdicao.remove();
        tarefa.removeClass('editando');

        // Muda botão salvar para editar
        $(this).text('Editar').removeClass('salvar').addClass('editar');
    });
});