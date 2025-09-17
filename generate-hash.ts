import * as bcrypt from 'bcrypt';

async function gerarHash() {
  const password = '123456'; // senha desejada
  const hash = await bcrypt.hash(password, 10);
  console.log('Hash gerado:', hash);
}

gerarHash();
