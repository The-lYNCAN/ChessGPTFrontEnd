const game = new Chess();

const board = Chessboard('board', {
    draggable: true,
    position: 'start',

    pieceTheme:
        'https://chessboardjs.com/img/chesspieces/wikipedia/{piece}.png',

    onDrop(source, target) {
        const move = game.move({
            from: source,
            to: target,
            promotion: 'q'
        });

        if (move === null)
            return 'snapback';

        board.position(game.fen());

        if (game.game_over()) {
            alert("Game Over!");
        }
        playBot()
    }
});


async function playBot() {
    const tokens = game.history({ verbose: true }).map(move =>
    move.from + move.to + (move.promotion || "")
    );
    const response = await fetch("https://zookeeper-armoire-rebuild.ngrok-free.dev/predict", {
    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify({
        tokens: tokens
        })
    });

    const data = await response.json();
    const botMove = data
    console.log(data);
    const result = game.move({
        from: botMove.slice(0, 2),
        to: botMove.slice(2, 4),
        promotion: botMove.length === 5 ? botMove[4] : "q"
    });

    if (result === null) {
        console.log("Bot produced an illegal move.");
        alert("bot produced an illegal move which is "+ data)
        return;
    }

    // Redraw the board
    board.position(game.fen());
    
}