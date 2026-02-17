import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.chapters.list.path, async (_req, res) => {
    const chapters = await storage.getChapters();
    res.json(chapters);
  });

  // Seed data if empty
  const existingChapters = await storage.getChapters();
  if (existingChapters.length === 0) {
    await storage.createChapter({
      title: "Poppy Playtime Chapter 1",
      subtitle: "A Tight Squeeze",
      imageUrl: "@assets/IMG_7520_1771369717942.png",
      price: "Free",
      isReleased: true,
    });
    await storage.createChapter({
      title: "Poppy Playtime Chapter 2",
      subtitle: "Fly in a Web",
      imageUrl: "@assets/IMG_7519_1771369717942.png",
      price: "9,75",
      isReleased: true,
    });
    await storage.createChapter({
      title: "Poppy Playtime Chapter 3",
      subtitle: "Deep Sleep",
      imageUrl: "@assets/IMG_7518_1771369717942.png",
      price: "13,75",
      isReleased: true,
    });
    await storage.createChapter({
      title: "Poppy Playtime Chapter 4",
      subtitle: "", // No subtitle in request, maybe just Chapter 4
      imageUrl: "@assets/IMG_7517_1771369717942.png",
      price: "19,75",
      isReleased: true,
    });
    await storage.createChapter({
      title: "Poppy Playtime Chapter 5",
      subtitle: "",
      imageUrl: "@assets/AD62BDCF-6B6E-4C24-A1BC-292326ADE250_1771369717942.png",
      price: "", // No price yet
      isReleased: false,
      releaseDate: "2027-01-01T00:00:00.000Z", // Early 2027 placeholder
    });
  }

  return httpServer;
}
