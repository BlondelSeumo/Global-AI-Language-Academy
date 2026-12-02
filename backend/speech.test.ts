import {test} from 'node:test';import assert from 'node:assert/strict';import {matchSpeech} from '../src/speechScore';
test('transcript comparison ignores punctuation and case',()=>assert.equal(matchSpeech('Guten Morgen!','guten morgen','de'),100));
test('transcript comparison penalizes missing and extra words',()=>{assert.equal(matchSpeech('one two','one','en'),50);assert.equal(matchSpeech('one','one two','en'),50)});
test('Chinese character comparison',()=>assert.equal(matchSpeech('你好','你','zh'),50));
