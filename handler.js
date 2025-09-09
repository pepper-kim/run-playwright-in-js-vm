const { spawn } = require('child_process');

// npx playwright test 명령어를 실행하는 함수
async function runPlaywrightTestCommand(specFile = 'email-test.spec.js', options = {}) {
  return new Promise((resolve, reject) => {
    console.log(`\n🚀 Playwright Test 실행 시작: ${specFile}\n`);
    console.log('='.repeat(50));

    // 기본 옵션 설정
    const defaultOptions = {
      headed: true,
      workers: 1,
      retries: 1,
      ...options
    };

    // 명령어 인자 구성
    const args = ['playwright', 'test', specFile];
    
    if (defaultOptions.headed) {
      args.push('--headed');
    }
    
    if (defaultOptions.workers) {
      args.push(`--workers=${defaultOptions.workers}`);
    }
    
    if (defaultOptions.retries) {
      args.push(`--retries=${defaultOptions.retries}`);
    }

    if (defaultOptions.debug) {
      args.push('--debug');
    }

    console.log(`📝 실행 명령어: npx ${args.join(' ')}`);
    console.log('');

    // npx playwright test 실행
    const child = spawn('npx', args, {
      stdio: 'pipe',
      cwd: process.cwd()
    });

    let stdout = '';
    let stderr = '';

    // 표준 출력 캡처 및 실시간 출력
    child.stdout.on('data', (data) => {
      const output = data.toString();
      stdout += output;
      process.stdout.write(output); // 실시간 출력
    });

    // 표준 에러 캡처 및 실시간 출력
    child.stderr.on('data', (data) => {
      const output = data.toString();
      stderr += output;
      process.stderr.write(output); // 실시간 출력
    });

    // 프로세스 종료 시 처리
    child.on('close', (code) => {
      console.log('\n' + '='.repeat(50));
      
      if (code === 0) {
        console.log('✅ Playwright Test 실행 완료!');
        resolve({
          success: true,
          code: code,
          stdout: stdout,
          stderr: stderr,
          message: 'Test completed successfully'
        });
      } else {
        console.log(`❌ Playwright Test 실행 실패 (종료 코드: ${code})`);
        reject({
          success: false,
          code: code,
          stdout: stdout,
          stderr: stderr,
          message: `Test failed with exit code ${code}`
        });
      }
    });

    // 프로세스 에러 처리
    child.on('error', (error) => {
      console.error(`❌ 프로세스 실행 오류:`, error.message);
      reject({
        success: false,
        error: error,
        message: error.message
      });
    });
  });
}

// 이메일 테스트를 Playwright Test로 실행하는 함수
async function runEmailTestWithPlaywrightTest() {
  try {
    const result = await runPlaywrightTestCommand('email-test.spec.js', {
      headed: false,
      workers: 1,
      retries: 1
    });
    
    console.log('\n📊 테스트 결과 요약:');
    console.log('성공 여부:', result.success ? '✅ SUCCESS' : '❌ FAILED');
    console.log('종료 코드:', result.code);
    
    return result;
  } catch (error) {
    console.error('\n📊 테스트 결과 요약:');
    console.error('성공 여부: ❌ FAILED');
    console.error('오류:', error.message);
    
    throw error;
  }
}

// 메인 실행 함수
async function main() {
  try {
    console.log('🎯 네이버 메일 발송 테스트를 시작합니다...\n');
    await runEmailTestWithPlaywrightTest();
    console.log('\n🎉 모든 작업이 완료되었습니다!');
  } catch (error) {
    console.error('\n❌ 실행 오류:', error.message);
    process.exit(1);
  }
}

// 모듈 내보내기
module.exports = {
  runPlaywrightTestCommand,
  runEmailTestWithPlaywrightTest
};

// 직접 실행 시
if (require.main === module) {
  main().catch(console.error);
}