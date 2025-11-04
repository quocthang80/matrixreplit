import MatrixGrid from "../MatrixGrid";
import { useState } from "react";

export default function MatrixGridExample() {
  const topics = ["Phương trình bậc nhất", "Hàm số bậc hai", "Hình học không gian"];
  const [cells, setCells] = useState({
    "0-0": { multipleChoice: 3, trueFalse: 1, essay: 0 },
    "0-1": { multipleChoice: 2, trueFalse: 0, essay: 1 },
    "1-0": { multipleChoice: 4, trueFalse: 0, essay: 0 },
    "2-2": { multipleChoice: 1, trueFalse: 1, essay: 1 },
  });

  return (
    <MatrixGrid
      topics={topics}
      cells={cells}
      onCellClick={(t, l) => console.log(`Clicked: Topic ${t}, Level ${l}`)}
    />
  );
}
