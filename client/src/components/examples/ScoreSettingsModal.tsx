import ScoreSettingsModal from "../ScoreSettingsModal";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toaster";

export default function ScoreSettingsModalExample() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState({
    knowledge: 40,
    comprehension: 40,
    application: 20,
  });

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Score Settings</Button>
      <ScoreSettingsModal
        open={open}
        onClose={() => setOpen(false)}
        currentSettings={settings}
        onSave={(newSettings) => {
          setSettings(newSettings);
          console.log("Saved settings:", newSettings);
          setOpen(false);
        }}
      />
      <Toaster />
    </>
  );
}
