# AI 도구 활용 — 관리자 대시보드

AI 도구 활용 블로그의 관리자용 대시보드입니다.

**라이브**: https://thisgsk-lang.github.io/Obsidian-admin/

---

## 📋 기능

- ✅ **대시보드** - 블로그 통계 및 최근 글
- ✅ **콘텐츠 관리** - 글 목록 및 수정/삭제
- ✅ **글 작성** - 마크다운 형식으로 새 글 작성
- ✅ **미리보기** - 저장 전 글 미리보기
- ⏳ **로그인** - Cloudflare Workers에서 구현 예정

---

## 🚀 시작

1. 로컬에서 대시보드 열기:
   ```bash
   open docs/index.html
   ```

2. 또는 배포된 사이트에서:
   ```
   https://thisgsk-lang.github.io/Obsidian-admin/
   ```

---

## 📁 폴더 구조

```
Obsidian-admin/
├── README.md
├── .gitignore
└── docs/
    ├── index.html       # 대시보드
    ├── style.css        # 스타일
    └── script.js        # 기능
```

---

## 🔐 보안 (향후)

현재는 로그인 기능이 없습니다.

**Cloudflare Workers로 다음을 추가할 예정:**
- JWT 기반 인증
- 비밀번호 보호
- 세션 관리

---

## 📝 사용 방법

### 글 작성
1. "새 글 작성" 탭 클릭
2. 제목, 내용, 태그 입력
3. "저장" 클릭

### 글 수정
1. "콘텐츠 관리" 탭에서 "수정" 클릭
2. 내용 수정 후 저장

### 글 삭제
1. "콘텐츠 관리" 탭에서 "삭제" 클릭
2. 확인

---

## 🛠️ 기술 스택

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Storage**: LocalStorage (임시), GitHub API (향후)
- **Deploy**: GitHub Pages
- **Auth**: Cloudflare Workers (향후)

---

## 🔗 관련 저장소

- **고객용 블로그**: https://github.com/thisgsk-lang/Obsidian
- **Obsidian Vault**: https://github.com/thisgsk-lang/Obsidian/tree/main/Obsidian

---

## 💡 향후 계획

- [ ] Cloudflare Workers 로그인
- [ ] API 연동 (GitHub 자동 배포)
- [ ] 마크다운 에디터 개선
- [ ] 분석 대시보드
- [ ] 댓글 관리

---

*Created: 2026-05-12*
