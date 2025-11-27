import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertSignalSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Get all signals
  app.get("/api/signals", async (req, res) => {
    try {
      const signals = await storage.getAllSignals();
      res.json(signals);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch signals" });
    }
  });

  // Get single signal
  app.get("/api/signals/:id", async (req, res) => {
    try {
      const signal = await storage.getSignal(req.params.id);
      if (!signal) {
        return res.status(404).json({ error: "Signal not found" });
      }
      res.json(signal);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch signal" });
    }
  });

  // Create new signal
  app.post("/api/signals", async (req, res) => {
    try {
      const validatedData = insertSignalSchema.parse(req.body);
      const signal = await storage.createSignal(validatedData);
      res.status(201).json(signal);
    } catch (error) {
      res.status(400).json({ error: "Invalid signal data" });
    }
  });

  // Update signal
  app.patch("/api/signals/:id", async (req, res) => {
    try {
      const signal = await storage.updateSignal(req.params.id, req.body);
      if (!signal) {
        return res.status(404).json({ error: "Signal not found" });
      }
      res.json(signal);
    } catch (error) {
      res.status(500).json({ error: "Failed to update signal" });
    }
  });

  // Delete signal
  app.delete("/api/signals/:id", async (req, res) => {
    try {
      await storage.deleteSignal(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete signal" });
    }
  });

  return httpServer;
}
