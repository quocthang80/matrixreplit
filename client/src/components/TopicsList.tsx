import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TopicsListProps {
  topics: string[];
  onRemoveTopic: (index: number) => void;
}

export default function TopicsList({ topics, onRemoveTopic }: TopicsListProps) {
  if (topics.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <i className="fas fa-info-circle mr-2"></i>
        Chưa có chủ đề nào. Nhấn "Thêm Chủ đề" để bắt đầu.
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {topics.map((topic, index) => (
        <Badge
          key={index}
          variant="secondary"
          className="text-base px-4 py-2 flex items-center gap-2 hover-elevate"
          data-testid={`topic-${index}`}
        >
          {topic}
          <Button
            size="icon"
            variant="ghost"
            className="h-4 w-4 p-0 hover:bg-transparent"
            onClick={() => onRemoveTopic(index)}
            data-testid={`button-remove-topic-${index}`}
          >
            <X className="h-3 w-3" />
          </Button>
        </Badge>
      ))}
    </div>
  );
}
