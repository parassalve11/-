import { useMutation } from "@tanstack/react-query";
import { Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ChatWelcomeArt } from "../../components/illustrations";
import { ScreenHeader } from "../../components/ScreenHeader";
import { apiRequest } from "../../lib/api";
import { MEDICAL_DISCLAIMER } from "../../lib/shared/index.js";

const SUGGESTIONS = [
  "What does my latest report mean?",
  "Which diet suits my results?",
  "Explain my sugar levels simply",
];

function ChatPanel({ token, reportId, onBack }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  const mutation = useMutation({
    mutationFn: (history) =>
      apiRequest("/chat", { method: "POST", token, body: { messages: history, reportId } }),
    onSuccess: (data) => setMessages((current) => [...current, { role: "assistant", content: data.reply }]),
    onError: (error) =>
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: error instanceof Error ? error.message : "Sorry, I couldn't respond just now.",
          isError: true,
        },
      ]),
  });

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, mutation.isPending]);

  function send(text) {
    const trimmed = text.trim();
    if (!trimmed || mutation.isPending) return;
    const history = [...messages, { role: "user", content: trimmed }];
    setMessages(history);
    setInput("");
    mutation.mutate(history);
  }

  const isEmpty = messages.length === 0;

  return (
    <div className="flex h-[calc(100dvh-5.5rem)] flex-col sm:h-[calc(812px-5.5rem)] md:h-full">
      <ScreenHeader
        onBack={onBack}
        subtitle="Plain-language answers about your reports & wellbeing"
        title="Ask Swasthya"
      />

      <div className="flex-1 overflow-y-auto px-5 pb-3 md:px-8 lg:px-10">
        <div className="mx-auto max-w-[860px] space-y-3">
        {isEmpty ? (
          <div className="animate-fade-in flex flex-col items-center pt-2 text-center">
            <ChatWelcomeArt className="h-40 w-full max-w-[240px] md:h-44 md:max-w-[280px]" />
            <h2 className="mt-4 text-[16px] font-extrabold tracking-tight md:text-[19px]">How can I help today?</h2>
            <p className="mt-1.5 max-w-[17rem] text-[12.5px] leading-relaxed text-muted-foreground md:max-w-[34rem] md:text-[13.5px]">
              I explain your test values in simple words. I never prescribe medicines — always consult a doctor for treatment.
            </p>
            <div className="mt-5 w-full space-y-2 md:grid md:grid-cols-3 md:gap-3 md:space-y-0">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  className="tap flex w-full items-center gap-2 rounded-2xl border border-border bg-card px-4 py-3 text-left text-[13px] font-semibold shadow-card"
                  key={suggestion}
                  onClick={() => send(suggestion)}
                  type="button"
                >
                  <Sparkles className="h-4 w-4 shrink-0 text-accent" />
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <ul className="space-y-3">
            {messages.map((message, index) => (
              <li className="animate-slide-up" key={index}>
                <MessageBubble message={message} />
              </li>
            ))}
            {mutation.isPending && (
              <li>
                <TypingBubble />
              </li>
            )}
          </ul>
        )}
        <div ref={scrollRef} />
        </div>
      </div>

      <div className="border-t border-border bg-card/95 px-4 pb-3 pt-3 backdrop-blur md:px-8 lg:px-10">
        <form
          className="mx-auto flex max-w-[860px] items-end gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
        >
          <textarea
            aria-label="Message Swasthya"
            className="max-h-28 min-h-[44px] flex-1 resize-none rounded-2xl border border-input bg-background px-4 py-3 text-[14px] outline-none focus:border-ring"
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                send(input);
              }
            }}
            placeholder="Ask about a value, diet, symptom…"
            rows={1}
            value={input}
          />
          <button
            aria-label="Send message"
            className="tap grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground disabled:opacity-40"
            disabled={!input.trim() || mutation.isPending}
            type="submit"
          >
            <Send className="h-[18px] w-[18px]" />
          </button>
        </form>
        <p className="mx-auto mt-2 max-w-[860px] px-1 text-center text-[10.5px] leading-snug text-muted-foreground">{MEDICAL_DISCLAIMER}</p>
      </div>
    </div>
  );
}

function MessageBubble({ message }) {
  const isUser = message.role === "user";
  if (isUser) {
    return (
      <div className="flex justify-end">
        <p className="max-w-[80%] whitespace-pre-wrap rounded-3xl rounded-br-lg bg-primary px-4 py-2.5 text-[13.5px] leading-relaxed text-primary-foreground">
          {message.content}
        </p>
      </div>
    );
  }
  return (
    <div className="flex justify-start">
      <p
        className={`max-w-[85%] whitespace-pre-wrap rounded-3xl rounded-bl-lg border px-4 py-2.5 text-[13.5px] leading-relaxed ${
          message.isError
            ? "border-destructive/25 bg-destructive-soft text-destructive"
            : "border-border bg-card text-foreground shadow-card"
        }`}
      >
        {message.content}
      </p>
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="flex justify-start">
      <span className="inline-flex items-center gap-1 rounded-3xl rounded-bl-lg border border-border bg-card px-4 py-3 shadow-card">
        {[0, 1, 2].map((dot) => (
          <span
            className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground/60"
            key={dot}
            style={{ animationDelay: `${dot * 140}ms` }}
          />
        ))}
      </span>
    </div>
  );
}

export { ChatPanel };
