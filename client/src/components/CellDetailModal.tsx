import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles } from "lucide-react";
import GenerateQuestionsModal from "./GenerateQuestionsModal";

interface CellData {
  multipleChoice: number;
  trueFalse: number;
  essay: number;
  questionPosition?: string;
  specification?: string;
}

interface CellDetailModalProps {
  open: boolean;
  onClose: () => void;
  topic: string;
  level: string;
  cellData: CellData;
  onSave: (data: CellData) => void;
}

export default function CellDetailModal({
  open,
  onClose,
  topic,
  level,
  cellData,
  onSave,
}: CellDetailModalProps) {
  const [data, setData] = useState<CellData>(cellData);
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  useEffect(() => {
    setData(cellData);
  }, [cellData, open]);

  const totalQuestions = data.multipleChoice + data.trueFalse + data.essay;
  const totalScore = data.multipleChoice * 0.25 + data.trueFalse * 1 + data.essay * 1;

  const handleSave = () => {
    onSave(data);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg" aria-describedby="cell-detail-description">
        <DialogHeader>
          <DialogTitle>
            Chi tiết: {topic} - {level}
          </DialogTitle>
        </DialogHeader>
        <p id="cell-detail-description" className="sr-only">
          Thiết lập số lượng câu hỏi cho ô ma trận
        </p>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="multiple-choice">
              <i className="fas fa-list mr-2"></i>
              Trắc nghiệm 4 đáp án:
            </Label>
            <Input
              id="multiple-choice"
              type="number"
              min="0"
              max="20"
              value={data.multipleChoice}
              onChange={(e) =>
                setData({ ...data, multipleChoice: Number(e.target.value) })
              }
              data-testid="input-multiple-choice"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="true-false">
              <i className="fas fa-check-square mr-2"></i>
              Câu đúng/sai (1 câu = 4 ý):
            </Label>
            <Input
              id="true-false"
              type="number"
              min="0"
              max="10"
              value={data.trueFalse}
              onChange={(e) =>
                setData({ ...data, trueFalse: Number(e.target.value) })
              }
              data-testid="input-true-false"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="essay">
              <i className="fas fa-edit mr-2"></i>
              Câu tự luận:
            </Label>
            <Input
              id="essay"
              type="number"
              min="0"
              max="10"
              value={data.essay}
              onChange={(e) => setData({ ...data, essay: Number(e.target.value) })}
              data-testid="input-essay"
            />
          </div>
          <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-md">
            <div className="text-sm text-blue-700 dark:text-blue-300">
              <p>
                <strong>Tổng câu hỏi:</strong>{" "}
                <span data-testid="total-questions">{totalQuestions}</span> câu
              </p>
              <p>
                <strong>Tổng điểm:</strong>{" "}
                <span data-testid="total-score">{totalScore.toFixed(2)}</span> điểm
              </p>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="position">
              <i className="fas fa-map-marker-alt mr-2"></i>
              Vị trí câu hỏi trong đề:
            </Label>
            <Input
              id="position"
              placeholder="VD: Câu 1-5, 10-12"
              value={data.questionPosition || ""}
              onChange={(e) =>
                setData({ ...data, questionPosition: e.target.value })
              }
              data-testid="input-position"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="specification">
              <i className="fas fa-file-alt mr-2"></i>
              Yêu cầu cần đạt:
            </Label>
            <Textarea
              id="specification"
              placeholder="Mô tả yêu cầu kiến thức..."
              value={data.specification || ""}
              onChange={(e) =>
                setData({ ...data, specification: e.target.value })
              }
              rows={3}
              data-testid="input-specification"
            />
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={() => setShowGenerateModal(true)}
            data-testid="button-ai-generate"
            disabled={totalQuestions === 0}
          >
            <Sparkles className="mr-2 h-4 w-4" />
            Sinh câu hỏi AI
          </Button>
          <div className="flex-1" />
          <Button
            variant="outline"
            onClick={onClose}
            data-testid="button-cancel-cell"
          >
            Hủy
          </Button>
          <Button
            onClick={handleSave}
            data-testid="button-save-cell"
          >
            Lưu
          </Button>
        </DialogFooter>
        <GenerateQuestionsModal
          open={showGenerateModal}
          onClose={() => setShowGenerateModal(false)}
          topic={topic}
          level={level}
          cellData={data}
        />
      </DialogContent>
    </Dialog>
  );
}
