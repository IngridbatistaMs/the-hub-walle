async function processar_cadastro(event) {
    event.preventDefault(); // Impede o envio do formulário para evitar recarregamento da página
    const formData = new FormData(event.target); // Obtém os dados do formulário
    const nome = formData.get('nome');
    const cpf = formData.get('cpf');
    const email = formData.get('email');
    const telefone = formData.get('telefone');
    const nivelAcesso = formData.get('nivelAcesso');
    const senha = formData.get('senha');
    const confirmarSenha = formData.get('confirmar');

    if (senha !== confirmarSenha) {
        alert("As senhas não coincidem. Por favor, tente novamente.");
        return;
    }

    try{
        const resposta = await fetch("http://localhost:3000/api/usuarios", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                nome,
                cpf,
                email,
                telefone,
                nivelAcesso, 
                senha
            }),
            });

            if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
            }

            const criado = await resposta.json();
            console.log("Criado:", criado);
            alert("Usuário cadastrado com sucesso!"); event.target.reset();
        } catch (erro) {
            console.error("Falha ao enviar dados:", erro.message);
        }
        
    
}