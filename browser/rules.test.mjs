import assert from 'node:assert/strict';
import test from 'node:test';
import { candidates, moveSelection } from './rules.mjs';

test('pencil candidates exclude peer values and keyboard stays at row/column edges', () => {
  const grid = Array(81).fill(0);
  grid[1]=1; grid[9]=2; grid[20]=3; grid[13]=4;
  assert.deepEqual(candidates(grid,0),[4,5,6,7,8,9]);
  assert.equal(moveSelection(8,[1,0]),8);
  assert.equal(moveSelection(9,[-1,0]),9);
  assert.equal(moveSelection(9,[0,-1]),0);
});
