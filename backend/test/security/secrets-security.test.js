const { execFileSync } = require('node:child_process');
const path = require('node:path');
// Localiza a raiz do projeto
const raizProjeto = path.resolve(__dirname, '../../../');





// Executa o Gitleaks
try {
    const resultado = execFileSync(
        'gitleaks',
        ['git', '--redact', '.'],
        {
            cwd: raizProjeto,
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'pipe']
        }
    );

    console.log(resultado);
    console.log('SEG03 APROVADO: nenhuma credencial suspeita encontrada.');

} catch (erro) {
    const saida = `${erro.stdout || ''}\n${erro.stderr || ''}`;

    console.error(saida);

    throw new Error(
        'SEG03 REPROVADO: foram encontrados possíveis segredos ou ocorreu um erro na análise.'
    );
}
