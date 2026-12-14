'use-strict';

const readline = require('readline-sync');

const inputSize = readline.question('Enter size: ');

console.log('');

let pattern = '';

for (let size = 0; size < inputSize; size++) {
  pattern += '*';
}

for (size = 0; size < inputSize; size++) {
  console.log(pattern);
}

