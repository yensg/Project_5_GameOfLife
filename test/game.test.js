import { changeGridValues, emptyGrid, grid, testFn } from "./game";

test("All cells die", () => {
	expect(testFn(emptyGrid)).toBe([
		[0, 0, 0],
		[0, 0, 0],
		[0, 0, 0],
	]);
});

test("empty game of life 2", () => {
	expect(testFn(grid)).toBe(emptyGrid);
});

test("empty game of life 2", () => {
	expect(changeGridValues()).toBe(emptyGrid);
});
