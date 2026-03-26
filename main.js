class Square {
  constructor(x, y, parent) {
    this.x = x;
    this.y = y;
    this.parent = parent;
  }
}
const test = new Square(0, 0);
const knightMoves = (start, end) => {
  start = new Square(start[0], start[1], null);
  const allMoves = [
    [+2, +1],
    [+1, +2],
    [-1, +2],
    [-2, +1],
    [-2, -1],
    [-1, -2],
    [+1, -2],
    [+2, -1],
  ];
  const queArr = [start];
  const visitedSquares = [];
  function visitedPush(x, y) {
    visitedSquares.push([x, y]);
  }
  const includes = (value) => {
    const copyArr = [...visitedSquares];
    let current = copyArr.shift();
    while (current) {
      if (value.x === current[0] && value.y === current[1]) {
        return true;
      } else {
        current = copyArr.shift();
      }
    }
    return false;
  };
  while (queArr.length > 0) {
    let curr = queArr.shift();
    if (end[0] == curr.x && end[1] == curr.y) {
      const path = [];
      path.push([curr.x, curr.y]);
      while (curr.parent !== null) {
        path.push([curr.parent.x, curr.parent.y]);
        curr = curr.parent;
      }
      return path.reverse();
    }
    if (includes(curr) === true) {
      continue;
    }
    visitedPush(curr.x, curr.y);
    for (const move of allMoves) {
      let altCurr = [curr.x, curr.y];
      altCurr[0] = curr.x + move[0];
      altCurr[1] = curr.y + move[1];
      if (altCurr[0] < 0 || altCurr[1] < 0) {
        continue;
      }
      if (altCurr[0] > 7 || altCurr[1] > 7) {
        continue;
      }
      queArr.push(new Square(altCurr[0], altCurr[1], curr));
    }
  }
};

console.log(knightMoves([0, 0], [1, 1]));
