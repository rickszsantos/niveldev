/* ============================================================
   NívelDev — utilitários compartilhados
   Carregue ANTES dos outros scripts (auth.js, layout.js, ...).
   Uma única implementação de cada helper; nada de copiar e colar.
   ============================================================ */

(function () {
  // escapa texto antes de usar em innerHTML (& < > " ')
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));

  // minúsculas e sem acentos, para buscas ("açúcar" encontra "acucar")
  const normalizar = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  // "Maria de Souza" -> "MS"; sem nome -> "?"
  const iniciais = (nome) => {
    const p = (nome || '').trim().split(/\s+/).filter(Boolean);
    if (!p.length) return '?';
    return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
  };

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* ---------- localStorage seguro (o navegador pode bloquear) ---------- */
  const lerLS = (chave) => { try { return localStorage.getItem(chave); } catch (e) { return null; } };
  const salvarLS = (chave, valor) => { try { localStorage.setItem(chave, valor); return true; } catch (e) { return false; } };

  // lê um objeto JSON mesclado com os valores padrão
  const lerJson = (chave, padrao) => {
    try { return Object.assign({}, padrao, JSON.parse(localStorage.getItem(chave) || '{}')); }
    catch (e) { return Object.assign({}, padrao); }
  };
  const gravarJson = (chave, valor) => {
    try { localStorage.setItem(chave, JSON.stringify(valor)); return true; }
    catch (e) { return false; }
  };

  window.NivelDevUtil = Object.freeze({ esc, normalizar, iniciais, EMAIL_REGEX, lerLS, salvarLS, lerJson, gravarJson });
})();
