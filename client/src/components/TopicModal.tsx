import { useState } from "react";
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

interface TopicModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (topicName: string) => void;
}

export default function TopicModal({ open, onClose, onSave }: TopicModalProps) {
  const [topicName, setTopicName] = useState("");

  const handleSave = () => {
    if (topicName.trim()) {
      onSave(topicName.trim());
      setTopicName("");
      onClose();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Thêm Chủ đề mới</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="topic-name">Tên chủ đề</Label>
            <Input
              id="topic-name"
              placeholder="Nhập tên chủ đề"
              value={topicName}
              onChange={(e) => setTopicName(e.target.value)}
              onKeyPress={handleKeyPress}
              data-testid="input-topic-name"
              autoFocus
            />
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={onClose}
            data-testid="button-cancel-topic"
            className="hover-elevate active-elevate-2"
          >
            Hủy
          </Button>
          <Button
            onClick={handleSave}
            data-testid="button-save-topic"
            disabled={!topicName.trim()}
            className="hover-elevate active-elevate-2"
          >
            Lưu Chủ đề
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
