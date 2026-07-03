"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type Comment = {
  id: string;
  body: string;
  author: string;
  createdAt: string;
};

const mentionCandidates = [
  "Sarah Kim",
  "Priya Sharma",
  "Alex Chen",
  "Mike Johnson",
];

export function CommentsPanel() {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState("");
  const commentsQuery = useQuery({
    queryKey: ["comments-feed"],
    queryFn: async () => {
      const response = await fetch("/api/comments");

      if (!response.ok) {
        throw new Error("Unable to load comments");
      }

      return (await response.json()) as { comments: Comment[] };
    },
  });

  const mentionResults = useMemo(() => {
    const match = draft.match(/@([\w\s]*)$/);

    if (!match?.[1]) {
      return [];
    }

    const query = match[1].toLowerCase();

    return mentionCandidates.filter((candidate) =>
      candidate.toLowerCase().includes(query),
    );
  }, [draft]);

  const createCommentMutation = useMutation({
    mutationFn: async (body: string) => {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ body }),
      });

      if (!response.ok) {
        throw new Error("Unable to save comment");
      }

      return (await response.json()) as { comment: Comment };
    },
    onMutate: async (body) => {
      await queryClient.cancelQueries({ queryKey: ["comments-feed"] });
      const previousComments = queryClient.getQueryData<{ comments: Comment[] }>([
        "comments-feed",
      ]);

      queryClient.setQueryData<{ comments: Comment[] }>(["comments-feed"], {
        comments: [
          {
            id: `comment-temp-${Date.now()}`,
            body,
            author: "Sarah Kim",
            createdAt: "Sending...",
          },
          ...(previousComments?.comments ?? []),
        ],
      });

      setDraft("");

      return { previousComments };
    },
    onError: (_error, _body, context) => {
      queryClient.setQueryData(["comments-feed"], context?.previousComments);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["comments-feed"] });
    },
  });

  const handleSubmit = () => {
    if (!draft.trim()) {
      return;
    }

    createCommentMutation.mutate(draft);
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-sky-700">
              Comments
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-950">
              Collaborate on rollout notes
            </h1>
          </div>
          <p className="text-sm text-slate-500">Press Cmd/Ctrl + Enter to send</p>
        </div>

        <div className="mt-6">
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
                handleSubmit();
              }
            }}
            placeholder="Share an update and mention teammates with @..."
            className="min-h-32 w-full rounded-3xl border border-slate-300 px-4 py-4 text-sm text-slate-950 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
          />

          {mentionResults.length ? (
            <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-2">
              {mentionResults.map((person) => (
                <button
                  key={person}
                  type="button"
                  onClick={() => setDraft(draft.replace(/@([\w\s]*)$/, `@${person} `))}
                  className="flex w-full rounded-xl px-3 py-2 text-left text-sm text-slate-700 transition hover:bg-white"
                >
                  {person}
                </button>
              ))}
            </div>
          ) : null}

          <div className="mt-4 flex justify-end">
            <Button
              type="button"
              disabled={createCommentMutation.isPending}
              onClick={handleSubmit}
            >
              {createCommentMutation.isPending ? "Sending..." : "Post comment"}
            </Button>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-slate-950">Recent activity</h2>
        <div className="mt-6 space-y-4">
          {commentsQuery.data?.comments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-medium text-slate-950">{comment.author}</p>
                <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                  {comment.createdAt}
                </span>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                {comment.body}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
