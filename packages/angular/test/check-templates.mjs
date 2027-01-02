// Compiles the fixtures with the Angular compiler, without writing any file, to
// check that templates using the generated wrappers are type-checked: the valid
// one must compile, and every binding of the invalid one must be refused.
import assert from 'node:assert/strict';
import { fileURLToPath, URL } from 'node:url';

import { formatDiagnostics, performCompilation, readConfiguration } from '@angular/compiler-cli';

const { options } = readConfiguration(fileURLToPath(new URL('../tsconfig.json', import.meta.url)));

function compile(fixture) {
  const { diagnostics } = performCompilation({
    rootNames: [fileURLToPath(new URL(`fixtures/${fixture}`, import.meta.url))],
    options: { ...options, noEmit: true },
  });
  return diagnostics;
}

const valid = compile('valid.ts');
assert.equal(valid.length, 0, formatDiagnostics(valid));

const messages = compile('invalid.ts').map(({ messageText }) =>
  typeof messageText === 'string' ? messageText : messageText.messageText,
);
const expected = [
  /'"unknown"' is not assignable to type '"primary" \| "secondary"'/,
  /'number' is not assignable to type 'string'/,
  /'void' is not assignable to parameter of type 'string'/,
  /Can't bind to 'unknownProp'/,
];
assert.equal(messages.length, expected.length, messages.join('\n'));
expected.forEach((pattern, index) => assert.match(messages[index], pattern));
