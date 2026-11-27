
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

// Localiza a raiz do projeto
const raizProjeto = path.resolve(__dirname, '../../../');

// Arquivos que serão verificados
const arquivoEnv = 'backend/.env';
const gitignore = path.join(raizProjeto, '.gitignore');

// Executa comandos Git
function executarGit(argumentos) {
    return execFileSync('git', argumentos, {
        cwd: raizProjeto,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe']
    }).trim();
}

// 1. Verifica se o .gitignore existe
if (!fs.existsSync(gitignore)) {
    throw new Error('.gitignore não encontrado');
}




// 2. Verifica se existe regra para proteger o .env
const conteudo = fs.readFileSync(gitignore, 'utf8');

if (!conteudo.includes('backend/.env')) {
    throw new Error('Não existe regra para proteger backend/.env');
}




// 3. Verifica se o Git ignora o arquivo
try {
    executarGit(['check-ignore', '-q', arquivoEnv]);
} catch {
    throw new Error('O Git não está ignorando o arquivo .env');
}






// 4. Verifica se o arquivo está sendo rastreado
const rastreado = executarGit(['ls-files', arquivoEnv]);

if (rastreado !== '') {
    throw new Error('O arquivo .env está sendo rastreado pelo Git');
}

console.log('SEG01 APROVADO: arquivo .env protegido pelo Git.');
