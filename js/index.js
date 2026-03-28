// Armazenar perfil ativo ao clicar
document.querySelectorAll('.profile').forEach(profile => {
  profile.addEventListener('click', (e) => {
    // Obter nome do perfil (figcaption)
    const nome = profile.querySelector('figcaption').textContent;
    
    // Obter caminho da imagem
    const imagem = profile.querySelector('img').src;
    
    // Armazenar no localStorage
    localStorage.setItem('perfilAtivo', JSON.stringify({
      nome: nome,
      imagem: imagem
    }));
    
    console.log('Perfil armazenado:', { nome, imagem });
  });
});