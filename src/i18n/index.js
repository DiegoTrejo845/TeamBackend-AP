const es = require('./es');
const en = require('./en');

const SUPPORTED_LANGUAGES = Object.freeze(['es', 'en']);
const DEFAULT_LANGUAGE = 'es';
const catalogs = { es, en };

// Regresa el mensaje genérico de un código en el idioma pedido.
function translate(code, lang = DEFAULT_LANGUAGE) {
  const catalog = catalogs[lang] || catalogs[DEFAULT_LANGUAGE];
  return catalog[code];
}

module.exports = { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE, translate };