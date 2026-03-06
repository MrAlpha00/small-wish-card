import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Seed the database
  const existingMemories = await storage.getMemories();
  if (existingMemories.length === 0) {
    await storage.createMemory({
      imageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7",
      caption: "The day we first met ❤️",
      date: "August 12, 2022"
    });
    await storage.createMemory({
      imageUrl: "https://images.unsplash.com/photo-1511895426328-dc8714191300",
      caption: "Our first trip together",
      date: "December 5, 2022"
    });
    await storage.createMemory({
      imageUrl: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70",
      caption: "The moment I realized I love you",
      date: "February 14, 2023"
    });
  }

  const existingLetters = await storage.getLetters();
  if (existingLetters.length === 0) {
    await storage.createLetter({
      title: "Why I Love You",
      content: "I love you because you always know how to make me smile. You are my sunshine on a cloudy day."
    });
    await storage.createLetter({
      title: "Things I Admire About You",
      content: "Your kindness, your passion, and the way your eyes light up when you talk about things you love."
    });
    await storage.createLetter({
      title: "My Favorite Memories With You",
      content: "Every single moment spent by your side is my favorite memory. I cherish all our late-night talks and silly adventures."
    });
    await storage.createLetter({
      title: "What You Mean To Me",
      content: "You mean the absolute world to me. You are my home, my safe place, and my greatest adventure."
    });
  }

  app.get(api.memories.list.path, async (req, res) => {
    const mems = await storage.getMemories();
    res.json(mems);
  });

  app.get(api.letters.list.path, async (req, res) => {
    const lets = await storage.getLetters();
    res.json(lets);
  });

  return httpServer;
}
