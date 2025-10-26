import { useState } from "react";
import { evaluateGridImproved } from "./game";
import "./styles.css";

const createEmptyGrid = (rows, cols) =>
	Array.from({ length: rows }, () => Array(cols).fill(0));

const numRows = 15;
const numCols = 15;

function App() {
	const [grid, setGrid] = useState(createEmptyGrid(numRows, numCols));

	const toggleCell = (i, j) => {
		const newGrid = structuredClone(grid);
		newGrid[i][j] = grid[i][j] ? 0 : 1;
		setGrid(newGrid);
	};

	const next = () => setGrid(evaluateGridImproved(grid));
	const clear = () => setGrid(createEmptyGrid(numRows, numCols));

	// const randomize = () =>
	// 	setGrid(
	// 		Array.from({ length: numRows }, () =>
	// 			Array(numCols)
	// 				.fill(0)
	// 				.map(() => (Math.random() > 0.7 ? 1 : 0)),
	// 		),
	// 	);

	// const randomize = () => {
	// 	setGrid((prev) => {
	// 		const newGrid = structuredClone(prev);

	// 		const startRow = Math.floor(Math.random() * (numRows - 2));
	// 		const startCol = Math.floor(Math.random() * (numCols - 2));

	// 		for (let i = startRow; i < startRow + 3; i++) {
	// 			for (let j = startCol; j < startCol + 3; j++) {
	// 				newGrid[i][j] = Math.random() > 0.5 ? 1 : 0;
	// 			}
	// 		}
	// 		return newGrid;
	// 	});
	// };

	const randomize = () => {
		setGrid((prev) => {
			const newGrid = structuredClone(prev);

			const midRow = Math.floor(numRows / 2);
			const midCol = Math.floor(numCols / 2);

			for (let i = midRow - 1; i <= midRow + 1; i++) {
				for (let j = midCol - 1; j <= midCol + 1; j++) {
					newGrid[i][j] = Math.random() > 0.5 ? 1 : 0;
				}
			}
			return newGrid;
		});
	};

	return (
		<div className="app">
			<h2>Conway’s Game of Life</h2>

			<div
				className="grid"
				style={{ gridTemplateColumns: `repeat(${numCols}, 25px)` }}
			>
				{grid.map((row, i) =>
					row.map((cell, j) => (
						<div
							key={`${i}-${j}`}
							className={`cell ${cell ? "alive" : ""}`}
							onClick={() => toggleCell(i, j)}
						/>
					)),
				)}
			</div>

			<div className="controls">
				<button onClick={next}>Next Step</button>
				<button onClick={clear}>Clear</button>
				<button onClick={randomize}>Random</button>
			</div>
		</div>
	);
}

export default App;
