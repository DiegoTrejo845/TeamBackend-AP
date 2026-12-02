// Uso: npm run hash-password -- "MiContraseña"
// Imprime el hash para pegarlo en src/data/seed.json (campo passwordHash).
const { hashPassword } = require('../src/utils/password');

const password = process.argv[2];
if (!password) {
  console.error('Uso: npm run hash-password -- "MiContraseña"');
  process.exit(1);
}
console.log(hashPassword(password));