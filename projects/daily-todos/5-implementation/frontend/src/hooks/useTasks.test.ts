/**
 * Unit tests for useTasks — covers all 6 MVP features.
 * Uses a localStorage mock so tests are isolated.
 */

import { renderHook, act } from "@testing-library/react";
import { useTasks } from "./useTasks";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (k: string) => store[k] ?? null,
    setItem: (k: string, v: string) => { store[k] = v; },
    removeItem: (k: string) => { delete store[k]; },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(window, "localStorage", { value: localStorageMock });

beforeEach(() => localStorageMock.clear());

describe("useTasks", () => {
  // Scene 2+3: Add New Task
  it("adds a task", () => {
    const { result } = renderHook(() => useTasks());
    act(() => result.current.addTask("Buy milk"));
    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0].text).toBe("Buy milk");
    expect(result.current.tasks[0].completed).toBe(false);
  });

  it("ignores whitespace-only task text", () => {
    const { result } = renderHook(() => useTasks());
    act(() => result.current.addTask("   "));
    expect(result.current.tasks).toHaveLength(0);
  });

  // Scene 4: Mark Complete
  it("toggles task completion", () => {
    const { result } = renderHook(() => useTasks());
    act(() => result.current.addTask("Buy milk"));
    const id = result.current.tasks[0].id;
    act(() => result.current.toggleTask(id));
    expect(result.current.tasks[0].completed).toBe(true);
    act(() => result.current.toggleTask(id));
    expect(result.current.tasks[0].completed).toBe(false);
  });

  // Scene 5: Delete Task
  it("deletes a task", () => {
    const { result } = renderHook(() => useTasks());
    act(() => result.current.addTask("Buy milk"));
    act(() => result.current.addTask("Call mom"));
    const id = result.current.tasks[0].id;
    act(() => result.current.deleteTask(id));
    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0].text).toBe("Call mom");
  });

  // Scene 7: Edit Task
  it("edits task text", () => {
    const { result } = renderHook(() => useTasks());
    act(() => result.current.addTask("Buy milk"));
    const id = result.current.tasks[0].id;
    act(() => result.current.editTask(id, "Buy oat milk"));
    expect(result.current.tasks[0].text).toBe("Buy oat milk");
  });

  it("does not save empty edit", () => {
    const { result } = renderHook(() => useTasks());
    act(() => result.current.addTask("Buy milk"));
    const id = result.current.tasks[0].id;
    act(() => result.current.editTask(id, "   "));
    expect(result.current.tasks[0].text).toBe("Buy milk");
  });

  // Scene 8: Persistence — localStorage written on every change
  it("persists tasks to localStorage", () => {
    const { result } = renderHook(() => useTasks());
    act(() => result.current.addTask("Persist me"));
    const stored = JSON.parse(localStorageMock.getItem("daily-todos-tasks") ?? "[]");
    expect(stored).toHaveLength(1);
    expect(stored[0].text).toBe("Persist me");
  });
});
