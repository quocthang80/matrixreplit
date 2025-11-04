import { type Matrix, type InsertMatrix, type CellData, type ScoreSettings } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Matrix operations
  getMatrix(id: string): Promise<Matrix | undefined>;
  listMatrices(): Promise<Matrix[]>;
  createMatrix(matrix: InsertMatrix): Promise<Matrix>;
  updateMatrix(id: string, matrix: Partial<InsertMatrix>): Promise<Matrix>;
  deleteMatrix(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private matrices: Map<string, Matrix>;

  constructor() {
    this.matrices = new Map();
  }

  async getMatrix(id: string): Promise<Matrix | undefined> {
    return this.matrices.get(id);
  }

  async listMatrices(): Promise<Matrix[]> {
    return Array.from(this.matrices.values()).sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }

  async createMatrix(insertMatrix: InsertMatrix): Promise<Matrix> {
    const id = randomUUID();
    const now = new Date();
    const matrix: Matrix = {
      ...insertMatrix,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.matrices.set(id, matrix);
    return matrix;
  }

  async updateMatrix(id: string, updates: Partial<InsertMatrix>): Promise<Matrix> {
    const existing = this.matrices.get(id);
    if (!existing) {
      throw new Error("Matrix not found");
    }
    const updated: Matrix = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.matrices.set(id, updated);
    return updated;
  }

  async deleteMatrix(id: string): Promise<void> {
    this.matrices.delete(id);
  }
}

export const storage = new MemStorage();
