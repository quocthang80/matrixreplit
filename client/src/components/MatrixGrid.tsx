import { Fragment } from "react";
import { Card } from "@/components/ui/card";

interface CellData {
  multipleChoice: number;
  trueFalse: number;
  essay: number;
}

interface MatrixGridProps {
  topics: string[];
  cells: Record<string, CellData>;
  onCellClick: (topicIndex: number, levelIndex: number) => void;
}

const LEVELS = ["Nhận biết", "Thông hiểu", "Vận dụng"];

export default function MatrixGrid({ topics, cells, onCellClick }: MatrixGridProps) {
  const getCellKey = (topicIdx: number, levelIdx: number) => `${topicIdx}-${levelIdx}`;
  
  const getCellData = (topicIdx: number, levelIdx: number): CellData => {
    return cells[getCellKey(topicIdx, levelIdx)] || { multipleChoice: 0, trueFalse: 0, essay: 0 };
  };

  const getTotalQuestions = (data: CellData) => {
    return data.multipleChoice + data.trueFalse + data.essay;
  };

  const isFilled = (data: CellData) => {
    return getTotalQuestions(data) > 0;
  };

  if (topics.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <i className="fas fa-table text-4xl mb-4 block"></i>
        <p>Thêm chủ đề để bắt đầu tạo ma trận</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <div className="min-w-full">
        <div className="grid gap-2" style={{ gridTemplateColumns: `200px repeat(${LEVELS.length}, 1fr)` }}>
          {/* Header */}
          <div className="font-semibold text-sm p-4 bg-muted rounded-md">
            Chủ đề / Mức độ
          </div>
          {LEVELS.map((level, idx) => (
            <div key={idx} className="font-semibold text-sm p-4 bg-muted rounded-md text-center">
              {level}
            </div>
          ))}

          {/* Matrix cells */}
          {topics.map((topic, topicIdx) => (
            <Fragment key={`row-${topicIdx}`}>
              <div className="font-medium text-sm p-4 bg-card rounded-md border border-card-border">
                {topic}
              </div>
              {LEVELS.map((_, levelIdx) => {
                const cellData = getCellData(topicIdx, levelIdx);
                const totalQ = getTotalQuestions(cellData);
                const filled = isFilled(cellData);

                return (
                  <Card
                    key={`cell-${topicIdx}-${levelIdx}`}
                    className={`p-4 cursor-pointer transition-all hover:border-primary hover:shadow-md ${
                      filled ? "bg-blue-50 dark:bg-blue-950/20 border-blue-400 dark:border-blue-600" : ""
                    }`}
                    onClick={() => onCellClick(topicIdx, levelIdx)}
                    data-testid={`matrix-cell-${topicIdx}-${levelIdx}`}
                  >
                    <div className="text-center">
                      {filled ? (
                        <>
                          <div className="font-mono text-xl font-bold text-primary">{totalQ}</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {cellData.multipleChoice > 0 && <div>TN: {cellData.multipleChoice}</div>}
                            {cellData.trueFalse > 0 && <div>Đ/S: {cellData.trueFalse}</div>}
                            {cellData.essay > 0 && <div>TL: {cellData.essay}</div>}
                          </div>
                        </>
                      ) : (
                        <div className="text-muted-foreground">
                          <i className="fas fa-plus"></i>
                        </div>
                      )}
                    </div>
                  </Card>
                );
              })}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
