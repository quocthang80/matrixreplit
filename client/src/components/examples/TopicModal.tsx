import TopicModal from "../TopicModal";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function TopicModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Topic Modal</Button>
      <TopicModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={(name) => {
          console.log("Saved topic:", name);
          setOpen(false);
        }}
      />
    </>
  );
}
