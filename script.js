// Substitution cipher mapping
const cipherMap = {
  a:'q', b:'w', c:'e', d:'r', e:'t', f:'y', g:'u', h:'i', i:'o', j:'p',
  k:'a', l:'s', m:'d', n:'f', o:'g', p:'h', q:'j', r:'k', s:'l', t:'z',
  u:'x', v:'c', w:'v', x:'b', y:'n', z:'m'
};

// Create reverse mapping for decryption
const reverseMap = Object.fromEntries(Object.entries(cipherMap).map(([k,v]) => [v,k]));

function encryptText() {
  const input = document.getElementById('inputText').value.toLowerCase();
  let output = '';

  for (let char of input) {
    if (cipherMap[char]) output += cipherMap[char];
    else output += char; // keep non-letters as is
  }

  document.getElementById('outputText').value = output;
}

function decryptText() {
  const input = document.getElementById('outputText').value.toLowerCase();
  let output = '';

  for (let char of input) {
    if (reverseMap[char]) output += reverseMap[char];
    else output += char;
  }

  document.getElementById('inputText').value = output;
}
