const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

/**
 * 문자열로 받은 Playwright 테스트 코드를 파일로 저장하고 실행하는 함수
 * @param {string} testCodeString - 실행할 테스트 코드 문자열
 * @param {object} options - 실행 옵션
 * @returns {Promise} 실행 결과
 */
async function runPlaywrightFromString(testCodeString, options = {}) {
  return new Promise((resolve, reject) => {
    try {
      console.log(`\n🚀 동적 Playwright 테스트 실행 시작\n`);

      // 기본 옵션 설정
      const defaultOptions = {
        headed: true,
        workers: 1,
        ...options
      };

      // 파일 경로 설정
      const FILE_NAME = 'dynamic-test.spec.js';
      const filePath = path.resolve(FILE_NAME);
      
      console.log(`📁 테스트 파일 생성: ${filePath}`);
      
      // 테스트 코드를 파일로 저장
      fs.writeFileSync(filePath, testCodeString, 'utf8');
      console.log('✅ 테스트 파일 생성 완료');

      // 명령어 인자 구성
      const args = ['playwright', 'test', FILE_NAME];
      
      if (defaultOptions.headed) {
        args.push('--headed');
      }
      
      if (defaultOptions.workers) {
        args.push(`--workers=${defaultOptions.workers}`);
      }
      
      console.log(`📝 실행 명령어: npx ${args.join(' ')}`);
      console.log('');

      // npx playwright test 실행
      spawn('npx', args, {
        stdio: 'pipe',
        cwd: process.cwd()
      });

    } catch (error) {
      console.error(`❌ 파일 생성 오류:`, error.message);
      reject({
        success: false,
        error: error,
        message: error.message
      });
    }
  });
}

/**
 * 현재 email-test.spec.js 파일의 내용을 문자열로 읽어와서 동적으로 실행하는 예제 함수
 */
async function runExistingEmailTest() {
  try {
    // 기존 email-test.spec.js 파일 읽기
    const emailTestPath = path.resolve('email-test.spec.js');
    
    if (!fs.existsSync(emailTestPath)) {
      throw new Error('email-test.spec.js 파일이 존재하지 않습니다.');
    }
    
    const testCodeString = fs.readFileSync(emailTestPath, 'utf8');
    console.log('📖 기존 email-test.spec.js 파일을 읽어왔습니다.');
    
    // 동적으로 실행 (새로운 파일명으로)
    const result = await runPlaywrightFromString(
      testCodeString, 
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

// 메인 실행 함수
async function main() {
  try {
    console.log('🎯 동적 Playwright 테스트 실행을 시작합니다...\n');
    await runExistingEmailTest();
    console.log('\n🎉 모든 작업이 완료되었습니다!');
  } catch (error) {
    console.error('\n❌ 실행 오류:', error.message);
    process.exit(1);
  }
}

// 모듈 내보내기
module.exports = {
  runPlaywrightFromString,
  runExistingEmailTest
};

// 직접 실행 시
if (require.main === module) {
  main().catch(console.error);
}
