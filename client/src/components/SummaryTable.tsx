interface CellData {
  multipleChoice: number;
  trueFalse: number;
  essay: number;
}

interface ScoreSettings {
  knowledge: number;
  comprehension: number;
  application: number;
}

interface SummaryTableProps {
  topics: string[];
  cells: Record<string, CellData>;
  scoreSettings: ScoreSettings;
}

export default function SummaryTable({ topics, cells, scoreSettings }: SummaryTableProps) {
  const getCellData = (topicIdx: number, levelIdx: number): CellData => {
    const key = `${topicIdx}-${levelIdx}`;
    return cells[key] || { multipleChoice: 0, trueFalse: 0, essay: 0 };
  };

  const calculateScore = (data: CellData): number => {
    // Multiple choice: 0.25 points each
    // True/False: 0.25 points each (4 statements)
    // Essay: Variable, assuming 1 point each for simplicity
    return data.multipleChoice * 0.25 + data.trueFalse * 1 + data.essay * 1;
  };

  const getTopicTotal = (topicIdx: number) => {
    let total = 0;
    for (let i = 0; i < 3; i++) {
      const data = getCellData(topicIdx, i);
      total += data.multipleChoice + data.trueFalse + data.essay;
    }
    return total;
  };

  const getTopicScore = (topicIdx: number) => {
    let score = 0;
    for (let i = 0; i < 3; i++) {
      score += calculateScore(getCellData(topicIdx, i));
    }
    return score;
  };

  const getLevelTotal = (levelIdx: number) => {
    let total = 0;
    topics.forEach((_, topicIdx) => {
      const data = getCellData(topicIdx, levelIdx);
      total += data.multipleChoice + data.trueFalse + data.essay;
    });
    return total;
  };

  const grandTotal = topics.reduce((sum, _, idx) => sum + getTopicTotal(idx), 0);
  const grandScore = topics.reduce((sum, _, idx) => sum + getTopicScore(idx), 0);

  if (topics.length === 0) {
    return null;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-muted">
            <th className="border border-border px-4 py-2 text-left font-semibold">
              Chủ đề
            </th>
            <th className="border border-border px-4 py-2 text-center font-semibold">
              Nhận biết
              <br />
              <span className="text-xs text-muted-foreground font-normal">
                ({scoreSettings.knowledge}%)
              </span>
            </th>
            <th className="border border-border px-4 py-2 text-center font-semibold">
              Thông hiểu
              <br />
              <span className="text-xs text-muted-foreground font-normal">
                ({scoreSettings.comprehension}%)
              </span>
            </th>
            <th className="border border-border px-4 py-2 text-center font-semibold">
              Vận dụng
              <br />
              <span className="text-xs text-muted-foreground font-normal">
                ({scoreSettings.application}%)
              </span>
            </th>
            <th className="border border-border px-4 py-2 text-center font-semibold">
              Tổng
            </th>
            <th className="border border-border px-4 py-2 text-center font-semibold">
              Điểm
            </th>
          </tr>
        </thead>
        <tbody>
          {topics.map((topic, topicIdx) => (
            <tr key={topicIdx} className="hover:bg-accent/50">
              <td className="border border-border px-4 py-2" data-testid={`summary-topic-${topicIdx}`}>
                {topic}
              </td>
              {[0, 1, 2].map((levelIdx) => {
                const data = getCellData(topicIdx, levelIdx);
                const total = data.multipleChoice + data.trueFalse + data.essay;
                return (
                  <td
                    key={levelIdx}
                    className="border border-border px-4 py-2 text-center font-mono"
                    data-testid={`summary-cell-${topicIdx}-${levelIdx}`}
                  >
                    {total > 0 ? total : "-"}
                  </td>
                );
              })}
              <td className="border border-border px-4 py-2 text-center font-mono font-semibold">
                {getTopicTotal(topicIdx)}
              </td>
              <td className="border border-border px-4 py-2 text-center font-mono font-semibold text-primary">
                {getTopicScore(topicIdx).toFixed(2)}
              </td>
            </tr>
          ))}
          <tr className="bg-muted font-semibold">
            <td className="border border-border px-4 py-2">Tổng cộng</td>
            {[0, 1, 2].map((levelIdx) => (
              <td key={levelIdx} className="border border-border px-4 py-2 text-center font-mono">
                {getLevelTotal(levelIdx)}
              </td>
            ))}
            <td className="border border-border px-4 py-2 text-center font-mono">
              {grandTotal}
            </td>
            <td className="border border-border px-4 py-2 text-center font-mono text-primary">
              {grandScore.toFixed(2)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
