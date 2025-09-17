"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bcrypt = require("bcrypt");
async function gerarHash() {
    const password = '123456';
    const hash = await bcrypt.hash(password, 10);
    console.log('Hash gerado:', hash);
}
gerarHash();
//# sourceMappingURL=generate-hash.js.map