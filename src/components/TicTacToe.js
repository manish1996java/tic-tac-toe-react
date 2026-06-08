import React from 'react'

const TicTacToe = ({boardSize = 3}) => {
    const [moves, setMoves] = useState([]);
    const [winner, setWinner] = useState(null);

    const board = Array.from({ length: boardSize }, () => Array.from({ length: boardSize }).fill(null))
    moves.forEach(([r, c], i) => {
        if (i % 2 == 0) {
            board[r][c] = "X"
        } else {
            board[r][c] = "O"
        }
    })


    const handleClick = (r, c) => {
        if (winner || board[r][c]) return;
        let newMoves = [...moves, [r, c]];
        setMoves(newMoves);
        let result = getTTTResult(newMoves, boardSize);
        setWinner(result);
    }

    const handleReset = () => {
        setMoves([]);
        setWinner(null);
    }

    let currentPlayer = moves.length % 2 == 0 ? "X" : "0"

    let message = ""
    if (winner) {
        console.log("winner", winner)
        if (winner == "draw") {
            message = "Match is draw";
        } else {
            message = `Player ${winner} has won!`;
        }
    } else {
        message = `Player ${currentPlayer} turn`
    }

    return (
        <div>
            <h2> Tic Tac Toe</h2>
            <h3>{message}</h3>
            <div className='board' style={{
                gridTemplateRows: `repeat(${boardSize},40px)`,
                gridTemplateColumns: `repeat(${boardSize},40px)`
            }}>
                {board.map((row, r) => {
                    return row.map((cell, c) => {
                        return <button key={`${r}-${c}`} onClick={() => handleClick(r, c)}>
                            {cell}
                        </button>
                    })
                })}
            </div>
            <button onClick={handleReset}>Reset Game</button>
        </div>
    );
}

export default TicTacToe