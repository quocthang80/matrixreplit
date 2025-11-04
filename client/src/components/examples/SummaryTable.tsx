import SummaryTable from "../SummaryTable";

export default function SummaryTableExample() {
  const topics = ["Phương trình bậc nhất", "Hàm số bậc hai", "Hình học không gian"];
  const cells = {
    "0-0": { multipleChoice: 3, trueFalse: 1, essay: 0 },
    "0-1": { multipleChoice: 2, trueFalse: 0, essay: 1 },
    "1-0": { multipleChoice: 4, trueFalse: 0, essay: 0 },
    "2-2": { multipleChoice: 1, trueFalse: 1, essay: 1 },
  };
  const scoreSettings = { knowledge: 40, comprehension: 40, application: 20 };

  return (
    <SummaryTable topics={topics} cells={cells} scoreSettings={scoreSettings} />
  );
}
