import {test} from 'node:test';import assert from 'node:assert/strict';import {studyPlan} from '../src/studyPlan';
const course=['a','b','c'].map(id=>({id,title:id,frTitle:id}));
test('prioritizes mistakes and excludes completed lessons from new queue',()=>{const p=studyPlan(course,['a'],['a','outside'],2,0);assert.deepEqual(p.scheduled.map(l=>l.id),['a','b']);assert.equal(p.completed,1)});
test('daily goal reached retains optional review',()=>{const p=studyPlan(course,[],['b'],2,3);assert.equal(p.scheduled.length,0);assert.equal(p.review.length,1)});
test('empty course has no tasks',()=>assert.equal(studyPlan([],[],[],2,0).scheduled.length,0));
