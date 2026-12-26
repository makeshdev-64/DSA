import { test, expect, type Page } from '@playwright/test';

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().includes('cloudflareinsights')) errors.push(`console: ${message.text()}`);
  });
  return errors;
}

test('dashboard loads with a clean Day 1 state and no console errors', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByText(/Day 1 of 90/i)).toBeVisible();
  await expect(page.getByText(/Lessons completed/i)).toBeVisible();
  await expect(page.getByText(/Due for revision/i)).toBeVisible();
  expect(errors).toEqual([]);
});

test('navigation reaches the problem bank on desktop and mobile', async ({ page }) => {
  await page.goto('/');
  const width = page.viewportSize()?.width ?? 1280;
  if (width < 1024) {
    await page.getByRole('button', { name: 'Open navigation' }).click();
  }
  await page.getByRole('link', { name: 'Problem bank' }).click();
  await expect(page).toHaveURL(/\/problems$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Verified LeetCode problem bank/i);
});

test('a lesson shows every required section and its practice links', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/learn/m1-python-for-dsa');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  const sections: [string, RegExp][] = [
    ['objectives', /Learning objectives/i],
    ['explanation', /Beginner-friendly explanation/i],
    ['patterns', /Patterns for this topic/i],
    ['simulator', /Visualize the method/i],
    ['visual', /Lesson trace/i],
    ['walkthrough', /Step-by-step algorithm walkthrough/i],
    ['code', /Python implementation/i],
    ['complexity', /Time and space complexity/i],
    ['mistakes', /Common mistakes/i],
    ['recognize', /When to recognize and apply this technique/i],
    ['knowledge-check', /Knowledge-check questions/i],
    ['exercises', /Guided coding exercises/i],
    ['practice', /Independent practice problems/i],
    ['final-assessment', /Final assessment/i],
  ];
  for (const [id, text] of sections) {
    await expect(page.locator(`#${id}`)).toContainText(text);
  }
  await expect(page.locator('#exercises')).toBeAttached();
  await expect(page.getByRole('button', { name: /Run visible tests/i }).first()).toBeVisible();
  await expect(page.locator('#practice a').first()).toBeAttached();
  expect(errors).toEqual([]);
});

test('patterns page lists all 16 patterns and the recognition quiz', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/patterns');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/16 patterns/i);
  await expect(page.getByRole('heading', { name: 'Two Pointers', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Topological Sort', exact: true })).toBeVisible();
  await expect(page.getByText(/pattern recognition quiz/i).first()).toBeAttached();
  expect(errors).toEqual([]);
});

test('visualizers load lazily and respond to step, play, and category controls', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/visualizers');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Watch the algorithm think/i);
  const tablist = page.getByRole('tablist', { name: 'Visualizer categories' });
  await expect(tablist).toBeVisible();
  await expect(tablist.getByRole('tab')).toHaveCount(14);

  const forward = page.getByRole('button', { name: 'Step forward' });
  const back = page.getByRole('button', { name: 'Step backward' });
  await expect(forward).toBeEnabled();
  await expect(back).toBeDisabled();
  await forward.click();
  await expect(back).toBeEnabled();
  await back.click();
  await expect(back).toBeDisabled();

  const play = page.getByRole('button', { name: 'Play animation' });
  if (await play.isEnabled()) {
    await play.click();
    await expect(page.getByRole('button', { name: 'Pause animation' })).toBeVisible();
    await page.getByRole('button', { name: 'Pause animation' }).click();
  }

  await tablist.getByRole('tab', { name: /Linked Lists/i }).click();
  await expect(page.locator('#viz-option')).toBeVisible();
  await page.locator('#viz-input').fill('1, 2, 3, 4, 5');
  await page.locator('#viz-option').selectOption('reverse');
  await expect(page.getByRole('button', { name: 'Step forward' })).toBeEnabled();
  expect(errors).toEqual([]);
});

test('problem bank filters and opens a problem with a lab and reference solution', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/problems');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Verified LeetCode problem bank/i);
  await page.locator('#problem-search').fill('Two Sum');
  const link = page.getByRole('link', { name: /Two Sum/i }).first();
  await expect(link).toBeVisible();
  await link.click();
  await expect(page).toHaveURL(/\/problems\/two-sum$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Two Sum');
  await expect(page.getByRole('link', { name: /LeetCode #1/i }).first()).toHaveAttribute('href', /leetcode\.com\/problems\/two-sum/);
  await expect(page.getByRole('button', { name: /Run visible tests/i }).first()).toBeVisible();
  await expect(page.getByText(/Reference Python solution/i).first()).toBeAttached();
  expect(errors).toEqual([]);
});

test('modules, lessons, and tests open without locks', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/modules/linked-lists');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Linked Lists/i);
  await expect(page.getByRole('link', { name: /Linked List Basics/i }).first()).toBeVisible();
  await expect(page.locator('#patterns')).toContainText(/Pseudocode/i);
  await expect(page.locator('#patterns')).toContainText(/Step 1 \/ /i);
  await expect(page.locator('#visualizers')).toContainText(/Interactive simulator/i);
  await expect(page.locator('#problems')).toContainText(/Linked List Cycle/i);
  await page.goto('/assessments/module-2-test');
  await expect(page.getByRole('heading', { level: 1 })).not.toContainText(/is locked/i);
  await page.goto('/learn/m3-linked-list-basics');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Linked List Basics/i);
  expect(errors).toEqual([]);
});

test('daily, revision, and progress pages load and export a JSON backup', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/daily');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Today/i);
  await page.goto('/revision');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Revision dashboard/i);
  await page.goto('/progress');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Your data, your browser/i);
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: /Export progress \(JSON\)/i }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/\.json$/);
  expect(errors).toEqual([]);
});

test('Reset asks for confirmation, clears local progress, and keeps the page stable', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.evaluate(() => {
    window.localStorage.setItem('dsa-mastery-90:progress', '{broken json');
  });
  await page.goto('/progress');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Your data, your browser/i);
  await page.getByRole('button', { name: /Reset progress/i }).first().click();
  await expect(page.getByRole('button', { name: /Yes, reset everything/i })).toBeVisible();
  await page.getByRole('button', { name: /Yes, reset everything/i }).click();
  const stored = await page.evaluate(() => window.localStorage.getItem('dsa-mastery-90:progress'));
  expect(stored).toContain('"version":1');
  expect(stored).toContain('"completedLessons":{}');
});
