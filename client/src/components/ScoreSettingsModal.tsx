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
import { useToast } from "@/hooks/use-toast";

interface ScoreSettings {
  knowledge: number;
  comprehension: number;
  application: number;
}

interface ScoreSettingsModalProps {
  open: boolean;
  onClose: () => void;
  currentSettings: ScoreSettings;
  onSave: (settings: ScoreSettings) => void;
}

export default function ScoreSettingsModal({
  open,
  onClose,
  currentSettings,
  onSave,
}: ScoreSettingsModalProps) {
  const [settings, setSettings] = useState(currentSettings);
  const { toast } = useToast();

  useEffect(() => {
    setSettings(currentSettings);
  }, [currentSettings, open]);

  const total = settings.knowledge + settings.comprehension + settings.application;

  const handleSave = () => {
    if (total !== 100) {
      toast({
        title: "Lỗi",
        description: "Tổng tỷ lệ điểm phải bằng 100%",
        variant: "destructive",
      });
      return;
    }
    onSave(settings);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Thiết Lập Điểm Số</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="knowledge">
              <i className="fas fa-brain mr-2"></i>
              Nhận biết (%)
            </Label>
            <Input
              id="knowledge"
              type="number"
              min="0"
              max="100"
              value={settings.knowledge}
              onChange={(e) =>
                setSettings({ ...settings, knowledge: Number(e.target.value) })
              }
              data-testid="input-knowledge"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="comprehension">
              <i className="fas fa-lightbulb mr-2"></i>
              Thông hiểu (%)
            </Label>
            <Input
              id="comprehension"
              type="number"
              min="0"
              max="100"
              value={settings.comprehension}
              onChange={(e) =>
                setSettings({ ...settings, comprehension: Number(e.target.value) })
              }
              data-testid="input-comprehension"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="application">
              <i className="fas fa-rocket mr-2"></i>
              Vận dụng (%)
            </Label>
            <Input
              id="application"
              type="number"
              min="0"
              max="100"
              value={settings.application}
              onChange={(e) =>
                setSettings({ ...settings, application: Number(e.target.value) })
              }
              data-testid="input-application"
            />
          </div>
          <div
            className={`p-3 rounded-md ${
              total === 100
                ? "bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-300"
                : "bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-300"
            }`}
          >
            <p className="font-semibold">
              Tổng: {total}%{" "}
              {total === 100 ? (
                <i className="fas fa-check-circle"></i>
              ) : (
                <i className="fas fa-exclamation-triangle"></i>
              )}
            </p>
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            data-testid="button-cancel-score"
            className="hover-elevate active-elevate-2"
          >
            Hủy
          </Button>
          <Button
            onClick={handleSave}
            data-testid="button-save-score"
            className="hover-elevate active-elevate-2"
          >
            Lưu Cài Đặt
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
