$(function () {
  let current = "X";
  let board = Array(9).fill(null);
  let gameOver = false;

  function checkWin() {
    const winPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let [a, b, c] of winPatterns) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        $("#status").text(board[a] + " wins!");
        gameOver = true;
        return;
      }
    }

    if (board.every((cell) => cell)) {
      $("#status").text("Equal !");
      gameOver = true;
    }
  }

  $(".cell").click(function () {
    const i = $(this).data("i");
    if (board[i] || gameOver) return;

    board[i] = current;
    $(this).text(current);

    checkWin();

    if (!gameOver) {
      current = current === "X" ? "O" : "X";
      $("#status").text("Turn: " + current);
    }
  });

  $("#reset").click(function () {
    board = Array(9).fill(null);
    gameOver = false;
    current = "X";
    $(".cell").text("");
    $("#status").text("Turn: X");
  });
});
