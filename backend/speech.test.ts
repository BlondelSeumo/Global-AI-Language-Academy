import {test} from 'node:test';import assert from 'node:assert/strict';import {matchSpeech} from '../src/speechScore';
test('transcript comparison ignores punctuation and case',()=>assert.equal(matchSpeech('Guten Morgen!','guten morgen','de'),100));
test('transcript comparison penalizes missing and extra words',()=>{assert.equal(matchSpeech('one two','one','en'),50);assert.equal(matchSpeech('one','one two','en'),50)});
test('Chinese character comparison',()=>assert.equal(matchSpeech('你好','你','zh'),50));
test('flexible English contractions',()=>assert.equal(matchSpeech('Tomorrow I am going to study.','Tomorrow I’m going to study.','en'),100));
test('strict English wording',()=>assert.ok(matchSpeech('I am ready',"I'm ready",'en',true)<100));
