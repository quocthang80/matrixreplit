import { apiRequest } from "./queryClient";
import type { CellData, ScoreSettings } from "@shared/schema";

export interface GenerateQuestionsRequest {
  topic: string;
  level: string;
  multipleChoiceCount: number;
  trueFalseCount: number;
  essayCount: number;
  specification?: string;
}

export interface Question {
  type: "multiple_choice" | "true_false" | "essay";
  question: string;
  options?: string[];
  correctAnswer?: string | boolean[];
  explanation?: string;
  statements?: Array<{ text: string; correct: boolean }>;
  suggestedAnswer?: string;
  rubric?: string;
}

export async function generateQuestions(
  request: GenerateQuestionsRequest
): Promise<Question[]> {
  const response = await apiRequest(
    "POST",
    "/api/generate-questions",
    request
  );
  const data = await response.json();
  return data.questions;
}

export async function exportToExcel(matrixData: {
  name: string;
  topics: string[];
  cells: Record<string, any>;
  scoreSettings: ScoreSettings;
}): Promise<Blob> {
  const response = await fetch("/api/export/excel", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(matrixData),
  });

  if (!response.ok) {
    throw new Error("Failed to export to Excel");
  }

  return response.blob();
}

export async function importFromJSON(file: File): Promise<any> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/import/json", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to import JSON file");
  }

  return response.json();
}

export async function saveToFirebase(
  userId: string,
  matrixData: any
): Promise<string> {
  const response = await apiRequest(
    "POST",
    "/api/firebase/save",
    { userId, matrixData }
  );
  const data = await response.json();
  return data.matrixId;
}

export async function loadFromFirebase(userId: string): Promise<any[]> {
  const response = await fetch(`/api/firebase/load/${userId}`, {
    credentials: "include",
  });
  if (!response.ok) throw new Error("Failed to load from Firebase");
  return response.json();
}

export async function getFirebaseMatrix(matrixId: string): Promise<any> {
  const response = await fetch(`/api/firebase/matrix/${matrixId}`, {
    credentials: "include",
  });
  if (!response.ok) throw new Error("Failed to get Firebase matrix");
  return response.json();
}

export async function updateFirebaseMatrix(
  matrixId: string,
  matrixData: any
): Promise<void> {
  await apiRequest("PUT", `/api/firebase/matrix/${matrixId}`, { matrixData });
}

export async function deleteFirebaseMatrix(matrixId: string): Promise<void> {
  await apiRequest("DELETE", `/api/firebase/matrix/${matrixId}`);
}
