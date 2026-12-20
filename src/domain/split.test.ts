import {expect, test} from 'vitest';
import {splitEqual} from './split.ts';

test('splitEqual(450, 4) should be 112.5', () =>{
    expect(splitEqual(450,4)).toBe(112.5);
})