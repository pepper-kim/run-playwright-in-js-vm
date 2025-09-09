# Playwright Email Test Automation

네이버 메일 발송 기능을 자동화하는 Playwright 테스트 프로젝트입니다.

## 🚀 기능

- 네이버 로그인 자동화
- 메일 작성 및 발송 자동화
- JavaScript에서 프로그래밍 방식으로 Playwright Test 실행

## 📁 파일 구조

```
├── email-test.spec.js      # 실제 테스트 코드 (@playwright/test)
├── handler.js              # Playwright Test 실행기
├── playwright.config.js    # Playwright 설정
├── package.json            # 의존성 관리
└── README.md               # 프로젝트 문서
```

## 🛠️ 설치

```bash
# 의존성 설치
npm install

# Playwright 브라우저 설치
npx playwright install chromium
```

## 🎯 사용법

### 방법 1: 직접 Playwright Test 실행 (권장)

```bash
# 기본 실행
npx playwright test email-test.spec.js

# 브라우저 창 보면서 실행
npx playwright test email-test.spec.js --headed

# 디버그 모드
npx playwright test email-test.spec.js --debug
```

### 방법 2: JavaScript 프로그래밍 방식

```bash
# handler.js로 실행
node handler.js
```

### 방법 3: 다른 JavaScript 파일에서 사용

```javascript
const { runEmailTestWithPlaywrightTest, runPlaywrightTestCommand } = require('./handler.js');

// 기본 실행
await runEmailTestWithPlaywrightTest();

// 커스텀 옵션으로 실행
await runPlaywrightTestCommand('email-test.spec.js', {
  headed: true,
  workers: 1,
  retries: 2,
  debug: false
});
```

## ⚙️ 설정

`playwright.config.js`에서 다음을 설정할 수 있습니다:

- 브라우저 종류 (chromium, firefox, webkit)
- 헤드리스 모드 여부
- 스크린샷 및 비디오 녹화
- 타임아웃 설정
- 액션 간 지연 시간

## 🔒 보안 주의사항

- 실제 계정 정보는 환경 변수나 별도 설정 파일로 관리하세요
- 테스트 전용 계정 사용을 권장합니다
- 민감한 정보는 Git에 커밋하지 마세요

## 📊 리포트

테스트 실행 후 HTML 리포트를 확인할 수 있습니다:

```bash
npx playwright show-report
```

## 🐛 문제 해결

### 일반적인 문제들

1. **브라우저가 설치되지 않음**
   ```bash
   npx playwright install chromium
   ```

2. **타임아웃 오류**
   - `playwright.config.js`에서 타임아웃 값 증가
   - 네트워크 연결 상태 확인

3. **선택자를 찾을 수 없음**
   - `--debug` 옵션으로 디버깅
   - 페이지 구조 변경 여부 확인

## 🤝 기여

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 라이선스

MIT License

## 🙏 감사

- [Playwright](https://playwright.dev/) - 웹 자동화 프레임워크
- [네이버](https://www.naver.com/) - 테스트 대상 사이트
