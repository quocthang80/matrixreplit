import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { generateQuestions, type Question } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

interface CellData {
  multipleChoice: number;
  trueFalse: number;
  essay: number;
  specification?: string;
}

interface GenerateQuestionsModalProps {
  open: boolean;
  onClose: () => void;
  topic: string;
  level: string;
  cellData: CellData;
}

export default function GenerateQuestionsModal({
  open,
  onClose,
  topic,
  level,
  cellData,
}: GenerateQuestionsModalProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateQuestions({
        topic,
        level,
        multipleChoiceCount: cellData.multipleChoice,
        trueFalseCount: cellData.trueFalse,
        essayCount: cellData.essay,
        specification: cellData.specification,
      });
      setQuestions(result);
      toast({
        title: "Thành công",
        description: `Đã sinh ${result.length} câu hỏi`,
      });
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể sinh câu hỏi. Vui lòng kiểm tra API key.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyAll = () => {
    const text = questions
      .map((q, idx) => {
        let result = `Câu ${idx + 1}: ${q.question}\n`;
        if (q.type === "multiple_choice" && q.options) {
          result += q.options.join("\n") + "\n";
          result += `Đáp án: ${q.correctAnswer}\n`;
        } else if (q.type === "true_false" && q.statements) {
          q.statements.forEach((s, i) => {
            result += `${i + 1}. ${s.text} - ${s.correct ? "Đúng" : "Sai"}\n`;
          });
        } else if (q.type === "essay" && q.suggestedAnswer) {
          result += `Gợi ý: ${q.suggestedAnswer}\n`;
        }
        if (q.explanation) {
          result += `Giải thích: ${q.explanation}\n`;
        }
        return result + "\n";
      })
      .join("\n");

    navigator.clipboard.writeText(text);
    toast({
      title: "Đã sao chép",
      description: "Nội dung đã được sao chép vào clipboard",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-hidden flex flex-col" aria-describedby="generate-questions-description">
        <DialogHeader>
          <DialogTitle>
            Sinh câu hỏi tự động: {topic} - {level}
          </DialogTitle>
        </DialogHeader>
        <p id="generate-questions-description" className="sr-only">
          Sử dụng AI để tạo câu hỏi tự động cho ma trận
        </p>

        <div className="flex-1 overflow-y-auto space-y-4 py-4">
          {questions.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p className="mb-2">Chưa có câu hỏi nào được sinh</p>
              <p className="text-sm">
                Bấm "Sinh câu hỏi" để tạo {cellData.multipleChoice} câu trắc
                nghiệm, {cellData.trueFalse} câu đúng/sai và {cellData.essay}{" "}
                câu tự luận
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {questions.map((question, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-card rounded-md border border-card-border"
                  data-testid={`question-${idx}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-medium">
                      {idx + 1}
                    </span>
                    <div className="flex-1 space-y-2">
                      <p className="font-medium">{question.question}</p>

                      {question.type === "multiple_choice" && question.options && (
                        <div className="space-y-1">
                          {question.options.map((option, optIdx) => (
                            <div
                              key={optIdx}
                              className={`p-2 rounded ${
                                option.startsWith(question.correctAnswer as string)
                                  ? "bg-green-100 dark:bg-green-900/20"
                                  : "bg-muted/50"
                              }`}
                            >
                              {option}
                            </div>
                          ))}
                        </div>
                      )}

                      {question.type === "true_false" && question.statements && (
                        <div className="space-y-1">
                          {question.statements.map((stmt, stmtIdx) => (
                            <div
                              key={stmtIdx}
                              className={`p-2 rounded ${
                                stmt.correct
                                  ? "bg-green-100 dark:bg-green-900/20"
                                  : "bg-red-100 dark:bg-red-900/20"
                              }`}
                            >
                              {stmtIdx + 1}. {stmt.text} -{" "}
                              <strong>{stmt.correct ? "Đúng" : "Sai"}</strong>
                            </div>
                          ))}
                        </div>
                      )}

                      {question.type === "essay" && question.suggestedAnswer && (
                        <div className="p-3 bg-muted/50 rounded">
                          <Label className="text-xs text-muted-foreground">
                            Gợi ý trả lời:
                          </Label>
                          <p className="text-sm mt-1">{question.suggestedAnswer}</p>
                        </div>
                      )}

                      {question.explanation && (
                        <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded border-l-2 border-blue-500">
                          <Label className="text-xs text-blue-700 dark:text-blue-300">
                            Giải thích:
                          </Label>
                          <p className="text-sm mt-1 text-blue-900 dark:text-blue-100">
                            {question.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <DialogFooter className="flex flex-row gap-2">
          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            data-testid="button-generate"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Đang sinh...
              </>
            ) : (
              "Sinh câu hỏi"
            )}
          </Button>
          {questions.length > 0 && (
            <Button
              onClick={handleCopyAll}
              variant="outline"
              data-testid="button-copy-all"
            >
              Sao chép tất cả
            </Button>
          )}
          <Button onClick={onClose} variant="ghost" data-testid="button-close">
            Đóng
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
