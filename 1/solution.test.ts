import assert from 'node:assert/strict';
import { test } from 'node:test';

import { solution } from './solution.ts';


const input = `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`;


test('Day 12 - Part 1', () => {
    assert.equal(solution(input.split('\n')), 3); 
});
