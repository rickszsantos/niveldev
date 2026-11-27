const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
// Localiza a raiz do projeto
const raizProjeto = path.resolve(__dirname, '../../../');
// Pasta que será verificada
const pastaNodeModules = 'backend/node_modules';
// Arquivo .gitignore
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





// 2. Verifica se existe regra para proteger o node_modules
const conteudo = fs.readFileSync(gitignore, 'utf8');

if (!conteudo.includes('node_modules/')) {
    throw new Error('Não existe regra para proteger node_modules/');
}





// 3. Verifica se o Git ignora a pasta
try {
    executarGit(['check-ignore', '-q', pastaNodeModules]);
} catch {
    throw new Error('O Git não está ignorando backend/node_modules/');
}






// 4. Verifica se existem arquivos rastreados dentro da pasta
const rastreados = executarGit(['ls-files', pastaNodeModules]);

if (rastreados !== '') {
    throw new Error('Existem arquivos de node_modules sendo rastreados pelo Git');
}

console.log('SEG02 APROVADO: pasta node_modules protegida pelo Git.');