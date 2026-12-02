const { randomBytes, scryptSync, timingSafeEqual } = require('node:crypto');

const KEY_LENGTH = 64;

// Genera el hash de una contraseña con scrypt y una sal aleatoria.
// Formato guardado: "scrypt$<sal en hex>$<hash en hex>". Nunca se guarda la contraseña.
function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, KEY_LENGTH).toString('hex');
  return `scrypt$${salt}$${hash}`;
}

// Compara una contraseña con el hash guardado en tiempo constante.
function verifyPassword(password, storedHash) {
  const [algorithm, salt, hash] = String(storedHash).split('$');
  if (algorithm !== 'scrypt' || !salt || !hash) {
    return false;
  }
  const expected = Buffer.from(hash, 'hex');
  const actual = scryptSync(String(password), salt, expected.length);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

module.exports = { hashPassword, verifyPassword };