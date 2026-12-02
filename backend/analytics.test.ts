import {test} from 'node:test';import assert from 'node:assert/strict';import {csv} from '../src/analyticsCsv';
test('CSV escapes quotes, newlines and formula prefixes',()=>{assert.equal(csv([{a:'=1+1',b:'a,"b"'}],['a','b']), '"a","b"\r\n"\'=1+1","a,""b"""');assert.equal(csv([{a:null}],['a']),'"a"\r\n""')});
