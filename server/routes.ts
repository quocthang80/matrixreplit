import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import { insertMatrixSchema, cellDataSchema, scoreSettingsSchema } from "@shared/schema";
import { z } from "zod";
import { generateQuestions, type GenerateQuestionsRequest } from "./lib/gemini";
import { exportMatrixToExcel } from "./lib/excel";
import {
  initializeFirebase,
  saveMatrixToFirebase,
  loadMatricesFromFirebase,
  getMatrixFromFirebase,
  updateMatrixInFirebase,
  deleteMatrixFromFirebase,
} from "./lib/firebase";

// Initialize Firebase
initializeFirebase();

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  // Matrix CRUD operations
  app.get("/api/matrices", async (req, res) => {
    try {
      const matrices = await storage.listMatrices();
      res.json(matrices);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/matrices/:id", async (req, res) => {
    try {
      const matrix = await storage.getMatrix(req.params.id);
      if (!matrix) {
        return res.status(404).json({ error: "Matrix not found" });
      }
      res.json(matrix);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/matrices", async (req, res) => {
    try {
      const data = insertMatrixSchema.parse(req.body);
      const matrix = await storage.createMatrix(data);
      res.status(201).json(matrix);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: error.message });
    }
  });

  app.put("/api/matrices/:id", async (req, res) => {
    try {
      const data = insertMatrixSchema.partial().parse(req.body);
      const matrix = await storage.updateMatrix(req.params.id, data);
      res.json(matrix);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/matrices/:id", async (req, res) => {
    try {
      await storage.deleteMatrix(req.params.id);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // AI Question Generation
  app.post("/api/generate-questions", async (req, res) => {
    try {
      const requestSchema = z.object({
        topic: z.string(),
        level: z.string(),
        multipleChoiceCount: z.number(),
        trueFalseCount: z.number(),
        essayCount: z.number(),
        specification: z.string().optional(),
      });

      const data = requestSchema.parse(req.body);
      const questions = await generateQuestions(data as GenerateQuestionsRequest);
      res.json({ questions });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: error.message });
    }
  });

  // Export to Excel
  app.post("/api/export/excel", async (req, res) => {
    try {
      const data = req.body;
      const buffer = await exportMatrixToExcel(data);
      
      res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="matrix-${Date.now()}.xlsx"`
      );
      res.send(buffer);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Firebase Cloud Operations
  app.post("/api/firebase/save", async (req, res) => {
    try {
      const { userId, matrixData } = req.body;
      if (!userId || !matrixData) {
        return res.status(400).json({ error: "Missing userId or matrixData" });
      }
      
      const matrixId = await saveMatrixToFirebase(userId, matrixData);
      res.json({ matrixId, message: "Matrix saved to Firebase successfully" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/firebase/load/:userId", async (req, res) => {
    try {
      const matrices = await loadMatricesFromFirebase(req.params.userId);
      res.json(matrices);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.get("/api/firebase/matrix/:matrixId", async (req, res) => {
    try {
      const matrix = await getMatrixFromFirebase(req.params.matrixId);
      if (!matrix) {
        return res.status(404).json({ error: "Matrix not found in Firebase" });
      }
      res.json(matrix);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.put("/api/firebase/matrix/:matrixId", async (req, res) => {
    try {
      const { matrixData } = req.body;
      await updateMatrixInFirebase(req.params.matrixId, matrixData);
      res.json({ message: "Matrix updated in Firebase successfully" });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/firebase/matrix/:matrixId", async (req, res) => {
    try {
      await deleteMatrixFromFirebase(req.params.matrixId);
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Import from JSON file
  app.post("/api/import/json", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const data = JSON.parse(req.file.buffer.toString("utf-8"));
      res.json(data);
    } catch (error: any) {
      res.status(500).json({ error: "Invalid JSON file" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
