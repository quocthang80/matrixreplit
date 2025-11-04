import ControlPanel from "../ControlPanel";

export default function ControlPanelExample() {
  return (
    <ControlPanel
      onAddTopic={() => console.log("Add topic")}
      onScoreSettings={() => console.log("Score settings")}
      onGenerateAI={() => console.log("Generate AI test")}
      onExportMatrix={() => console.log("Export matrix")}
      onExportExcel={() => console.log("Export Excel")}
      onImportMatrix={() => console.log("Import matrix")}
      onSaveCloud={() => console.log("Save to cloud")}
      onLoadCloud={() => console.log("Load from cloud")}
      onClearAll={() => console.log("Clear all")}
    />
  );
}
