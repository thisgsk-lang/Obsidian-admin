// 섹션 네비게이션
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // 이전 활성 버튼 비활성화
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

        // 새로운 섹션 활성화
        e.target.classList.add('active');
        const sectionId = e.target.getAttribute('data-section');
        document.getElementById(sectionId).classList.add('active');
    });
});

// 글 작성 폼 제출
document.querySelector('.editor-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const content = document.getElementById('content').value;
    const tags = document.getElementById('tags').value;
    const publish = document.getElementById('publish').checked;

    if (!title || !content) {
        alert('제목과 내용을 입력해주세요');
        return;
    }

    // 임시: 로컬 스토리지에 저장 (나중에 API로 변경)
    const post = {
        id: Date.now(),
        title: title,
        content: content,
        tags: tags.split(',').map(t => t.trim()),
        published: publish,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    let posts = JSON.parse(localStorage.getItem('posts') || '[]');
    posts.push(post);
    localStorage.setItem('posts', JSON.stringify(posts));

    alert('글이 저장되었습니다!');
    document.querySelector('.editor-form').reset();
});

// 삭제 버튼
document.querySelectorAll('.content-table .danger').forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (confirm('이 글을 삭제하시겠습니까?')) {
            e.target.closest('tr').remove();
            alert('글이 삭제되었습니다');
        }
    });
});

// 페이지 로드 시 저장된 글 불러오기
window.addEventListener('load', () => {
    const posts = JSON.parse(localStorage.getItem('posts') || '[]');
    if (posts.length > 0) {
        console.log('저장된 글:', posts);
    }
});

// 미리보기 기능
document.querySelector('.editor-form .btn-secondary').addEventListener('click', () => {
    const title = document.getElementById('title').value;
    const content = document.getElementById('content').value;

    if (!title || !content) {
        alert('제목과 내용을 입력해주세요');
        return;
    }

    // 새 탭에서 미리보기 열기
    const preview = window.open('', 'preview', 'width=800,height=600');
    preview.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>${title}</title>
            <style>
                body { font-family: Arial; max-width: 800px; margin: 0 auto; padding: 2rem; }
                h1 { color: #2c3e50; }
                pre { background: #f0f0f0; padding: 1rem; overflow-x: auto; }
            </style>
        </head>
        <body>
            <h1>${title}</h1>
            <hr>
            <pre>${content}</pre>
            <hr>
            <small>이는 미리보기 입니다. 저장 후 실제 페이지에서 확인해주세요.</small>
        </body>
        </html>
    `);
    preview.document.close();
});

// Cloudflare 로그인 알림
window.addEventListener('load', () => {
    const loginNotice = document.querySelector('.info-box');
    if (loginNotice) {
        loginNotice.innerHTML += '<br><br>✨ <strong>Cloudflare Workers</strong>를 통해 로그인 기능이 추가될 예정입니다.<br>그 때까지는 이 대시보드에서 자유롭게 작업할 수 있습니다.';
    }
});

console.log('관리자 대시보드 로드됨 ✅');
