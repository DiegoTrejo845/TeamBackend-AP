const ApiError = require('../utils/ApiError');
const ERROR_CODES = require('../utils/errorCodes');
const { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } = require('../i18n');

// Decide el idioma de la respuesta:
// 1) parámetro ?lang=es|en, 2) cabecera Accept-Language, 3) español.
// Deja el idioma en req.lang y lo avisa en la cabecera Content-Language.
function language(req, res, next) {
  const requested = req.query.lang;

  if (requested !== undefined) {
    const lang = String(requested).trim().toLowerCase();
    if (!SUPPORTED_LANGUAGES.includes(lang)) {
      req.lang = DEFAULT_LANGUAGE;
      res.set('Content-Language', DEFAULT_LANGUAGE);
      throw ApiError.badRequest(
        `Idioma no soportado: ${requested}. Usa es o en`,
        ERROR_CODES.UNSUPPORTED_LANGUAGE
      );
    }
    req.lang = lang;
  } else {
    // acceptsLanguages elige el mejor de la lista según Accept-Language.
    req.lang = req.acceptsLanguages(...SUPPORTED_LANGUAGES) || DEFAULT_LANGUAGE;
  }

  res.set('Content-Language', req.lang);
  next();
}

module.exports = language;