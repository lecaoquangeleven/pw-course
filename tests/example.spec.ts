import { test, expect } from '@playwright/test';

// Test 1: Kiểm tra tiêu đề trang
test('has title', async ({ page }) => {
  // Bước 1: Truy cập website
  await page.goto('https://material.playwrightvn.com/');
  
  // Bước 2: Kiểm tra tiêu đề có chứa text này không
  await expect(page).toHaveTitle(/Tài liệu học automation test/);
});

// Test 2: Click link và kiểm tra trang mới
test('get started link', async ({ page }) => {
  // Bước 1: Truy cập website
  await page.goto('https://material.playwrightvn.com/');
  
  // Bước 2: Click vào link "Bài học 1: Register Page"
  await page.click('text=Bài học 1: Register Page');
  
  // Bước 3: Kiểm tra trang mới có heading "User Registration"
  await expect(page.locator('h1, h2, h3')).toContainText('User Registration');
});
