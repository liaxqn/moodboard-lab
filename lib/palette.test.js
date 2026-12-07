import test from 'node:test';import assert from 'node:assert/strict';import {extractPalette,ink,DEFAULT} from './palette.js';
test('extracts five valid colors from solid input',()=>{const p=extractPalette(new Uint8ClampedArray([120,80,60,255]));assert.equal(p.length,5);assert(p.every(c=>/^#[A-F0-9]{6}$/.test(c)));assert(p.includes('#78503C'))});
test('transparent image falls back to sample',()=>assert.deepEqual(extractPalette([0,0,0,0]),DEFAULT));
test('contrasting text',()=>{assert.equal(ink('#000000'),'#FFFFFF');assert.equal(ink('#FFFFFF'),'#111111')});
