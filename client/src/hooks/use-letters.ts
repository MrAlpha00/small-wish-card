import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    throw result.error;
  }
  return result.data;
}

export function useLetters() {
  return useQuery({
    queryKey: [api.letters.list.path],
    queryFn: async () => {
      const res = await fetch(api.letters.list.path, { credentials: "include" });
      if (!res.ok) {
        throw new Error(`Failed to fetch letters: ${res.statusText}`);
      }
      const data = await res.json();
      return parseWithLogging(api.letters.list.responses[200], data, "letters.list");
    },
    // Fallback data
    initialData: [
      {
        id: 1,
        title: "For the days you doubt yourself",
        content: "I want you to know how incredibly proud I am of you. You handle everything with such grace, and even when you feel like you're falling short, I see someone who is trying their absolute best. I love you."
      },
      {
        id: 2,
        title: "A random Tuesday",
        content: "Just sitting here thinking about your smile. It's my favorite thing in the entire world. Can't wait to see you later."
      },
      {
        id: 3,
        title: "To my future",
        content: "Every plan I make, every dream I have, it all includes you. You are my home."
      }
    ]
  });
}
