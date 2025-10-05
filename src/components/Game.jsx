import { useState } from 'react';
import Board from './Board';

const TYPE_OF_WIN={
    ROW: 'ROW',
    COL: 'COL',
    RIGHT_DIAGONAL: 'RIGHT_DIAGONAL',
    LEFT_DIAGONAL: 'LEFT_DIAGONAL',
}

const convertArrayToMaxtrix=(squares, numRows, numCols) => {
    const matrix = [];
    for (let i = 0; i < numRows; i++) {
        matrix.push(squares.slice(i * numCols, (i + 1) * numCols));
    }
    return matrix;
}

const isHavingConsecutiveRow=(matrix, row , col, numSquareToWin) => {
    let count = 1;
    for(let i=col+1; i< matrix[0].length; i++) {
        if (matrix[row][i] && matrix[row][i] === matrix[row][i - 1]) {
            count++;
        }
        else {
            break;
        }
        if (count === numSquareToWin) return true;
    }
    return false;
}

const isHavingConsecutiveCol=(matrix, row, col, numSquareToWin) => {
    let count = 1;
    for(let i=row+1; i< matrix.length; i++) {
        if (matrix[i][col] && matrix[i][col] === matrix[i - 1][col]) {
            count++;
        }
        else{
            break;
        }
        if (count === numSquareToWin){
            return true;
        }
    }
    return false;
}

const isHavingConsecutiveRightDiagonal=(matrix, row, col, numSquareToWin) => {
    let count=1;
    const numRows=matrix.length;
    const numCols=matrix[0].length;
    // Check main diagonals (top-left to bottom-right)
    while(row + count < numRows && col + count < numCols) {
        if (matrix[row][col] && matrix[row][col] === matrix[row + count][col + count]) {
            count++;
        } 
        else {
            break;
        }
        if (count === numSquareToWin) {
                return true;
        }
    }
    return false;
}

const isHavingConsecutiveLeftDiagonal=(matrix, row, col, numSquareToWin) => {
    let count=1;
    const numRows=matrix.length;
    const numCols=matrix[0].length;
    // Check anti-diagonals (top-right to bottom-left)
    while(row + count < numRows && col - count >= 0) {
        if (matrix[row][col] && matrix[row][col] === matrix[row + count][col - count]) {
            count++;
        } 
        else {
            break;
        }
        if (count === numSquareToWin) {
                return true;
        }
    }
    return false;
}

const buildWinningLine=(startRow, startCol,numCols,numSquareToWin,type) => {
    const line = [];
    const startIndex= startRow * numCols + startCol;
    if(type === TYPE_OF_WIN.ROW){
        for(let i=0; i<numSquareToWin; i++){
            line.push(startIndex + i);
        }
    }
    else if(type === TYPE_OF_WIN.COL){
        for(let i=0; i<numSquareToWin; i++){
            line.push(startIndex + i * numCols);
        }
    }
    else if(type === TYPE_OF_WIN.RIGHT_DIAGONAL){
        for(let i=0; i<numSquareToWin; i++){
            line.push(startIndex + i * (numCols + 1));
        }
    }
    else if(type === TYPE_OF_WIN.LEFT_DIAGONAL){
        for(let i=0; i<numSquareToWin; i++){
            line.push(startIndex + i * (numCols - 1));
        }
    }
    return line;
}

function calculateWinner(squares,numRows,numCols,numSquareToWin) {
    
    const matrix = convertArrayToMaxtrix(squares, numRows, numCols);
    for (let row = 0; row < numRows; row++) {
        for (let col = 0; col < numCols; col++) {
            if(!matrix[row][col]){
                continue;
            }
            if(isHavingConsecutiveRow(matrix,row,col,numSquareToWin)){
                return { winner: matrix[row][col], 
                    line: buildWinningLine(row,col,numCols,numSquareToWin,TYPE_OF_WIN.ROW) };
            }
            if(isHavingConsecutiveCol(matrix,row,col,numSquareToWin)){
                return { winner: matrix[row][col], 
                    line: buildWinningLine(row,col,numCols,numSquareToWin,TYPE_OF_WIN.COL) };
            }
            if(isHavingConsecutiveLeftDiagonal(matrix,row,col,numSquareToWin)){
                return { winner: matrix[row][col], 
                    line: buildWinningLine(row,col,numCols,numSquareToWin,TYPE_OF_WIN.LEFT_DIAGONAL) };
            }
            if(isHavingConsecutiveRightDiagonal(matrix,row,col,numSquareToWin)){
                return { winner: matrix[row][col], 
                    line: buildWinningLine(row,col,numCols,numSquareToWin,TYPE_OF_WIN.RIGHT_DIAGONAL) };
            }
        }
    }
    return null;
}

export default function Game() {
    const numRows=4;
    const numCols=4;
    const numSquareToWin=4;
    const [history, setHistory] = useState([{ 
        squares: Array(numRows*numCols).fill(null), 
        location: null }]);
    const [currentMove, setCurrentMove] = useState(0);
    const [isAscending, setIsAscending] = useState(true);
    const xIsNext = currentMove % 2 === 0;
    const currentSquares = history[currentMove].squares;

    const handlePlay = (i) => {
        const newHistory = history.slice(0, currentMove + 1);
        const nextSquares = currentSquares.slice();
        if(nextSquares[i] || calculateWinner(currentSquares,numRows,numCols,numSquareToWin)) return;
        nextSquares[i] = xIsNext ? 'X' : 'O';
        const location = `(${Math.floor(i / numCols) + 1}, ${i % numCols + 1}): ${xIsNext ? 'X' : 'O'}`;
        setHistory([...newHistory, { squares: nextSquares, location }]);
        setCurrentMove(newHistory.length);
    };

    const jumpTo = (move) => setCurrentMove(move);

    const winnerData = calculateWinner(currentSquares,numRows,numCols,numSquareToWin);
    const winner = winnerData?.winner;
    const winningLine = winnerData?.line;

    const moves = history.map((step, move) => {
        const desc = move
        ? (move === currentMove
            ? `You are at move #${move}`
            : `Go to move #${move} ${step.location}`)
        : 'Go to game start';

        return (
        <li key={move} className="my-1">
            {move === currentMove ? (
            <span className="text-blue-600 font-semibold">{desc}</span>
            ) : (
            <button
                onClick={() => jumpTo(move)}
                className="px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-sm"
            >
                {desc}
            </button>
            )}
        </li>
        );
    });

    if (!isAscending) moves.reverse();

    let status;
    if (winner) status = `Winner: ${winner}`;
    else if (!currentSquares.includes(null)) status = 'Draw!';
    else status = `Next player: ${xIsNext ? 'X' : 'O'}`;

    return (
        <div className="flex flex-col items-center mt-10 gap-8">
            <div className="flex gap-8">
                <div className="flex items-start p-4 rounded-xl bg-white">
                    <div className='shadow-2xl p-4 rounded-xl bg-white'>
                        <Board
                        numRows={numRows}
                        numCols={numCols}
                        squares={currentSquares}
                        onSquareClick={handlePlay}
                        winningLine={winningLine}
                    />
                    </div>
                </div>

                <div className="flex flex-col items-start gap-3">
                    <div className="text-lg font-semibold">{status}</div>
                    <button
                        onClick={() => setIsAscending(!isAscending)}
                        className="px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded"
                    >
                        Toggle Order ({isAscending ? 'Asc' : 'Desc'})
                    </button>
                    <ol className="text-sm">{moves}</ol>
                </div>
            </div>
        </div>
    );
}
