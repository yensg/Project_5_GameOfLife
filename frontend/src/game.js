export const emptyGrid = [
	[0, 0, 0],
	[0, 0, 0],
	[0, 0, 0],
];

export const grid = [
	[0, 1, 0],
	[0, 1, 0],
	[0, 1, 0],
];

export const testFn = (grid) => {
	return grid;
};

const gridTest = (i, j) => {
	if (i > 0 && grid[i - 1][j]) {
		return grid[i - 1][j];
	} else {
		return "failed test";
	}
};
// console.log(gridTest(0, 0));

export const changeGridValues = () => {
	for (let i = 0; i < 3; i++) {
		for (let j = 0; j < 3; j++) {
			if (grid[i][j]) {
				grid[i][j] = 0;
			} else {
				grid[i][j] = 1;
			}
		}
	}
	return grid;
};
// console.log(changeGridValues());

const checkGridNeighbour = (i, j) => {
	let count = 0;
	// botttom-right
	if (i < grid.length - 1 && j < grid.length - 1 && grid[i + 1][j + 1]) {
		count++;
	}
	// botttom-left
	if (i < grid.length - 1 && j > 0 && grid[i + 1][j - 1]) {
		count++;
	}
	// botttom
	if (i < grid.length - 1 && grid[i + 1][j]) {
		count++;
	}
	// middle-right
	if (j < grid[0].length && grid[i][j + 1]) {
		count++;
	}
	// middle-left
	if (j > 0 && grid[i][j - 1]) {
		count++;
	}
	// top
	if (i > 0 && grid[i - 1][j]) {
		count++;
	}
	// top-left
	if (i > 0 && grid[i - 1][j - 1]) {
		count++;
	}
	// top-right
	if (i > 0 && grid[i - 1][j + 1]) {
		count++;
	}
	return count;
};
// console.log(checkGridNeighbour(0, 0));

const evaluateGrid = (grid) => {
	const originalGrid = structuredClone(grid);
	for (let i = 0; i < 3; i++) {
		for (let j = 0; j < 3; j++) {
			if (grid[i][j]) {
				let count = 0;
				// botttom-right
				if (
					i < grid.length - 1 &&
					j < grid[0].length - 1 &&
					grid[i + 1][j + 1]
				) {
					count++;
				}
				// botttom-left
				if (i < grid.length - 1 && j > 0 && grid[i + 1][j - 1]) {
					count++;
				}
				// botttom
				if (i < grid.length - 1 && grid[i + 1][j]) {
					count++;
				}
				// middle-right
				if (j < grid[0].length - 1 && grid[i][j + 1]) {
					count++;
				}
				// middle-left
				if (j > 0 && grid[i][j - 1]) {
					count++;
				}
				// top
				if (i > 0 && grid[i - 1][j]) {
					count++;
				}
				// top-left
				if (i > 0 && grid[i - 1][j - 1]) {
					count++;
				}
				// top-right
				if (i > 0 && grid[i - 1][j + 1]) {
					count++;
				}
				console.log(count);
				if (count === 2 || count === 3) {
					originalGrid[i][j] = 1;
				} else {
					originalGrid[i][j] = 0;
				}
				console.log(originalGrid);
			} else {
				let count = 0;
				// botttom-right
				if (
					i < grid.length - 1 &&
					j < grid[0].length - 1 &&
					grid[i + 1][j + 1]
				) {
					count++;
				}
				// botttom-left
				if (i < grid.length - 1 && j > 0 && grid[i + 1][j - 1]) {
					count++;
				}
				// botttom
				if (i < grid.length - 1 && grid[i + 1][j]) {
					count++;
				}
				// middle-right
				if (j < grid[0].length - 1 && grid[i][j + 1]) {
					count++;
				}
				// middle-left
				if (j > 0 && grid[i][j - 1]) {
					count++;
				}
				// top
				if (i > 0 && grid[i - 1][j]) {
					count++;
				}
				// top-left
				if (i > 0 && grid[i - 1][j - 1]) {
					count++;
				}
				// top-right
				if (i > 0 && grid[i - 1][j + 1]) {
					count++;
				}

				if (count === 3) {
					originalGrid[i][j] = 1;
				} else {
					originalGrid[i][j] = 0;
				}
			}
		}
	}
	return originalGrid;
};
// console.log(evaluateGrid(grid));

export const checkGrideNeighbourImproved = (grid, i, j) => {
	const rows = grid.length;
	const cols = grid[0].length;
	let count = 0;
	for (let x = -1; x < 2; x++) {
		for (let y = -1; y < 2; y++) {
			if (x === 0 && y === 0) continue;
			const row = i + y;
			const col = j + x;

			if (row >= 0 && row < rows && col >= 0 && col < cols && grid[row][col])
				count++;
		}
	}
	return count;
};

export const evaluateGridImproved = (grid) => {
	const rows = grid.length;
	const cols = grid[0].length;
	const newGrid = [];
	for (let i = 0; i < rows; i++) {
		newGrid[i] = [];
		for (let j = 0; j < cols; j++) {
			const count = checkGrideNeighbourImproved(grid, i, j);

			if (grid[i][j]) {
				newGrid[i][j] = count === 2 || count === 3 ? 1 : 0;
			} else {
				newGrid[i][j] = count === 3 ? 1 : 0;
			}
		}
	}
	return newGrid;
};

console.log(evaluateGridImproved(grid));
