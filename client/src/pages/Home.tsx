import { useState } from "react";
import Header from "@/components/Header";
import ControlPanel from "@/components/ControlPanel";
import TopicsList from "@/components/TopicsList";
import MatrixGrid from "@/components/MatrixGrid";
import SummaryTable from "@/components/SummaryTable";
import TopicModal from "@/components/TopicModal";
import ScoreSettingsModal from "@/components/ScoreSettingsModal";
import CellDetailModal from "@/components/CellDetailModal";
import { useToast } from "@/hooks/use-toast";
import { exportToExcel, saveToFirebase, loadFromFirebase } from "@/lib/api";

interface CellData {
  multipleChoice: number;
  trueFalse: number;
  essay: number;
  questionPosition?: string;
  specification?: string;
}

interface ScoreSettings {
  knowledge: number;
  comprehension: number;
  application: number;
}

export default function Home() {
  const { toast } = useToast();
  
  // TODO: remove mock functionality - replace with API calls
  const [topics, setTopics] = useState<string[]>([
    "Phương trình bậc nhất",
    "Hàm số bậc hai",
  ]);
  const [cells, setCells] = useState<Record<string, CellData>>({
    "0-0": { multipleChoice: 3, trueFalse: 1, essay: 0 },
    "0-1": { multipleChoice: 2, trueFalse: 0, essay: 1 },
  });
  const [scoreSettings, setScoreSettings] = useState<ScoreSettings>({
    knowledge: 40,
    comprehension: 40,
    application: 20,
  });

  const [topicModalOpen, setTopicModalOpen] = useState(false);
  const [scoreModalOpen, setScoreModalOpen] = useState(false);
  const [cellModalOpen, setCellModalOpen] = useState(false);
  const [selectedCell, setSelectedCell] = useState<{ topic: number; level: number } | null>(null);

  const LEVELS = ["Nhận biết", "Thông hiểu", "Vận dụng"];

  const handleAddTopic = (topicName: string) => {
    setTopics([...topics, topicName]);
    toast({
      title: "Thành công",
      description: `Đã thêm chủ đề: ${topicName}`,
    });
  };

  const handleRemoveTopic = (index: number) => {
    const newTopics = topics.filter((_, i) => i !== index);
    setTopics(newTopics);
    
    // Remove cells for this topic
    const newCells = { ...cells };
    Object.keys(newCells).forEach(key => {
      const [topicIdx] = key.split('-').map(Number);
      if (topicIdx === index) {
        delete newCells[key];
      } else if (topicIdx > index) {
        // Shift down topic indices
        const [, levelIdx] = key.split('-');
        const newKey = `${topicIdx - 1}-${levelIdx}`;
        newCells[newKey] = newCells[key];
        delete newCells[key];
      }
    });
    setCells(newCells);
    
    toast({
      title: "Đã xóa",
      description: "Chủ đề đã được xóa",
    });
  };

  const handleCellClick = (topicIdx: number, levelIdx: number) => {
    setSelectedCell({ topic: topicIdx, level: levelIdx });
    setCellModalOpen(true);
  };

  const handleSaveCell = (data: CellData) => {
    if (selectedCell) {
      const key = `${selectedCell.topic}-${selectedCell.level}`;
      setCells({ ...cells, [key]: data });
      toast({
        title: "Đã lưu",
        description: "Thông tin ô ma trận đã được cập nhật",
      });
    }
  };

  const handleGenerateAI = () => {
    toast({
      title: "Đang xử lý",
      description: "Đang tạo đề thi bằng AI...",
    });
    // TODO: Integrate Gemini AI
  };

  const handleExportMatrix = () => {
    const data = { topics, cells, scoreSettings };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'matrix.json';
    a.click();
    toast({
      title: "Thành công",
      description: "Đã xuất ma trận ra file JSON",
    });
  };

  const handleExportExcel = async () => {
    try {
      const matrixData = {
        name: "Ma trận đề kiểm tra",
        topics,
        cells,
        scoreSettings,
      };
      const blob = await exportToExcel(matrixData);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `matrix-${new Date().toISOString().split('T')[0]}.xlsx`;
      a.click();
      URL.revokeObjectURL(url);
      toast({
        title: "Thành công",
        description: "Đã xuất ma trận ra file Excel",
      });
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể xuất file Excel",
        variant: "destructive",
      });
    }
  };

  const handleImportMatrix = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const data = JSON.parse(event.target?.result as string);
            setTopics(data.topics || []);
            setCells(data.cells || {});
            setScoreSettings(data.scoreSettings || { knowledge: 40, comprehension: 40, application: 20 });
            toast({
              title: "Thành công",
              description: "Đã nhập ma trận từ file",
            });
          } catch (error) {
            toast({
              title: "Lỗi",
              description: "File không đúng định dạng",
              variant: "destructive",
            });
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleSaveCloud = async () => {
    try {
      const userId = "user_demo";
      const matrixData = {
        name: "Ma trận đề kiểm tra",
        topics,
        cells,
        scoreSettings,
        timestamp: new Date().toISOString(),
      };
      const matrixId = await saveToFirebase(userId, matrixData);
      toast({
        title: "Thành công",
        description: `Đã lưu ma trận lên Cloud (ID: ${matrixId.substring(0, 8)}...)`,
      });
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể lưu lên Cloud. Vui lòng kiểm tra cấu hình Firebase.",
        variant: "destructive",
      });
    }
  };

  const handleLoadCloud = async () => {
    try {
      const userId = "user_demo";
      const matrices = await loadFromFirebase(userId);
      
      if (matrices.length === 0) {
        toast({
          title: "Thông báo",
          description: "Không tìm thấy ma trận nào trên Cloud",
        });
        return;
      }

      const latestMatrix = matrices[0];
      setTopics(latestMatrix.topics || []);
      setCells(latestMatrix.cells || {});
      setScoreSettings(latestMatrix.scoreSettings || { knowledge: 40, comprehension: 40, application: 20 });
      
      toast({
        title: "Thành công",
        description: "Đã tải ma trận từ Cloud",
      });
    } catch (error: any) {
      toast({
        title: "Lỗi",
        description: error.message || "Không thể tải từ Cloud. Vui lòng kiểm tra cấu hình Firebase.",
        variant: "destructive",
      });
    }
  };

  const handleClearAll = () => {
    if (confirm("Bạn có chắc chắn muốn xóa tất cả dữ liệu?")) {
      setTopics([]);
      setCells({});
      toast({
        title: "Đã xóa",
        description: "Tất cả dữ liệu đã được xóa",
      });
    }
  };

  const getCurrentCellData = (): CellData => {
    if (selectedCell) {
      const key = `${selectedCell.topic}-${selectedCell.level}`;
      return cells[key] || { multipleChoice: 0, trueFalse: 0, essay: 0 };
    }
    return { multipleChoice: 0, trueFalse: 0, essay: 0 };
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl space-y-8">
        <ControlPanel
          onAddTopic={() => setTopicModalOpen(true)}
          onScoreSettings={() => setScoreModalOpen(true)}
          onGenerateAI={handleGenerateAI}
          onExportMatrix={handleExportMatrix}
          onExportExcel={handleExportExcel}
          onImportMatrix={handleImportMatrix}
          onSaveCloud={handleSaveCloud}
          onLoadCloud={handleLoadCloud}
          onClearAll={handleClearAll}
        />

        <div className="bg-card rounded-md shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <i className="fas fa-list"></i>
            Quản lý Chủ đề
          </h2>
          <TopicsList topics={topics} onRemoveTopic={handleRemoveTopic} />
        </div>

        <div className="bg-card rounded-md shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <i className="fas fa-table"></i>
            Ma Trận Đề
          </h2>
          <p className="text-muted-foreground mb-4">
            Nhấp vào ô trong ma trận để xem chi tiết yêu cầu cần đạt.
          </p>
          <MatrixGrid
            topics={topics}
            cells={cells}
            onCellClick={handleCellClick}
          />
        </div>

        <div className="bg-card rounded-md shadow-lg p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <i className="fas fa-chart-bar"></i>
            Bảng Tổng Kết
          </h2>
          <SummaryTable
            topics={topics}
            cells={cells}
            scoreSettings={scoreSettings}
          />
        </div>
      </main>

      <TopicModal
        open={topicModalOpen}
        onClose={() => setTopicModalOpen(false)}
        onSave={handleAddTopic}
      />

      <ScoreSettingsModal
        open={scoreModalOpen}
        onClose={() => setScoreModalOpen(false)}
        currentSettings={scoreSettings}
        onSave={setScoreSettings}
      />

      {selectedCell && (
        <CellDetailModal
          open={cellModalOpen}
          onClose={() => setCellModalOpen(false)}
          topic={topics[selectedCell.topic]}
          level={LEVELS[selectedCell.level]}
          cellData={getCurrentCellData()}
          onSave={handleSaveCell}
        />
      )}
    </div>
  );
}
