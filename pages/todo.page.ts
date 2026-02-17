import { expect, Locator, Page } from "@playwright/test";

export class TodoPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly clearCompletedButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByPlaceholder("What needs to be done?");
    this.todoItems = page.locator(".todo-list li");
    this.clearCompletedButton = page.getByRole("button", { name: "Clear completed" });
  }

  async goto() {
    await this.page.goto("https://demo.playwright.dev/todomvc/");
    await expect(this.newTodoInput).toBeVisible();
  }

  async addTodo(text: string) {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press("Enter");
    await expect(this.todoItems).toHaveCountGreaterThan(0);
  }

  async toggleTodoByIndex(index: number) {
    const item = this.todoItems.nth(index);
    await item.locator("input.toggle").check();
  }

  async deleteTodoByIndex(index: number) {
    const item = this.todoItems.nth(index);
    await item.hover();
    await item.locator("button.destroy").click();
  }

  async getTodoTexts(): Promise<string[]> {
    return await this.todoItems.locator("label").allTextContents();
  }

  async expectTodoCount(count: number) {
    await expect(this.todoItems).toHaveCount(count);
  }

  async expectTodoCompleted(index: number) {
    await expect(this.todoItems.nth(index)).toHaveClass(/completed/);
  }
}

// Helper matcher because Playwright doesn't have toHaveCountGreaterThan built-in
declare module "@playwright/test" {
  interface Matchers<R> {
    toHaveCountGreaterThan(expected: number): Promise<R>;
  }
}

expect.extend({
  async toHaveCountGreaterThan(locator: Locator, expected: number) {
    const count = await locator.count();
    const pass = count > expected;
    return {
      pass,
      message: () => `Expected count > ${expected} but got ${count}`,
    };
  },
});
