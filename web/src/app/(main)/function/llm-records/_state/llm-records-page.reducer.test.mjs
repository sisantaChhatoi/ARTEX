import { initialLLMRecordsPageState, llmRecordsPageReducer } from "./llm-records-page.reducer.ts";
import assert from "node:assert/strict";
import test from "node:test";

const reduce = (actions, state = initialLLMRecordsPageState) => actions.reduce(llmRecordsPageReducer, state);

test("debounced session trims and resets to the first page", () => {
  const s = reduce([
    { type: "pagination/pageChanged", page: 3 },
    { type: "sessionChanged", session: "  abc " },
    { type: "sessionDebounced" },
  ]);
  assert.equal(s.filters.debouncedSession, "abc");
  assert.equal(s.pagination.page, 0);
});

test("deleting a task's records resets the view", () => {
  const s = reduce([
    { type: "taskFilterChanged", task: "7" },
    { type: "pagination/pageChanged", page: 2 },
    { type: "deleteDialogOpenChanged", open: true },
    { type: "taskRecordsDeleted" },
  ]);
  assert.equal(s.filters.task, "");
  assert.equal(s.pagination.page, 0);
  assert.equal(s.deleteDialogOpen, false);
});

test("changing the model filter goes back to the first page; the same model is a no-op", () => {
  const paged = reduce([{ type: "pagination/pageChanged", page: 2 }]);
  const filtered = reduce([{ type: "modelFilterChanged", model: "gpt" }], paged);
  assert.equal(filtered.filters.model, "gpt");
  assert.equal(filtered.pagination.page, 0);
  assert.equal(reduce([{ type: "modelFilterChanged", model: "gpt" }], filtered), filtered);
});

test("the raw view toggles back and forth", () => {
  const raw = reduce([{ type: "rawViewToggled" }]);
  assert.equal(raw.detail.rawView, !initialLLMRecordsPageState.detail.rawView);
  assert.equal(reduce([{ type: "rawViewToggled" }], raw).detail.rawView, initialLLMRecordsPageState.detail.rawView);
});
