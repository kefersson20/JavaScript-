// 1 - Array de objetos para armazenar os livros no estoque
let estoque = [
    { titulo: "O Hobbit", autor: "J.R.R. Tolkien", quantidade: 5 },
    { titulo: "1984", autor: "George Orwell", quantidade: 3 }
];

// 2 - Funções para gerenciar o estoque

// Adiciona um novo livro ao estoque
function adicionarLivro(titulo, autor, quantidade) {
    // 3 - Verifica se o livro já existe
    const livroExistente = estoque.find(livro => livro.titulo === titulo);
    
    if (livroExistente) {
        console.log(`Erro: O livro "${titulo}" já está no estoque. Use atualizarQuantidade.`);
    } else {
        estoque.push({ titulo, autor, quantidade });
        console.log(`Livro "${titulo}" adicionado com sucesso.`);
    }
}

// Remove um livro do estoque pelo título
function removerLivro(titulo) {
    const indice = estoque.findIndex(livro => livro.titulo === titulo);
    
    if (indice !== -1) {
        estoque.splice(indice, 1);
        console.log(`Livro "${titulo}" removido do estoque.`);
    } else {
        console.log(`Erro: Livro "${titulo}" não encontrado.`);
    }
}

// Atualiza a quantidade de um livro
function atualizarQuantidade(titulo, novaQuantidade) {
    const livro = estoque.find(livro => livro.titulo === titulo);
    
    if (livro) {
        livro.quantidade = novaQuantidade;
        console.log(`Quantidade de "${titulo}" atualizada para ${novaQuantidade}.`);
    } else {
        console.log(`Erro: Livro "${titulo}" não encontrado.`);
    }
}

// 4 - Lista todos os livros (usa laço de repetição)
function listarLivros() {
    console.log("\n--- Estoque Atual da Livraria ---");
    if (estoque.length === 0) {
        console.log("O estoque está vazio.");
    } else {
        estoque.forEach((livro, index) => {
            console.log(`${index + 1}. Título: ${livro.titulo} | Autor: ${livro.autor} | Qtd: ${livro.quantidade}`);
        });
    }
    console.log("---------------------------------\n");
}

// --- Testes do Sistema ---
listarLivros();

adicionarLivro("Dom Casmurro", "Machado de Assis", 10);
adicionarLivro("O Hobbit", "J.R.R. Tolkien", 2); // Tentando adicionar existente

atualizarQuantidade("1984", 10);
removerLivro("O Hobbit");

listarLivros();
