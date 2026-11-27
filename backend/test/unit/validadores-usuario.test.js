
const { test } = require('node:test');
const assert = require('node:assert/strict');

const {
    validarNome,
    validarEmail,
    validarSenha,
    validarPerfil,
    validarId,
} = require('../../src/modulos/usuarios/validadores');




// Validação de nome
test('Deve aceitar nome válido', () => {
    assert.equal(validarNome(' Carlos '), 'Carlos');
});




test('Deve rejeitar nome muito curto', () => {
    assert.throws(() => validarNome('A'));
});




// Validação de e-mail
test('Deve aceitar e padronizar e-mail', () => {
    assert.equal(validarEmail(' TESTE@EMAIL.COM '), 'teste@email.com');
});




test('Deve rejeitar e-mail inválido', () => {
    assert.throws(() => validarEmail('email-invalido'));
});




// Validação de senha
test('Deve aceitar senha válida', () => {
    assert.equal(validarSenha('senha123'), 'senha123');
});




test('Deve rejeitar senha curta', () => {
    assert.throws(() => validarSenha('123'));
});




// Validação de perfil
test('Deve aceitar perfil aluno', () => {
    assert.equal(validarPerfil('aluno'), 'aluno');
});




test('Deve rejeitar perfil inexistente', () => {
    assert.throws(() => validarPerfil('visitante'));
});




// Validação de identificador
test('Deve aceitar identificador válido', () => {
    assert.equal(validarId('10'), 10);
});




test('Deve rejeitar identificador inválido', () => {
    assert.throws(() => validarId('abc'));
});
