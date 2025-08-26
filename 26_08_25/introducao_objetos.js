function obterNomeDoCurso(curso) {
  return curso.nome;
}

// Não modifique as linhas abaixo
let curso1 = {
  nome: "Aprenda lógica de programação",
  estaCompleto: true
};
let curso2 = {
  nome: "Aprenda JavaScript",
  estaCompleto: false
};

console.log(obterNomeDoCurso(curso1)); // "Aprenda lógica de programação"
console.log(obterNomeDoCurso(curso2)); // "Aprenda JavaScript"

// ------------------------------------------------------

function obterTema(config) {
    return config.tema;
}

// Não modifique as linhas abaixo
obterTema({
    tema: "escuro",
    moeda: "real"
}); // "escuro"

obterTema({
    tema: "claro",
    moeda: "dólar"
}); // "claro"

// ------------------------------------------------------

function atualizarUsuario(usuario) {
  return usuario.pagou = true
}

// Não modifique as linhas abaixo
atualizarUsuario({nome: "fred", pagou: false});
atualizarUsuario({nome: "elisa", pagou: false});

// ------------------------------------------------------

function obterNomeCompleto(usuario) {
    return `${usuario.nome} ${usuario.sobrenome}`
}

// Não modifique as linhas abaixo
let usuario1 = {
    nome: "Helena",
    sobrenome: "Mordaz",
    idade: 20
};

let usuario2 = {
    nome: "Bruno",
    sobrenome: "Antunes",
    idade: 31
};
console.log(obterNomeCompleto(usuario1)); // "Helena Mordaz"
console.log(obterNomeCompleto(usuario2)); // "Bruno Antunes"

// ------------------------------------------------------

function obterNomeCompletoFormatado(usuario) {
    let nome = usuario.nome;
    let sobrenome = usuario.sobrenome.toUpperCase();

    return `${nome} ${sobrenome}`;
}

// Não modifique as linhas abaixo
let usuario3 = {
    nome: "Samanta",
    sobrenome: "Damaris",
    idade: 20
};

let usuario4 = {
    nome: "Charlinson",
    sobrenome: "Santos",
    idade: 31
};
console.log(obterNomeCompletoFormatado(usuario3)); // "Samanta DAMARIS"
console.log(obterNomeCompletoFormatado(usuario4)); // "Charlinson SANTOS"

// ------------------------------------------------------

function obterIniciais(usuario) {
    return`${usuario.nome[0]}${usuario.sobrenome[0]}`;    
}

// Não modifique as linhas abaixo
let usuario5 = {
    nome: "João",
    sobrenome: "Ramiris",
    idade: 20
};

let usuario6 = {
    nome: "Júlia",
    sobrenome: "Pereira",
    idade: 31
};
console.log(obterIniciais(usuario1)); // "JR"
console.log(obterIniciais(usuario2)); // "JP"

// ------------------------------------------------------

function obterDescricaoPessoal(person) {
    return `${person.name} (${person.id}) é um ${person.bio} que vive em ${person.location} com ${person.followers} seguidores.`;
}

// Não modifique as linhas abaixo
let person = {
  "login": "janainajunqueira",
  "id": 3948477,
  "type": "User",
  "name": "Janaína Junqueira",
  "blog": "https://blogjanajuju.online",
  "location": "Florianópolis",
  "bio": "Google Developer Expert • Microsoft MVP • Web Consultant",
  "public_repos": 451,
  "public_gists": 11,
  "followers": 837,
  "following": 294,
  "created_at": "2012-09-12T11:12:34Z",
};

console.log(obterDescricaoPessoal(person));

// ------------------------------------------------------

let curso = {
  nome: "DEVstart",
  descricao: "O DEVstart forma desenvolvedores front-end júnior",
  estaCompleto: true,
};

console.log(curso.descricao.toUpperCase());

// ------------------------------------------------------

function obterMensagemDeVotacao(usuario) {
    if (usuario.idade >= 16) {
        return "Você pode votar";
    }
    return "Você não pode votar"
}

// Não modifique as linhas abaixo
let usuario7 = {
    nome: "Samanta",
    sobrenome: "Duarte",
    idade: 15
};

let usuario8 = {
    nome: "Carla",
    sobrenome: "Fortes",
    idade: 31
};

console.log(obterMensagemDeVotacao(usuario7)); // "Você não pode votar"
console.log(obterMensagemDeVotacao(usuario8)); // "Você pode votar"

// ------------------------------------------------------

function adicionarQuantidadeDeAulas(curso, total) {
    curso.quantidadeDeAulas = total;
    return curso;
}

// Não modifique as linhas abaixo
let curso3 = {
    nome: "Aprenda a programar",
    estaCompleto: true
};

let curso4 = {
    nome: "Aprenda JavaScript",
    estaCompleto: false
};

adicionarQuantidadeDeAulas(curso3, 80); // deve adicionar quantidadeDeAulas: 80 ao objeto curso1
adicionarQuantidadeDeAulas(curso4, 60); // deve adicionar quantidadeDeAulas: 60 ao objeto curso2

// ------------------------------------------------------

function obterNumeroDeRotulos(jogo) {
    return jogo.rotulos.length;
}

// Não modifique as linhas abaixo
let jogo = {
    nome: "Banco Imobiliário",
    rotulos: ["Estratégia", "Dinheiro", "Família"],
    anoDeLancamento: 1935
};

console.log(obterNumeroDeRotulos(jogo)); // 3

// ------------------------------------------------------

function obterPrimeiraNota(estudante) {
    return estudante.notas[0];
}

// Não modifique as linhas abaixo
let estudante1 = {
    nome: "Diego",
    idade: 24,
    notas: [3, 5, 5, 4, 8]
};

console.log(obterPrimeiraNota(estudante1)); // 3

// ------------------------------------------------------

function obterUltimaNota(estudante) {
    let lista = estudante.notas
    return estudante.notas[lista.length -1];   
}

// Não modifique as linhas abaixo
let estudante = {
    nome: "Samara Dias",
    idade: 24,
    notas: [3, 5, 5, 4, 8]
};

console.log(obterUltimaNota(estudante));

// ------------------------------------------------------

function obterSomaDasNotas(estudante) {
    let soma = 0
    estudante.notas.map(function(nota) {
        return soma += nota
    })
    return soma;
}

// Não modifique as linhas abaixo
let estudante3 = {
    nome: "Evandro Carneiro",
    idade: 16,
    notas: [3, 5, 5, 4, 8]
};

console.log(obterSomaDasNotas(estudante3));