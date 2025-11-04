import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme-provider";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-card border-b border-card-border shadow-sm">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-primary flex items-center gap-2">
              <i className="fas fa-th-large"></i>
              Ứng Dụng Tạo Ma Trận Đề Kiểm Tra
            </h1>
            <p className="text-muted-foreground mt-2">
              Tạo ma trận đề kiểm tra và sinh câu hỏi tự động bằng AI-TG: Tìa Quốc Thắng
            </p>
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
            className="hover-elevate active-elevate-2"
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
