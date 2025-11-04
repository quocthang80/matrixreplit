import { Button } from "@/components/ui/button";
import {
  Plus,
  Settings,
  Sparkles,
  Download,
  FileSpreadsheet,
  Upload,
  Cloud,
  CloudDownload,
  Trash2,
} from "lucide-react";

interface ControlPanelProps {
  onAddTopic: () => void;
  onScoreSettings: () => void;
  onGenerateAI: () => void;
  onExportMatrix: () => void;
  onExportExcel: () => void;
  onImportMatrix: () => void;
  onSaveCloud: () => void;
  onLoadCloud: () => void;
  onClearAll: () => void;
}

export default function ControlPanel({
  onAddTopic,
  onScoreSettings,
  onGenerateAI,
  onExportMatrix,
  onExportExcel,
  onImportMatrix,
  onSaveCloud,
  onLoadCloud,
  onClearAll,
}: ControlPanelProps) {
  return (
    <div className="bg-card rounded-md shadow-lg p-6">
      <div className="flex flex-wrap gap-4 justify-center">
        <Button
          onClick={onAddTopic}
          data-testid="button-add-topic"
          className="hover-elevate active-elevate-2"
        >
          <Plus className="mr-2 h-4 w-4" />
          Thêm Chủ đề
        </Button>
        <Button
          variant="outline"
          onClick={onScoreSettings}
          data-testid="button-score-settings"
          className="hover-elevate active-elevate-2"
        >
          <Settings className="mr-2 h-4 w-4" />
          Thiết Lập Điểm Số
        </Button>
        <Button
          variant="secondary"
          onClick={onGenerateAI}
          data-testid="button-generate-ai"
          className="bg-[hsl(142_76%_36%)] text-white hover-elevate active-elevate-2"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          Tạo Đề Thi Bằng AI
        </Button>
        <Button
          variant="outline"
          onClick={onExportMatrix}
          data-testid="button-export-matrix"
          className="hover-elevate active-elevate-2"
        >
          <Download className="mr-2 h-4 w-4" />
          Xuất Ma Trận
        </Button>
        <Button
          variant="outline"
          onClick={onExportExcel}
          data-testid="button-export-excel"
          className="hover-elevate active-elevate-2"
        >
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          Xuất Excel
        </Button>
        <Button
          variant="outline"
          onClick={onImportMatrix}
          data-testid="button-import-matrix"
          className="hover-elevate active-elevate-2"
        >
          <Upload className="mr-2 h-4 w-4" />
          Nhập Ma Trận
        </Button>
        <Button
          variant="outline"
          onClick={onSaveCloud}
          data-testid="button-save-cloud"
          className="hover-elevate active-elevate-2"
        >
          <Cloud className="mr-2 h-4 w-4" />
          Lưu lên Cloud
        </Button>
        <Button
          variant="outline"
          onClick={onLoadCloud}
          data-testid="button-load-cloud"
          className="hover-elevate active-elevate-2"
        >
          <CloudDownload className="mr-2 h-4 w-4" />
          Mở từ Cloud
        </Button>
        <Button
          variant="destructive"
          onClick={onClearAll}
          data-testid="button-clear-all"
          className="hover-elevate active-elevate-2"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Xóa Tất Cả
        </Button>
      </div>
    </div>
  );
}
