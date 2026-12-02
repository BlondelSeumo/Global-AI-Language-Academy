import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fluency} from '../src/fluency';
test('fluency handles empty recording',()=>assert.equal(fluency([],3),null));
test('fluency counts internal pauses and rate',()=>{const m=fluency([{word:'hello',start:0,end:0.5,confidence:0.9},{word:'world',start:1.5,end:2,confidence:0.7}],4);assert.equal(m?.rate,30);assert.equal(m?.pauses,1);assert.equal(m?.pauseSeconds,1);assert.equal(m?.confidence,80)});
