const { runPlaywrightFromString } = require('./dynamic-test-runner');

/**
 * 문자열로 받은 Playwright 테스트 코드를 실행하는 데모
 */

// 예제 테스트 코드 문자열
const sampleTestCode = `
import { test, expect } from '@playwright/test';

test('네이버 메일 발송 테스트', async ({ page }) => {
  // 네이버 메인 페이지 접속
  await page.goto('https://www.naver.com/');
  
  // NAVER 로그인 클릭
  await page.getByRole('link', { name: 'NAVER 로그인' }).click();
  
  // 아이디 입력
  await page.getByRole('textbox', { name: 'ID or Phone number' }).click();
  await page.getByRole('textbox', { name: 'ID or Phone number' }).fill('peppertest1014');
  
  // 비밀번호 입력
  await page.getByRole('textbox', { name: '>Password' }).click();
  await page.getByRole('textbox', { name: '>Password' }).fill('H!gher2025');
  
  // 로그인 버튼 클릭
  await page.getByRole('button', { name: 'Sign in' }).click();
  
  // 메일 링크 클릭 (새 탭에서 열림)
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: '메일' }).click();
  const page1 = await page1Promise;
  
  // 메일 쓰기 클릭
  await page1.getByRole('link', { name: '메일 쓰기' }).click();
  
  // 받는사람 입력
  await page1.getByRole('combobox', { name: '받는사람' }).click();
  await page1.getByRole('combobox', { name: '받는사람' }).fill('pepper@channel.io');
  await page1.getByRole('combobox', { name: '받는사람' }).press('Enter');
  
  // 제목 입력
  await page1.getByRole('textbox', { name: '제목' }).click();
  await page1.getByRole('textbox', { name: '제목' }).fill('Playwright test done!');
  
  // 본문 입력
  await page1.getByRole('main').locator('iframe').contentFrame().getByLabel('본문 내용').click();
  await page1.getByRole('main').locator('iframe').contentFrame().getByLabel('본문 내용').fill('Congradulation. Playwright test completed!');
  
  // 메일 발송
  await page1.getByRole('button', { name: '보내기' }).click();
  
  // 발송 완료 확인 (잠시 대기)
  await page1.waitForTimeout(3000);
  
  console.log('✅ 메일 발송이 완료되었습니다!');
});

`;

async function demoStringExecution() {
  try {
    const result = await runPlaywrightFromString(
      sampleTestCode,
      {
        headed: true,
        workers: 1,
      }
    );
    
    return result;
    
  } catch (error) {
    throw error;
  }
}

async function main() {
  try {
    await demoStringExecution();
  } catch (error) {
    process.exit(1);
  }
}

// 직접 실행 시
if (require.main === module) {
  main().catch(console.error);
}
