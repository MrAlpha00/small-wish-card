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

export function useMemories() {
  return useQuery({
    queryKey: [api.memories.list.path],
    queryFn: async () => {
      const res = await fetch(api.memories.list.path, { credentials: "include" });
      if (!res.ok) {
        throw new Error(`Failed to fetch memories: ${res.statusText}`);
      }
      const data = await res.json();
      return parseWithLogging(api.memories.list.responses[200], data, "memories.list");
    },
    // Provide some romantic fallback data in case the API is missing/empty during initial dev
    initialData: [
      {
        id: 1,
        caption: "That day at the beach when we couldn't stop laughing.",
        date: "Summer 2022",
        imageUrl: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800"
      },
      {
        id: 2,
        caption: "Our first dinner date. You looked stunning.",
        date: "Autumn 2022",
        imageUrl: "https://images.unsplash.com/photo-1555529771-835f59fc5efe?auto=format&fit=crop&q=80&w=800"
      },
      {
        id: 3,
        caption: "Late night drives to nowhere.",
        date: "Winter 2023",
        imageUrl: "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&q=80&w=800"
      }
    ]
  });
}
