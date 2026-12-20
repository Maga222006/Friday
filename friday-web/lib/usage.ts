import type { LangChainMessage } from "@assistant-ui/react-langgraph";
import { client } from "./chatApi";

/** One LLM call: its input (context) and output tokens, how long it took (checkpoint gap),
 *  and, from Ollama only, pure generation time (`genMs`, for `genTokens`) and prompt reading time. */
export type CallStats = { input: number; output: number; ms?: number; genTokens?: number; genMs?: number; promptMs?: number };

type UsageMetadata = { input_tokens?: number; output_tokens?: number };
type OllamaMetadata = { eval_count?: number; eval_duration?: number; prompt_eval_duration?: number };

/**
 * Token usage of every LLM call in a thread, keyed by AI message id.
 * Duration = time between the checkpoint that saved the message and the one
 * before it (includes time to first token; providers like Gemini report none).
 */
export async function fetchCallStats(threadId: string): Promise<Map<string, CallStats>> {
  const history = await client.threads.getHistory<{ messages?: LangChainMessage[] }>(threadId, { limit: 500 });
  const stats = new Map<string, CallStats>();
  let prev: number | undefined;
  for (const s of [...history].reverse()) {
    const t = Date.parse(s.created_at ?? "");
    for (const m of s.values?.messages ?? []) {
      if (m.type !== "ai" || !m.id || stats.has(m.id)) continue;
      const u = (m as { usage_metadata?: UsageMetadata }).usage_metadata;
      if (!u) continue;
      const o = (m as { response_metadata?: OllamaMetadata }).response_metadata ?? {};
      stats.set(m.id, {
        input: u.input_tokens ?? 0,
        output: u.output_tokens ?? 0,
        ms: prev !== undefined && t > prev ? t - prev : undefined,
        ...(o.eval_count && o.eval_duration && { genTokens: o.eval_count, genMs: o.eval_duration / 1e6 }),
        ...(o.prompt_eval_duration && { promptMs: o.prompt_eval_duration / 1e6 }),
      });
    }
    prev = t;
  }
  return stats;
}
