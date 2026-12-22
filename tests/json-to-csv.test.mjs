import test from 'node:test';
import assert from 'node:assert/strict';
import { convertJsonToCsv as convert } from '../src/tools/json/convertJsonToCsv.ts';

for (const [name, data, delimiter, expected] of [
  ['single object', {a: 0, b: false}, ',', 'a,b\n0,false'],
  ['sparse records', [{a:1}, {b:2, a:null}], ',', 'a,b\n1,\n,2'],
  ['own keys only', [{constructor:1, toString:2}, {}], ',', 'constructor,toString\n1,2\n,'],
  ['tabs', {a:'x\ty', b:3}, '\t', 'a\tb\n"x\ty"\t3'],
  ['semicolon', {'a;b':'x;y'}, ';', '"a;b"\n"x;y"'],
  ['line breaks', {a:'x\ry', b:'x\ny'}, ',', 'a,b\n"x\ry","x\ny"'],
  ['quotes and commas', {'a,b':'a"b'}, ',', '"a,b"\n"a""b"'],
  ['nested data', {a:{b:2}, c:[1,2]}, ',', 'a,c\n"{""b"":2}","[1,2]"'],
  ['Unicode', {name:'রিক'}, ',', 'name\nরিক'],
]) {
  test(name, () => assert.equal(convert(JSON.stringify(data), delimiter), expected));
}

for (const [input, error] of [
  [' ', /enter JSON/], ['{', SyntaxError], ['[]', /empty/], ['[{}]', /property/],
  ['null', /Row 1/], ['[{},null]', /Row 2/], ['[{},[]]', /Row 2/], ['[1]', /Row 1/],
]) {
  test('rejects ' + JSON.stringify(input), () => assert.throws(() => convert(input, ','), error));
}
