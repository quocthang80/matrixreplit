import Home from "../Home";
import { ThemeProvider } from "@/lib/theme-provider";
import { Toaster } from "@/components/ui/toaster";

export default function HomeExample() {
  return (
    <ThemeProvider>
      <Home />
      <Toaster />
    </ThemeProvider>
  );
}
