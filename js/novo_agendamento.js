async function processar_agendamento(event) {
    event.preventDefault(); // Impede o envio do formulário para evitar recarregamento da página
    const formData = new FormData(event.target); // Obtém os dados do formulário


    const nome = formData.get('nome');
    const cpf = formData.get('cpf');
    const email = formData.get('email');
    const telefone = formData.get('telefone');
    const placa = formData.get('placa');
    const data = formData.get('data');
    const hora = formData.get('hora');
    const modelo = formData.get('modelo');
    const box = formData.get('box');
    const mecanico = formData.get('mecanico');
    
    try{
        const resposta = await fetch("http://localhost:3000/api/agendamentos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                nome,
                cpf,
                email,
                telefone,
                placa,
                data,
                hora,
                modelo,
                box,
                mecanico
            }),
        });

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }

        const criado = await resposta.json();
        console.log("Agendamento criado:", criado);
        alert("Agendamento cadastrado com sucesso!");
        event.target.reset();

    } catch (erro) {
        console.error("Falha ao enviar dados:", erro.message);
        alert("Erro ao realizar agendamento. Verifique o console.");
    }  
}