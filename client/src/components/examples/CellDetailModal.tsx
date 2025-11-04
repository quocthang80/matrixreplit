import CellDetailModal from "../CellDetailModal";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function CellDetailModalExample() {
  const [open, setOpen] = useState(false);
  const [cellData, setCellData] = useState({
    multipleChoice: 3,
    trueFalse: 1,
    essay: 0,
    questionPosition: "Câu 1-5" as string | undefined,
    specification: "Học sinh hiểu được khái niệm cơ bản" as string | undefined,
  });

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Cell Detail</Button>
      <CellDetailModal
        open={open}
        onClose={() => setOpen(false)}
        topic="Phương trình bậc nhất"
        level="Nhận biết"
        cellData={cellData}
        onSave={(data) => {
          setCellData(data);
          console.log("Saved cell data:", data);
          setOpen(false);
        }}
      />
    </>
  );
}
