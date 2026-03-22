// Buscar CEP ao sair do campo
document.getElementById('cep').addEventListener('blur', function() {
    const cep = this.value.replace(/\D/g, ''); // Remove caracteres não numéricos
    if (cep.length === 8) { // CEP deve ter 8 dígitos
        fetch(`https://viacep.com.br/ws/${cep}/json/`)
            .then(response => response.json())
            .then(data => {
                if (!data.erro) {
                    document.getElementById('rua').value = data.logradouro || '';
                    document.getElementById('cidade').value = data.localidade || '';
                    document.getElementById('estado').value = data.uf || '';
                } else {
                    alert('CEP não encontrado!');
                    this.value = '';
                }
            })
            .catch(error => {
                console.error('Erro ao buscar CEP:', error);
                alert('Erro ao buscar CEP. Tente novamente.');
            });
    } else if (cep.length > 0) {
        alert('CEP deve ter 8 dígitos.');
    }
});

// Validar formulário ao enviar
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value;
    const confirmar = document.getElementById('confirmarSenha').value;
    const cep = document.getElementById('cep').value.trim();
    
    // Validar nome
    if (!nome) {
        alert('Por favor, preencha o campo Nome.');
        document.getElementById('nome').focus();
        return;
    }
    
    if (nome.length < 3) {
        alert('O nome deve ter pelo menos 3 caracteres.');
        document.getElementById('nome').focus();
        return;
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        alert('Por favor, preencha o campo Email.');
        document.getElementById('email').focus();
        return;
    }
    
    if (!emailRegex.test(email)) {
        alert('Por favor, insira um email válido.');
        document.getElementById('email').focus();
        return;
    }
    
    // Validar senha
    if (!senha) {
        alert('Por favor, preencha o campo Senha.');
        document.getElementById('senha').focus();
        return;
    }
    
    if (senha.length < 6) {
        alert('A senha precisa ter pelo menos 6 caracteres');
        document.getElementById('senha').focus();
        return;
    }
    
    if (senha !== confirmar) {
        alert('As senhas não coincidem');
        document.getElementById('confirmarSenha').focus();
        return;
    }
    
    // Validar CEP
    if (!cep) {
        alert('Por favor, preencha o campo CEP.');
        document.getElementById('cep').focus();
        return;
    }
    
    const cepNumeros = cep.replace(/\D/g, '');
    if (cepNumeros.length !== 8) {
        alert('CEP deve ter 8 dígitos.');
        document.getElementById('cep').focus();
        return;
    }
    
    // Se tudo está validado
    alert('Cadastro realizado com sucesso!');
    // this.submit(); // Descomente para enviar os dados ao servidor
});