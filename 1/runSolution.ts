import { solution } from './solution.ts';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const inputPath = join(__dirname, 'input.txt');
const input = readFileSync(inputPath, 'utf-8').trim().split('\n');

const result = solution(input);
console.log('Result:', result);
