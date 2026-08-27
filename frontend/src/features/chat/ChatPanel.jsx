"use client";

import { useMutation } from "@tanstack/react-query";
import { Lock, Send, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ChatWelcomeArt } from "../../components/illustrations";
import { ScreenHeader } from "../../components/ScreenHeader";
import { useTranslate } from "../../hooks";
import { ApiError, apiRequest } from "../../lib/api";
import { FREE_CHAT_PROMPT_LIMIT, MEDICAL_DISCLAIMER } from "../../lib/shared/index.js";

const SUGGESTIONS = [
  "What does my latest report mean?",
  "Which diet suits my results?",
  "Explain my sugar levels simply",
];

function ChatPanel({ token, reportId, language, quota: initialQuota, onQuotaChange, onUpgrade, onBack }) {
  const t = useTranslate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [quota, setQuota] = useState(initialQuota ?? null);
  const [isBlocked, setIsBlocked] = useState(false);
  const scrollRef = useRef(null);

  function updateQuota(next) {
    if (!next) return;
    setQuota(next);
    onQuotaChange?.(next);
  }

  const mutation = useMutation({
    mutationFn: (history) =>
      apiRequest("/chat", { method: "POST", token, body: { messages: history, reportId, language } }),
    onSuccess: (data) => {
      updateQuota(data.quota);
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    },
    onError: (error) => {
      // A spent allowance is a product state, not an error message: swap the
      // composer for the upgrade card instead of printing a red bubble.
      if (error instanceof ApiError && error.code === "CHAT_QUOTA_EXCEEDED") {
        updateQuota(error.details?.quota);
        setIsBlocked(true);
        return;
      }
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: error instanceof Error ? error.message : "Sorry, I couldn't respond just now.",
          isError: true,
        },
      ]);
    },
  });

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, mutation.isPending, isBlocked]);

  function send(text) {
    const trimmed = text.trim();
    if (!trimmed || mutation.isPending || isBlocked) return;
    const history = [...messages, { role: "user", content: trimmed }];
    setMessages(history);
    setInput("");
    mutation.mutate(history);
  }

  const isEmpty = messages.length === 0;
  const remaining = quota && !quota.unlimited ? quota.remaining : null;
  const outOfPrompts = isBlocked || remaining === 0;

  return (
    <div className="flex h-[calc(100dvh-5.5rem)] flex-col sm:h-[calc(812px-5.5rem)] md:h-full">
      <ScreenHeader
        action={
          quota && !quota.unlimited ? (
            <span className="shrink-0 rounded-full bg-primary-soft px-3 py-1.5 text-[11px] font-extrabold text-primary">
              {remaining}/{quota.limit ?? FREE_CHAT_PROMPT_LIMIT} {t("chat.freeLeft")}
            </span>
          ) : quota?.sponsoredByLab ? (
            <span className="shrink-0 rounded-full bg-success-soft px-3 py-1.5 text-[11px] font-extrabold text-success">
              Lab package
            </span>
          ) : null
        }
        onBack={onBack}
        subtitle={t("chat.subtitle")}
        title={t("chat.title")}
      />

      <div className="flex-1 overflow-y-auto px-5 pb-3 md:px-8 lg:px-10">
        <div className="mx-auto max-w-[860px] space-y-3">
        {isEmpty && !outOfPrompts ? (
          <div className="animate-fade-in flex flex-col items-center pt-2 text-center">
            <ChatWelcomeArt className="h-40 w-full max-w-[240px] md:h-44 md:max-w-[280px]" />
            <h2 className="mt-4 text-[16px] font-extrabold tracking-tight md:text-[19px]">{t("chat.empty")}</h2>
            <p className="mt-1.5 max-w-[17rem] text-[12.5px] leading-relaxed text-muted-foreground md:max-w-[34rem] md:text-[13.5px]">
              I explain your test values in simple words. I never prescribe medicines — always consult a doctor for treatment.
            </p>
            <div className="mt-5 w-full space-y-2 md:grid md:grid-cols-3 md:gap-3 md:space-y-0">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  className="tap surface flex w-full items-center gap-2 rounded-2xl px-4 py-3 text-left text-[13px] font-semibold"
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
        {outOfPrompts && <UpgradePrompt onUpgrade={onUpgrade} used={quota?.used ?? FREE_CHAT_PROMPT_LIMIT} />}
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
            aria-label="Message Swasthya AI"
            className="max-h-28 min-h-[44px] flex-1 resize-none rounded-2xl border border-input bg-background px-4 py-3 text-[14px] outline-none focus:border-ring disabled:opacity-60"
            disabled={outOfPrompts}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                send(input);
              }
            }}
            placeholder={outOfPrompts ? "Subscribe to keep asking" : t("chat.placeholder")}
            rows={1}
            value={input}
          />
          <button
            aria-label="Send message"
            className="tap grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground disabled:opacity-40"
            disabled={!input.trim() || mutation.isPending || outOfPrompts}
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

function UpgradePrompt({ onUpgrade, used }) {
  return (
    <div className="animate-slide-up rounded-3xl border border-primary/25 bg-primary-soft p-5 text-center">
      <span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-primary text-primary-foreground">
        <Lock className="h-5 w-5" />
      </span>
      <h3 className="mt-3 text-[15px] font-extrabold text-primary">That was your {used}th free question</h3>
      <p className="mx-auto mt-1.5 max-w-[26rem] text-[12.5px] leading-relaxed text-primary/80">
        Subscribe to Swasthya AI Plus for unlimited questions about your reports, plus diet and
        lifestyle plans on every upload.
      </p>
      {onUpgrade && (
        <button
          className="tap mt-4 h-11 w-full rounded-2xl bg-primary text-[13.5px] font-bold text-primary-foreground sm:w-auto sm:px-6"
          onClick={onUpgrade}
          type="button"
        >
          See plans
        </button>
      )}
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
