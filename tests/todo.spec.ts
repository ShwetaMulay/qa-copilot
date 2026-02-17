import { test, expect } from "@playwright/test";
import { TodoPage } from "../pages/todo.page";

test.describe("TodoMVC - Day 3 Core Tests", () => {
  test("Add a todo item", async ({ page }) => {
    const todo = new TodoPage(page);

    await todo.goto();
    await todo.addTodo("Buy milk");

    const texts = await todo.getTodoTexts();
    expect(texts).toContain("Buy milk");
    await todo.expectTodoCount(1);
  });

  test("Mark a todo as completed", async ({ page }) => {
    const todo = new TodoPage(page);

    await todo.goto();
    await todo.addTodo("Complete assignment");
    await todo.toggleTodoByIndex(0);

    await todo.expectTodoCompleted(0);
  });

  test("Delete a todo item", async ({ page }) => {
    const todo = new TodoPage(page);

    await todo.goto();
    await todo.addTodo("Temp task");
    await todo.expectTodoCount(1);

    await todo.deleteTodoByIndex(0);
    await todo.expectTodoCount(0);
  });
});
