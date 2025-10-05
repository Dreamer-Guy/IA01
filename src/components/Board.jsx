import Square from './Square';

export default function Board({ squares, numRows, numCols, onSquareClick, winningLine }) {
    const renderSquare = (i) => {
        const isWinning = winningLine?.includes(i);
        return (
        <Square
            key={i}
            value={squares[i]}
            onClick={() => onSquareClick(i)}
            isWinningSquare={isWinning}
        />
        );
    };

    const boardRows = [];
    for (let row = 0; row < numRows; row++) {
        const cols = [];
        for (let col = 0; col < numCols; col++) {
            cols.push(renderSquare(row * numCols + col));
        }
        boardRows.push(
            <div key={row} className="flex">
                {cols}
            </div>
        );
    }

    return <div className="flex flex-col gap-1">{boardRows}</div>;
}
