export type Character = {
  id: number; name: string; description: string; personality: string;
  system_prompt: string; avatar_url?: string | null;
};
export type Message = { role: "user" | "assistant"; content: string };
