function processar_cadastro(event) {
    event.preventDefault(); // Impede o envio do formulário para evitar recarregamento da página
    const formData = new FormData(event.target); // Obtém os dados do formulário
    const nome = formData.get('nome');
    const cpf = formData.get('cpf');
    const email = formData.get('email');
    const telefone = formData.get('telefone');
    const nivelAcesso = formData.get('atendente') || formData.get('mecanico') || formData.get('gerente');
    const senha = formData.get('senha');
    const confirmarSenha = formData.get('confirmar');

    if (senha !== confirmarSenha) {
        alert("As senhas não coincidem. Por favor, tente novamente.");
        return;
    }
}