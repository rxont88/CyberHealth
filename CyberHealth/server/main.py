from fastapi import FastAPI, Response, Depends, HTTPException, status, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse, RedirectResponse
import sqlite3
import os
import secrets
import hashlib
import json
import shutil
import ipaddress
import socket
from urllib.parse import urlparse
from datetime import datetime, timedelta
import database
import parser

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# === Безопасность: полноценная cookie-сессия для админки ===
ADMIN_USERNAME = os.environ.get("ADMIN_USER", "admin")
DEFAULT_ADMIN_PASSWORD = os.environ.get("ADMIN_PASS", "C6_iN_jQfD")
SESSION_COOKIE = "cyberhealth_admin_session"
SESSION_TTL_HOURS = 12
_sessions = {}


def _password_hash(password: str, salt: str | None = None) -> str:
    salt = salt or secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt.encode('utf-8'), 120_000)
    return f"pbkdf2_sha256${salt}${digest.hex()}"


def _verify_password(password: str, stored_hash: str) -> bool:
    try:
        algo, salt, digest = stored_hash.split('$', 2)
        if algo != 'pbkdf2_sha256':
            return False
        candidate = _password_hash(password, salt).split('$', 2)[2]
        return secrets.compare_digest(candidate, digest)
    except Exception:
        return False


# Можно задать готовый хеш через ADMIN_PASSWORD_HASH или обычный пароль через ADMIN_PASS.
ADMIN_PASSWORD_HASH = os.environ.get("ADMIN_PASSWORD_HASH") or _password_hash(DEFAULT_ADMIN_PASSWORD)


def _is_session_valid(token: str | None) -> bool:
    if not token:
        return False
    expires_at = _sessions.get(token)
    if not expires_at:
        return False
    if expires_at < datetime.now():
        _sessions.pop(token, None)
        return False
    return True


def verify_admin(request: Request):
    token = request.cookies.get(SESSION_COOKIE)
    if not _is_session_valid(token):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Требуется вход в админку")
    return ADMIN_USERNAME


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def count_public_page_views(request: Request, call_next):
    response = await call_next(request)
    path = request.url.path
    if (
        request.method == 'GET'
        and response.status_code < 400
        and not path.startswith('/api')
        and not path.startswith('/admin')
        and not path.startswith('/assets')
        and path not in ('/favicon.ico', '/login')
        and request.query_params.get('cms_preview') != '1'
    ):
        try:
            ip = request.client.host if request.client else ''
            ua = request.headers.get('user-agent', '')[:500]
            ip_hash = hashlib.sha256((ip + 'cyberhealth_salt').encode('utf-8')).hexdigest()[:32]
            conn = sqlite3.connect(database.DB_PATH)
            cursor = conn.cursor()
            cursor.execute("INSERT INTO page_views (path, ip_hash, user_agent, viewed_at) VALUES (?, ?, ?, ?)",
                           (path or '/', ip_hash, ua, _now()))
            conn.commit()
            conn.close()
        except Exception as e:
            print('[VIEW LOG ERROR]', e)
    return response


# Инициализация базы данных при старте
@app.on_event("startup")
def startup_event():
    database.init_db()
    print("База данных инициализирована:", database.DB_PATH)


@app.get("/favicon.ico", include_in_schema=False)
async def favicon():
    return Response(status_code=204)


@app.get("/login", response_class=HTMLResponse)
def login_page(request: Request):
    if _is_session_valid(request.cookies.get(SESSION_COOKIE)):
        return RedirectResponse('/admin', status_code=302)
    return HTMLResponse('''<!DOCTYPE html>
<html lang="ru"><head><meta charset="UTF-8"><title>Вход в CyberHealth</title>
<style>
:root{--bg:#f3f4f6;--card:#fff;--text:#0f172a;--muted:#64748b;--accent:#2563eb;--border:#e5e7eb}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#ecfdf5,#eff6ff);font-family:system-ui,-apple-system,Segoe UI,sans-serif;color:var(--text)}
.card{width:min(420px,calc(100vw - 32px));background:var(--card);border:1px solid var(--border);border-radius:24px;padding:32px;box-shadow:0 24px 80px rgba(15,23,42,.12)}
.logo{width:56px;height:56px;border-radius:16px;background:#10b981;color:#fff;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;margin-bottom:18px}
h1{margin:0 0 8px;font-size:26px}.muted{color:var(--muted);margin:0 0 24px}label{display:block;font-size:12px;text-transform:uppercase;font-weight:700;color:#64748b;margin:14px 0 6px}
input{width:100%;padding:13px 14px;border:1px solid var(--border);border-radius:12px;font-size:15px;outline-color:var(--accent)}button{width:100%;margin-top:22px;padding:13px 16px;border:0;border-radius:12px;background:var(--accent);color:#fff;font-weight:800;cursor:pointer;font-size:15px}button:hover{filter:brightness(.95)}.err{min-height:20px;margin-top:14px;color:#dc2626;font-size:14px}.hint{font-size:12px;color:#94a3b8;margin-top:18px}
</style></head><body><div class="card"><div class="logo">+</div><h1>Вход в админку</h1><p class="muted">CyberHealth CMS и парсер статей</p>
<form id="f"><label>Логин</label><input id="u" autocomplete="username" value="admin"><label>Пароль</label><input id="p" type="password" autocomplete="current-password" autofocus><button>Войти</button><div class="err" id="e"></div></form><p class="hint">После входа сессия действует 12 часов.</p></div>
<script>document.getElementById('f').onsubmit=async(e)=>{e.preventDefault();const r=await fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:u.value,password:p.value})});if(r.ok){location.href='/admin'}else{document.getElementById('e').textContent='Неверный логин или пароль';}};</script>
</body></html>''')


@app.post("/api/login")
async def api_login(data: dict):
    username = data.get('username', '')
    password = data.get('password', '')
    if not (secrets.compare_digest(username, ADMIN_USERNAME) and _verify_password(password, ADMIN_PASSWORD_HASH)):
        log_admin_action('auth', 'login_failed', 'admin', username, 'Неудачная попытка входа')
        raise HTTPException(status_code=401, detail="Неверный логин или пароль")
    token = secrets.token_urlsafe(32)
    _sessions[token] = datetime.now() + timedelta(hours=SESSION_TTL_HOURS)
    log_admin_action('auth', 'login_success', 'admin', username, 'Вход в админку')
    resp = JSONResponse({"status": "ok"})
    resp.set_cookie(SESSION_COOKIE, token, httponly=True, samesite='lax', max_age=SESSION_TTL_HOURS*3600)
    return resp


@app.post("/api/logout")
def api_logout(request: Request):
    token = request.cookies.get(SESSION_COOKIE)
    if token:
        _sessions.pop(token, None)
    resp = JSONResponse({"status": "logged_out"})
    resp.delete_cookie(SESSION_COOKIE)
    return resp



@app.post("/api/track-view")
async def track_view(request: Request, data: dict):
    path = data.get('path') or '/'
    if not isinstance(path, str) or not path.startswith('/'):
        return {"status": "ignored"}
    if path.startswith('/api') or path.startswith('/admin') or path.startswith('/assets') or path in ('/favicon.ico', '/login'):
        return {"status": "ignored"}
    try:
        ip = request.client.host if request.client else ''
        ua = request.headers.get('user-agent', '')[:500]
        ip_hash = hashlib.sha256((ip + 'cyberhealth_salt').encode('utf-8')).hexdigest()[:32]
        conn = sqlite3.connect(database.DB_PATH)
        cursor = conn.cursor()
        cursor.execute("INSERT INTO page_views (path, ip_hash, user_agent, viewed_at) VALUES (?, ?, ?, ?)",
                       (path, ip_hash, ua, _now()))
        conn.commit()
        conn.close()
    except Exception as e:
        print('[TRACK VIEW ERROR]', e)
    return {"status": "ok"}


# --- Служебные функции: логи, история, черновики, статистика ---

def _now() -> str:
    return datetime.now().strftime("%d.%m.%Y %H:%M:%S")


def _rows_to_dicts(rows):
    return [dict(r) for r in rows]


def log_admin_action(category: str, action: str, entity_type: str = '', entity_id: str = '', message: str = '', details=None):
    try:
        conn = sqlite3.connect(database.DB_PATH)
        cursor = conn.cursor()
        cursor.execute("""INSERT INTO admin_logs (category, action, entity_type, entity_id, message, details, created_at)
                          VALUES (?, ?, ?, ?, ?, ?, ?)""",
                       (category, action, entity_type, str(entity_id or ''), message,
                        json.dumps(details or {}, ensure_ascii=False), _now()))
        conn.commit()
        conn.close()
    except Exception as e:
        print('[LOG ERROR]', e)


def _get_page_by_slug_or_id(slug=None, page_id=None):
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    if slug is not None:
        row = cursor.execute("SELECT * FROM cms_pages WHERE slug = ?", (slug,)).fetchone()
    else:
        row = cursor.execute("SELECT * FROM cms_pages WHERE id = ?", (page_id,)).fetchone()
    conn.close()
    return dict(row) if row else None


def _fetch_blocks(page_id: int, table: str):
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    rows = cursor.execute(f"SELECT * FROM {table} WHERE page_id = ? ORDER BY sort_order, id", (page_id,)).fetchall()
    conn.close()
    return _rows_to_dicts(rows)


def _snapshot(page_id: int, table: str) -> str:
    return json.dumps(_fetch_blocks(page_id, table), ensure_ascii=False)


def _restore_blocks(page_id: int, table: str, snapshot_json: str | None):
    blocks = json.loads(snapshot_json or '[]')
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()
    cursor.execute(f"DELETE FROM {table} WHERE page_id = ?", (page_id,))
    for idx, b in enumerate(blocks):
        cursor.execute(f"""INSERT INTO {table}
            (page_id, block_key, title, content, block_type, sort_order, source_article_id, source_section_id, updated)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (page_id, b.get('block_key'), b.get('title'), b.get('content'), b.get('block_type', 'text'),
             idx, b.get('source_article_id'), b.get('source_section_id'), _now()))
    conn.commit()
    conn.close()


def _record_cms_history(page_slug: str, action: str, before_draft: str, after_draft: str,
                        before_published: str | None = None, after_published: str | None = None):
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""INSERT INTO cms_history
        (page_slug, action, before_draft, after_draft, before_published, after_published, undone, created_at)
        VALUES (?, ?, ?, ?, ?, ?, 0, ?)""",
        (page_slug, action, before_draft, after_draft, before_published, after_published, _now()))
    conn.commit()
    conn.close()


def _ensure_draft_from_published(page_id: int):
    # Если черновика нет, но есть опубликованные блоки — копируем их в черновик.
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    draft_count = cursor.execute("SELECT COUNT(*) FROM cms_draft_blocks WHERE page_id = ?", (page_id,)).fetchone()[0]
    pub_rows = cursor.execute("SELECT * FROM cms_blocks WHERE page_id = ? ORDER BY sort_order, id", (page_id,)).fetchall()
    if draft_count == 0 and pub_rows:
        for idx, b in enumerate(pub_rows):
            cursor.execute("""INSERT INTO cms_draft_blocks
                (page_id, block_key, title, content, block_type, sort_order, source_article_id, source_section_id, updated)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                (page_id, b['block_key'], b['title'], b['content'], b['block_type'], idx,
                 b['source_article_id'], b['source_section_id'], _now()))
        conn.commit()
    conn.close()


def _get_draft_page_blocks(slug: str):
    page = _get_page_by_slug_or_id(slug=slug)
    if not page:
        return None
    _ensure_draft_from_published(page['id'])
    page['blocks'] = _fetch_blocks(page['id'], 'cms_draft_blocks')
    return page


def _create_draft_block(page_id, title, content, block_type='text', sort_order=0, source_article_id=None, source_section_id=None):
    page = _get_page_by_slug_or_id(page_id=page_id)
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    _ensure_draft_from_published(page_id)
    before = _snapshot(page_id, 'cms_draft_blocks')
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""INSERT INTO cms_draft_blocks
        (page_id, title, content, block_type, sort_order, source_article_id, source_section_id, updated)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
        (page_id, title, content, block_type, sort_order, source_article_id, source_section_id, _now()))
    new_id = cursor.lastrowid
    conn.commit()
    conn.close()
    after = _snapshot(page_id, 'cms_draft_blocks')
    _record_cms_history(page['slug'], 'create_block', before, after)
    log_admin_action('cms', 'create_block', 'cms_block', new_id, f"Создан блок на странице {page['slug']}")
    return new_id


def _update_draft_block(block_id, title, content, block_type=None):
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    row = cursor.execute("SELECT * FROM cms_draft_blocks WHERE id = ?", (block_id,)).fetchone()
    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="Block not found")
    page = _get_page_by_slug_or_id(page_id=row['page_id'])
    before = _snapshot(row['page_id'], 'cms_draft_blocks')
    if block_type:
        cursor.execute("UPDATE cms_draft_blocks SET title = ?, content = ?, block_type = ?, updated = ? WHERE id = ?",
                       (title, content, block_type, _now(), block_id))
    else:
        cursor.execute("UPDATE cms_draft_blocks SET title = ?, content = ?, updated = ? WHERE id = ?",
                       (title, content, _now(), block_id))
    conn.commit()
    conn.close()
    after = _snapshot(page['id'], 'cms_draft_blocks')
    _record_cms_history(page['slug'], 'update_block', before, after)
    log_admin_action('cms', 'update_block', 'cms_block', block_id, f"Изменён блок на странице {page['slug']}")


def _delete_draft_block(block_id: int):
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    row = cursor.execute("SELECT * FROM cms_draft_blocks WHERE id = ?", (block_id,)).fetchone()
    if not row:
        conn.close()
        return 0
    page = _get_page_by_slug_or_id(page_id=row['page_id'])
    before = _snapshot(row['page_id'], 'cms_draft_blocks')
    cursor.execute("DELETE FROM cms_draft_blocks WHERE id = ?", (block_id,))
    deleted = cursor.rowcount
    conn.commit()
    conn.close()
    after = _snapshot(page['id'], 'cms_draft_blocks')
    _record_cms_history(page['slug'], 'delete_block', before, after)
    log_admin_action('cms', 'delete_block', 'cms_block', block_id, f"Удалён блок со страницы {page['slug']}")
    return deleted


def _reorder_draft_blocks(page_id: int, block_ids: list):
    page = _get_page_by_slug_or_id(page_id=page_id)
    before = _snapshot(page_id, 'cms_draft_blocks')
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()
    for idx, bid in enumerate(block_ids):
        cursor.execute("UPDATE cms_draft_blocks SET sort_order = ? WHERE id = ? AND page_id = ?", (idx, bid, page_id))
    conn.commit()
    conn.close()
    after = _snapshot(page_id, 'cms_draft_blocks')
    _record_cms_history(page['slug'], 'reorder_blocks', before, after)
    log_admin_action('cms', 'reorder_blocks', 'cms_page', page_id, f"Изменён порядок блоков {page['slug']}")


def _publish_draft(slug: str):
    page = _get_page_by_slug_or_id(slug=slug)
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    before_draft = _snapshot(page['id'], 'cms_draft_blocks')
    before_pub = _snapshot(page['id'], 'cms_blocks')
    draft_blocks = _fetch_blocks(page['id'], 'cms_draft_blocks')
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()
    cursor.execute("DELETE FROM cms_blocks WHERE page_id = ?", (page['id'],))
    for idx, b in enumerate(draft_blocks):
        cursor.execute("""INSERT INTO cms_blocks
            (page_id, block_key, title, content, block_type, sort_order, source_article_id, source_section_id, updated)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (page['id'], b.get('block_key'), b.get('title'), b.get('content'), b.get('block_type', 'text'),
             idx, b.get('source_article_id'), b.get('source_section_id'), _now()))
    conn.commit()
    conn.close()
    after_pub = _snapshot(page['id'], 'cms_blocks')
    _record_cms_history(slug, 'publish_draft', before_draft, before_draft, before_pub, after_pub)
    log_admin_action('cms', 'publish_draft', 'cms_page', slug, f"Опубликованы изменения страницы {slug}")
    return len(draft_blocks)


def _discard_draft(slug: str):
    page = _get_page_by_slug_or_id(slug=slug)
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    before = _snapshot(page['id'], 'cms_draft_blocks')
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()
    cursor.execute("DELETE FROM cms_draft_blocks WHERE page_id = ?", (page['id'],))
    conn.commit()
    conn.close()
    after = _snapshot(page['id'], 'cms_draft_blocks')
    _record_cms_history(slug, 'discard_draft', before, after)
    log_admin_action('cms', 'discard_draft', 'cms_page', slug, f"Черновик страницы {slug} отменён")


def validate_parse_url(url: str):
    if not url or len(url) > 2000:
        raise ValueError('Некорректная или слишком длинная ссылка')
    parsed = urlparse(url.strip())
    if parsed.scheme not in ('http', 'https') or not parsed.hostname:
        raise ValueError('Ссылка должна начинаться с http:// или https://')
    host = parsed.hostname.lower()
    if host in ('localhost', '0.0.0.0'):
        raise ValueError('Нельзя парсить локальные адреса')
    try:
        ip = ipaddress.ip_address(host)
        if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved:
            raise ValueError('Нельзя парсить локальные или служебные IP-адреса')
    except ValueError as e:
        if 'Нельзя' in str(e):
            raise
    try:
        for info in socket.getaddrinfo(host, None):
            addr = info[4][0]
            ip = ipaddress.ip_address(addr)
            if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved:
                raise ValueError('Домен указывает на локальный или служебный IP-адрес')
    except socket.gaierror:
        pass
    return parsed.geturl()

# --- Публичный API (без авторизации) ---
@app.get("/api/articles")
def get_articles():
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    articles_rows = cursor.execute(
        "SELECT * FROM articles WHERE status = 'approved' ORDER BY id DESC"
    ).fetchall()

    full_data = []
    for art_row in articles_rows:
        art = dict(art_row)
        secs = cursor.execute(
            'SELECT subtitle, details FROM sections WHERE article_id = ?',
            (art['id'],)
        ).fetchall()
        art['sections'] = [dict(s) for s in secs]
        full_data.append(art)
    conn.close()
    return full_data


# --- Защищённые админ-эндпоинты ---
@app.get("/api/admin/articles", dependencies=[Depends(verify_admin)])
def get_admin_articles():
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    articles = cursor.execute(
        "SELECT id, title, status FROM articles ORDER BY id DESC"
    ).fetchall()
    conn.close()
    return [dict(a) for a in articles]


@app.post("/api/admin/approve/{art_id}", dependencies=[Depends(verify_admin)])
def approve_article(art_id: int):
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        "UPDATE articles SET status = 'approved' WHERE id = ?",
        (art_id,)
    )
    conn.commit()
    conn.close()
    return {"status": "success"}


@app.get("/api/admin/article/{art_id}", dependencies=[Depends(verify_admin)])
def get_full_article(art_id: int):
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()

    art = cursor.execute(
        "SELECT * FROM articles WHERE id = ?", (art_id,)
    ).fetchone()
    if not art:
        return {"error": "Not found"}

    secs = cursor.execute(
        "SELECT * FROM sections WHERE article_id = ?", (art_id,)
    ).fetchall()

    result = dict(art)
    result['sections'] = [dict(s) for s in secs]
    conn.close()
    return result


@app.post("/api/admin/save_full", dependencies=[Depends(verify_admin)])
async def save_full_article(data: dict):
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()

    old = cursor.execute("SELECT title, status FROM articles WHERE id = ?", (data['id'],)).fetchone()
    status_value = data.get('status', 'approved')
    cursor.execute(
        "UPDATE articles SET title = ?, status = ?, updated = ? WHERE id = ?",
        (data['title'], status_value, datetime.now().strftime("%d.%m.%Y %H:%M"), data['id'])
    )
    cursor.execute("DELETE FROM sections WHERE article_id = ?", (data['id'],))
    for sec in data['sections']:
        cursor.execute(
            "INSERT INTO sections (article_id, subtitle, details) VALUES (?, ?, ?)",
            (data['id'], sec['subtitle'], sec['details'])
        )

    conn.commit()
    conn.close()
    log_admin_action('parser', 'save_article', 'article', data.get('id'), 'Сохранена статья', {'new_status': status_value})
    return {"status": "success"}


@app.delete("/api/admin/delete_article/{art_id}", dependencies=[Depends(verify_admin)])
def delete_article(art_id: int):
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()
    cursor.execute("DELETE FROM articles WHERE id = ?", (art_id,))
    cursor.execute("DELETE FROM sections WHERE article_id = ?", (art_id,))
    conn.commit()
    conn.close()
    return {"status": "deleted"}


@app.delete("/api/admin/article/{art_id}", dependencies=[Depends(verify_admin)])
def delete_art(art_id: int):
    database.delete_article(art_id)
    log_admin_action('parser', 'delete_article', 'article', art_id, 'Удалена статья')
    return {"status": "deleted"}


@app.post("/api/admin/create-manual", dependencies=[Depends(verify_admin)])
def create_manual():
    new_id = database.create_manual_article()
    return {"id": new_id}


@app.post("/api/admin/quick-parse", dependencies=[Depends(verify_admin)])
def quick_parse(data: dict):
    url = data.get("url")
    if not url:
        return {"error": "No URL"}

    try:
        url = validate_parse_url(url)
        scraped_data = parser.universal_parser(url)
        if scraped_data:
            new_id = database.save_article(scraped_data)
            log_admin_action('parser', 'quick_parse', 'article', new_id, f'Спарсена статья: {url}')
            return {"status": "success", "id": new_id}
        else:
            return {"error": "Не удалось спарсить сайт"}
    except ValueError as e:
        return {"error": str(e)}
    except Exception as e:
        print("Ошибка парсинга:", e)
        return {"error": f"Ошибка сервера: {str(e)}"}


# --- CMS API ---
@app.get("/api/cms/pages")
def get_cms_pages():
    return database.get_cms_pages()


@app.get("/api/cms/pages/{slug}/blocks")
def get_page_blocks(slug: str):
    data = database.get_page_blocks(slug)
    if not data:
        raise HTTPException(status_code=404, detail="Page not found")
    return data


@app.post("/api/admin/cms/blocks", dependencies=[Depends(verify_admin)])
def create_cms_block(data: dict):
    new_id = _create_draft_block(
        page_id=data['page_id'],
        title=data.get('title', ''),
        content=data.get('content', ''),
        block_type=data.get('block_type', 'text'),
        sort_order=data.get('sort_order', 0),
        source_article_id=data.get('source_article_id'),
        source_section_id=data.get('source_section_id')
    )
    return {"id": new_id, "status": "created", "draft": True}


@app.put("/api/admin/cms/blocks/{block_id}", dependencies=[Depends(verify_admin)])
def update_cms_block(block_id: int, data: dict):
    _update_draft_block(
        block_id=block_id,
        title=data.get('title', ''),
        content=data.get('content', ''),
        block_type=data.get('block_type')
    )
    return {"status": "updated", "draft": True}


def _delete_cms_block_by_id(block_id: int):
    return _delete_draft_block(block_id)


@app.delete("/api/admin/cms/blocks/{block_id}", dependencies=[Depends(verify_admin)])
def delete_cms_block(block_id: int):
    deleted = _delete_cms_block_by_id(block_id)
    return {"status": "deleted", "deleted": deleted, "draft": True}


@app.post("/api/admin/cms/blocks/{block_id}/delete", dependencies=[Depends(verify_admin)])
def delete_cms_block_post(block_id: int):
    deleted = _delete_cms_block_by_id(block_id)
    return {"status": "deleted", "deleted": deleted, "draft": True}


@app.post("/api/admin/cms/blocks/reorder", dependencies=[Depends(verify_admin)])
def reorder_cms_blocks(data: dict):
    _reorder_draft_blocks(data['page_id'], data['block_ids'])
    return {"status": "reordered", "draft": True}


@app.delete("/api/admin/cms/pages/{slug}/blocks", dependencies=[Depends(verify_admin)])
def clear_cms_page_blocks(slug: str):
    _discard_draft(slug)
    return {"status": "cleared", "draft": True}


@app.get("/api/admin/cms/pages/{slug}/blocks", dependencies=[Depends(verify_admin)])
def get_draft_page_blocks(slug: str):
    data = _get_draft_page_blocks(slug)
    if not data:
        raise HTTPException(status_code=404, detail="Page not found")
    return data


@app.post("/api/admin/cms/pages/{slug}/publish", dependencies=[Depends(verify_admin)])
def publish_cms_page(slug: str):
    count = _publish_draft(slug)
    return {"status": "published", "blocks": count}


@app.post("/api/admin/cms/pages/{slug}/discard", dependencies=[Depends(verify_admin)])
def discard_cms_page(slug: str):
    _discard_draft(slug)
    return {"status": "discarded"}


@app.get("/api/admin/articles/{art_id}/sections", dependencies=[Depends(verify_admin)])
def get_article_sections(art_id: int):
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    art = cursor.execute("SELECT id, title FROM articles WHERE id = ?", (art_id,)).fetchone()
    if not art:
        conn.close()
        raise HTTPException(status_code=404, detail="Article not found")
    secs = cursor.execute("SELECT id, subtitle, details FROM sections WHERE article_id = ?", (art_id,)).fetchall()
    conn.close()
    return {"article": dict(art), "sections": [dict(s) for s in secs]}


# --- Редактор исходников React ---
import subprocess
import threading
import re


def _run_build():
    """Запускает npm run build в фоне."""
    try:
        project_dir = os.path.realpath(os.path.join(BASE_DIR, ".."))
        print(f"[BUILD] Starting in {project_dir}")
        
        if not os.path.exists(os.path.join(project_dir, "node_modules")):
            print("[BUILD] node_modules not found, skipping")
            return
        
        cmd = ["npm.cmd", "run", "build"] if os.name == 'nt' else ["npm", "run", "build"]
        
        result = subprocess.run(
            cmd,
            cwd=project_dir,
            capture_output=True,
            text=True,
            timeout=120,
            shell=True
        )
        if result.returncode == 0:
            print("[BUILD] OK")
        else:
            print("[BUILD] ERR:", result.stderr[:500])
            print("[BUILD] OUT:", result.stdout[:500])
    except Exception as e:
        print("[BUILD] EXC:", e)


# ===== Конвертеры JSX <-> Markdown =====

def _jsx_to_md(jsx_content: str) -> str:
    """Конвертирует JSX контент в Markdown."""
    md = jsx_content
    
    # h1/h2/h3/h4
    md = re.sub(r'<h1[^>]*>(.*?)</h1>', r'# \1', md, flags=re.DOTALL)
    md = re.sub(r'<h2[^>]*>(.*?)</h2>', r'## \1', md, flags=re.DOTALL)
    md = re.sub(r'<h3[^>]*>(.*?)</h3>', r'### \1', md, flags=re.DOTALL)
    md = re.sub(r'<h4[^>]*>(.*?)</h4>', r'#### \1', md, flags=re.DOTALL)
    
    # p -> просто текст
    md = re.sub(r'<p[^>]*>(.*?)</p>', r'\1', md, flags=re.DOTALL)
    
    # strong -> **
    md = re.sub(r'<strong>(.*?)</strong>', r'**\1**', md, flags=re.DOTALL)
    # em -> *
    md = re.sub(r'<em>(.*?)</em>', r'*\1*', md, flags=re.DOTALL)
    
    # span -> убираем
    md = re.sub(r'<span[^>]*>(.*?)</span>', r'\1', md, flags=re.DOTALL)
    
    # AlertTriangle -> пусто
    md = re.sub(r'<AlertTriangle[^/]*/>', '', md)
    
    # br -> \n
    md = re.sub(r'<br\s*/?>', '\n', md)
    
    # ul/li -> список
    def _clean_list_item(item: str) -> str:
        item = re.sub(r'<[^>]+>', '', item.strip())
        # JSX часто разбит переносами строк; в Markdown для админки это должен быть один пункт.
        item = re.sub(r'\s+', ' ', item)
        return item.strip()

    def ul_to_md(m):
        inner = m.group(1)
        items = re.findall(r'<li[^>]*>(.*?)</li>', inner, re.DOTALL)
        return '\n' + '\n'.join(f'- {_clean_list_item(item)}' for item in items if _clean_list_item(item)) + '\n'
    md = re.sub(r'<ul[^>]*>(.*?)</ul>', ul_to_md, md, flags=re.DOTALL)
    
    # ol/li -> нумерованный
    def ol_to_md(m):
        inner = m.group(1)
        items = [_clean_list_item(item) for item in re.findall(r'<li[^>]*>(.*?)</li>', inner, re.DOTALL)]
        items = [item for item in items if item]
        return '\n' + '\n'.join(f'{i+1}. {item}' for i, item in enumerate(items)) + '\n'
    md = re.sub(r'<ol[^>]*>(.*?)</ol>', ol_to_md, md, flags=re.DOTALL)
    
    # DangerBox -> [WARNING]
    def danger_to_md(m):
        inner = m.group(1).strip()
        return f'\n\n[WARNING]\n{inner}\n[/WARNING]\n'
    md = re.sub(r'<DangerBox>(.*?)</DangerBox>', danger_to_md, md, flags=re.DOTALL)
    
    # WarningBox -> [INFO]
    def warning_to_md(m):
        inner = m.group(1).strip()
        return f'\n\n[INFO]\n{inner}\n[/INFO]\n'
    md = re.sub(r'<WarningBox>(.*?)</WarningBox>', warning_to_md, md, flags=re.DOTALL)
    
    # SafetyBox -> [TIP]
    def safety_to_md(m):
        inner = m.group(1).strip()
        return f'\n\n[TIP]\n{inner}\n[/TIP]\n'
    md = re.sub(r'<SafetyBox>(.*?)</SafetyBox>', safety_to_md, md, flags=re.DOTALL)
    
    # div с классами -> содержимое
    md = re.sub(r'<div[^>]*>(.*?)</div>', r'\1', md, flags=re.DOTALL)
    
    # Очищаем
    md = re.sub(r'\n{3,}', '\n\n', md)
    md = re.sub(r'^\s+', '', md)
    md = re.sub(r'\s+$', '', md)
    
    return md.strip()


def _extract_balanced_div_inner(tsx: str, open_start: int) -> str:
    """Достаёт содержимое <div> с учётом вложенных <div>...</div>."""
    open_end = tsx.find('>', open_start)
    if open_end == -1:
        return ""

    depth = 1
    tag_re = re.compile(r'</?div\b[^>]*>', re.IGNORECASE)
    for m in tag_re.finditer(tsx, open_end + 1):
        tag = m.group(0).lstrip().lower()
        if tag.startswith('</div'):
            depth -= 1
            if depth == 0:
                return tsx[open_end + 1:m.start()]
        elif not tag.endswith('/>'):
            depth += 1
    return ""


def tsx_fallback_to_md(tsx: str) -> str:
    """Извлекает основной текст из TSX файла страницы и конвертирует в Markdown."""
    # Основной вариант для страниц проекта: контейнер <div className="space-y-6">.
    # Старый regex обрывал текст на первом вложенном </div>, поэтому здесь балансируем div-теги.
    m = re.search(r'<div\b[^>]*className="[^"]*space-y-6[^"]*"[^>]*>', tsx, re.DOTALL)
    if m:
        inner = _extract_balanced_div_inner(tsx, m.start())
        if inner:
            return _jsx_to_md(inner)

    # Fallback для простых CmsBlocks fallback={...} без контейнера space-y-6.
    m = re.search(r'fallback=\{(.*?)\}\s*/>', tsx, re.DOTALL)
    if m:
        return _jsx_to_md(m.group(1).strip())

    return ""


def _md_inline_to_jsx(text: str) -> str:
    """Преобразует inline Markdown в JSX."""
    text = re.sub(r'\*\*(.*?)\*\*', r'<strong>\1</strong>', text)
    text = re.sub(r'\*(.*?)\*', r'<em>\1</em>', text)
    return text


def _md_block_to_jsx(lines: list) -> str:
    """Конвертирует содержимое блока (WARNING/INFO/TIP) в JSX."""
    result = []
    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue
        if stripped.startswith('- '):
            result.append(f'          <li>{_md_inline_to_jsx(stripped[2:])}</li>')
        elif stripped.startswith('## '):
            result.append(f'          <strong>{stripped[3:]}</strong>')
        elif stripped.startswith('### '):
            result.append(f'          <strong>{stripped[4:]}</strong>')
        else:
            result.append(f'          <p>{_md_inline_to_jsx(stripped)}</p>')
    return '\n'.join(result)


def _md_to_jsx(md: str) -> str:
    """Конвертирует Markdown в JSX контент."""
    lines = md.split('\n')
    parts = []
    i = 0
    
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()
        
        if not stripped:
            i += 1
            continue
        
        # Заголовки
        if stripped.startswith('#### '):
            parts.append(f'        <h4 className="text-lg font-bold text-slate-900 mb-2">{stripped[5:]}</h4>')
        elif stripped.startswith('### '):
            parts.append(f'        <h3 className="text-xl font-bold text-slate-900 mt-6">{stripped[4:]}</h3>')
        elif stripped.startswith('## '):
            parts.append(f'        <h2 className="text-2xl font-bold text-slate-900 mt-8">{stripped[3:]}</h2>')
        elif stripped.startswith('# '):
            parts.append(f'        <h1 className="text-3xl lg:text-4xl font-bold text-slate-900">{stripped[2:]}</h1>')
        
        # Блоки [WARNING], [INFO], [TIP]
        elif stripped == '[WARNING]':
            block = []
            i += 1
            while i < len(lines) and lines[i].strip() != '[/WARNING]':
                block.append(lines[i])
                i += 1
            inner = _md_block_to_jsx(block)
            parts.append(f'        <DangerBox>\n{inner}\n        </DangerBox>')
            i += 1
        elif stripped == '[INFO]':
            block = []
            i += 1
            while i < len(lines) and lines[i].strip() != '[/INFO]':
                block.append(lines[i])
                i += 1
            inner = _md_block_to_jsx(block)
            parts.append(f'        <WarningBox>\n{inner}\n        </WarningBox>')
            i += 1
        elif stripped == '[TIP]':
            block = []
            i += 1
            while i < len(lines) and lines[i].strip() != '[/TIP]':
                block.append(lines[i])
                i += 1
            inner = _md_block_to_jsx(block)
            parts.append(f'        <SafetyBox>\n{inner}\n        </SafetyBox>')
            i += 1
        
        # Списки с - 
        elif stripped.startswith('- '):
            items = []
            while i < len(lines) and lines[i].strip().startswith('- '):
                text = lines[i].strip()[2:]
                items.append(f'          <li className="flex items-start gap-2">\n            <AlertTriangle size={{20}} className="text-amber-500 mt-1 flex-shrink-0" />\n            <span>\n              {_md_inline_to_jsx(text)}\n            </span>\n          </li>')
                i += 1
            parts.append(f'        <ul className="space-y-2 text-slate-700">\n' + '\n'.join(items) + '\n        </ul>')
            continue
        
        # Нумерованные списки
        elif re.match(r'^\d+\.\s', stripped):
            items = []
            while i < len(lines) and re.match(r'^\d+\.\s', lines[i].strip()):
                text = re.sub(r'^\d+\.\s', '', lines[i].strip())
                items.append(f'          <li>{_md_inline_to_jsx(text)}</li>')
                i += 1
            parts.append(f'        <ol className="space-y-2 text-slate-700 list-decimal ml-6">\n' + '\n'.join(items) + '\n        </ol>')
            continue
        
        # Обычный текст
        else:
            parts.append(f'        <p className="text-slate-700">{_md_inline_to_jsx(stripped)}</p>')
        
        i += 1
    
    return '\n\n'.join(parts)


def md_to_tsx_fallback(md: str, original_tsx: str) -> str:
    """Заменяет контент в original_tsx на новый, сгенерированный из MD."""
    new_jsx = _md_to_jsx(md)
    
    # Вариант 1: CmsRoute с div
    m = re.search(r'(<CmsRoute\s+pageSlug="[^"]*">\s*<div[^>]*className="[^"]*space-y-6[^"]*"[^>]*>)(.*?)(</div>\s*</CmsRoute>)', original_tsx, re.DOTALL)
    if m:
        return original_tsx[:m.start(2)] + new_jsx + original_tsx[m.end(2):]
    
    # Вариант 2: CmsBlocks fallback
    m = re.search(r'(fallback=\{)(.*?)(\}\s*/>)', original_tsx, re.DOTALL)
    if m:
        return original_tsx[:m.start(2)] + new_jsx + original_tsx[m.end(2):]
    
    # Вариант 3: просто div
    m = re.search(r'(<div[^>]*className="[^"]*space-y-6[^"]*"[^>]*>)(.*?)(</div>)', original_tsx, re.DOTALL)
    if m:
        return original_tsx[:m.start(2)] + new_jsx + original_tsx[m.end(2):]
    
    return original_tsx


# ===== Сохранение Markdown напрямую в CMS =====

def _strip_md_inline(text: str) -> str:
    """Убирает простую markdown-разметку для заголовков блоков."""
    text = re.sub(r'\*\*(.*?)\*\*', r'\1', text)
    text = re.sub(r'\*(.*?)\*', r'\1', text)
    return text.strip()


def _strip_md_inline_multiline(text: str) -> str:
    """Убирает inline markdown построчно, сохраняя переносы."""
    return '\n'.join(_strip_md_inline(line) for line in text.split('\n'))


def _flush_paragraph(lines: list, blocks: list):
    """Добавляет накопленный обычный текст отдельным CMS-блоком."""
    content = _strip_md_inline_multiline('\n'.join([ln.strip() for ln in lines])).strip()
    if content:
        blocks.append({
            "title": "",
            "content": content,
            "block_type": "text",
        })
    lines.clear()


def _normalize_md_lines(lines: list) -> list:
    """Исправляет Markdown, полученный из многострочного JSX.
    Например: строка "##" + следующая строка "Заголовок" превращается в "## Заголовок".
    """
    normalized = []
    i = 0
    while i < len(lines):
        stripped = lines[i].strip()
        if stripped in ('#', '##', '###', '####'):
            j = i + 1
            while j < len(lines) and not lines[j].strip():
                j += 1
            if j < len(lines):
                nxt = lines[j].strip()
                if nxt and not nxt.startswith(('#', '-', '*', '[/', '[')) and not re.match(r'^\d+\.\s+', nxt):
                    normalized.append(stripped + ' ' + nxt)
                    i = j + 1
                    continue
        normalized.append(lines[i])
        i += 1
    return normalized


def _is_md_block_start(text: str) -> bool:
    stripped = text.strip()
    return (
        stripped.startswith(('# ', '## ', '### ', '#### ', '- ', '* '))
        or stripped in ('#', '##', '###', '####', '[WARNING]', '[INFO]', '[TIP]', '[/WARNING]', '[/INFO]', '[/TIP]')
        or re.match(r'^\d+\.\s+', stripped) is not None
    )


def _merge_heading_blocks(blocks: list) -> list:
    """Склеивает "заголовок + следующий текст/список" в один редактируемый блок.
    Было: отдельный блок H2, потом отдельный блок текста.
    Стало: один block_type='section' с title и content.
    """
    result = []
    i = 0
    heading_types = {'h2', 'section'}
    hard_break_types = {'heading', 'h1', 'h2', 'section', 'warning', 'card'}

    while i < len(blocks):
        block = blocks[i]
        btype = block.get('block_type') or 'text'

        if btype in heading_types:
            title = (block.get('title') or block.get('content') or '').strip()
            content_parts = []
            i += 1

            while i < len(blocks):
                nxt = blocks[i]
                ntype = nxt.get('block_type') or 'text'
                if ntype in hard_break_types:
                    break

                ntitle = (nxt.get('title') or '').strip()
                ncontent = (nxt.get('content') or '').strip()

                if ntype == 'list':
                    list_lines = []
                    if ntitle:
                        list_lines.append('### ' + ntitle)
                    for item in ncontent.split('\n'):
                        item = item.strip()
                        if item:
                            list_lines.append('- ' + re.sub(r'^[-*]\s*', '', item))
                    if list_lines:
                        content_parts.append('\n'.join(list_lines))
                else:
                    if ntitle and ncontent:
                        content_parts.append(ntitle + '\n' + ncontent)
                    elif ntitle:
                        content_parts.append(ntitle)
                    elif ncontent:
                        content_parts.append(ncontent)
                i += 1

            result.append({
                "title": title,
                "content": '\n\n'.join(content_parts).strip(),
                "block_type": "section",
            })
            continue

        result.append(block)
        i += 1

    return result


def md_to_cms_blocks(md: str) -> list:
    """
    Преобразует Markdown из админского редактора в блоки CMS.
    Так изменения видны сразу через /api/cms/... без npm build и без node_modules.
    """
    lines = _normalize_md_lines((md or '').replace('\r\n', '\n').replace('\r', '\n').split('\n'))
    blocks = []
    paragraph = []
    i = 0

    while i < len(lines):
        raw = lines[i]
        stripped = raw.strip()

        if not stripped:
            _flush_paragraph(paragraph, blocks)
            i += 1
            continue

        # Специальные блоки: [WARNING]...[/WARNING], [INFO]...[/INFO], [TIP]...[/TIP]
        if stripped in ('[WARNING]', '[INFO]', '[TIP]'):
            _flush_paragraph(paragraph, blocks)
            tag = stripped[1:-1]
            end_tag = f'[/{tag}]'
            body = []
            i += 1
            while i < len(lines) and lines[i].strip() != end_tag:
                body.append(lines[i])
                i += 1
            content = _strip_md_inline_multiline('\n'.join(body)).strip()
            if content:
                if tag == 'WARNING':
                    blocks.append({"title": "Важно", "content": content, "block_type": "warning"})
                elif tag == 'INFO':
                    blocks.append({"title": "Информация", "content": content, "block_type": "card"})
                else:
                    blocks.append({"title": "Совет", "content": content, "block_type": "card"})
            # пропускаем закрывающий тег, если он был найден
            if i < len(lines) and lines[i].strip() == end_tag:
                i += 1
            continue

        # Заголовки
        if stripped.startswith('# '):
            _flush_paragraph(paragraph, blocks)
            blocks.append({"title": _strip_md_inline(stripped[2:]), "content": "", "block_type": "heading"})
            i += 1
            continue
        if stripped.startswith('## '):
            _flush_paragraph(paragraph, blocks)
            blocks.append({"title": _strip_md_inline(stripped[3:]), "content": "", "block_type": "h2"})
            i += 1
            continue
        if stripped.startswith('### ') or stripped.startswith('#### '):
            _flush_paragraph(paragraph, blocks)
            title = stripped[5:] if stripped.startswith('#### ') else stripped[4:]
            blocks.append({"title": _strip_md_inline(title), "content": "", "block_type": "section"})
            i += 1
            continue

        # Маркированный список
        if stripped.startswith('- ') or stripped.startswith('* '):
            _flush_paragraph(paragraph, blocks)
            items = []
            while i < len(lines):
                item = lines[i].strip()
                if item.startswith('- ') or item.startswith('* '):
                    current = item[2:].strip()
                    i += 1
                    # Продолжение пункта, если JSX разбил текст на несколько строк.
                    while i < len(lines):
                        nxt = lines[i].strip()
                        if not nxt:
                            break
                        if _is_md_block_start(nxt):
                            break
                        current += ' ' + nxt
                        i += 1
                    items.append(_strip_md_inline(current))
                elif not item:
                    i += 1
                    break
                else:
                    break
            if items:
                blocks.append({"title": "", "content": '\n'.join(items), "block_type": "list"})
            continue

        # Нумерованный список — показываем как список
        if re.match(r'^\d+\.\s+', stripped):
            _flush_paragraph(paragraph, blocks)
            items = []
            while i < len(lines):
                item = lines[i].strip()
                if re.match(r'^\d+\.\s+', item):
                    current = re.sub(r'^\d+\.\s+', '', item).strip()
                    i += 1
                    while i < len(lines):
                        nxt = lines[i].strip()
                        if not nxt:
                            break
                        if _is_md_block_start(nxt):
                            break
                        current += ' ' + nxt
                        i += 1
                    items.append(_strip_md_inline(current))
                elif not item:
                    i += 1
                    break
                else:
                    break
            if items:
                blocks.append({"title": "", "content": '\n'.join(items), "block_type": "list"})
            continue

        paragraph.append(raw)
        i += 1

    _flush_paragraph(paragraph, blocks)
    return _merge_heading_blocks(blocks)


def cms_blocks_to_md(slug: str) -> str:
    """Возвращает Markdown из уже сохранённых CMS-блоков страницы."""
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    rows = cursor.execute(
        """SELECT b.* FROM cms_blocks b
           JOIN cms_pages p ON p.id = b.page_id
           WHERE p.slug = ?
           ORDER BY b.sort_order""",
        (slug,)
    ).fetchall()
    conn.close()

    parts = []
    for row in rows:
        b = dict(row)
        title = (b.get('title') or '').strip()
        content = (b.get('content') or '').strip()
        btype = (b.get('block_type') or 'text').strip()

        if btype in ('heading', 'h1'):
            if title or content:
                parts.append('# ' + (title or content))
        elif btype == 'h2':
            if title or content:
                parts.append('## ' + (title or content))
        elif btype == 'warning':
            body = content
            if title and title != 'Важно':
                body = f'**{title}**\n' + body if body else f'**{title}**'
            parts.append('[WARNING]\n' + body + '\n[/WARNING]')
        elif btype == 'card':
            body = content
            if title and title not in ('Информация', 'Совет'):
                body = f'**{title}**\n' + body if body else f'**{title}**'
            parts.append('[INFO]\n' + body + '\n[/INFO]')
        elif btype == 'list':
            list_lines = []
            if title:
                list_lines.append('### ' + title)
            for item in content.split('\n'):
                item = item.strip()
                if item:
                    list_lines.append('- ' + re.sub(r'^[-*]\s*', '', item))
            if list_lines:
                parts.append('\n'.join(list_lines))
        else:
            text_parts = []
            if title:
                text_parts.append('### ' + title)
            if content:
                text_parts.append(content)
            if text_parts:
                parts.append('\n\n'.join(text_parts))

    return '\n\n'.join(parts).strip()



def save_markdown_to_cms(slug: str, md: str) -> int:
    """
    Заменяет черновик страницы содержимым Markdown.
    На публичный сайт попадёт только после кнопки «Опубликовать изменения».
    """
    blocks = md_to_cms_blocks(md)
    page = _get_page_by_slug_or_id(slug=slug)
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    page_id = page['id']
    before = _snapshot(page_id, 'cms_draft_blocks')
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()
    cursor.execute("DELETE FROM cms_draft_blocks WHERE page_id = ?", (page_id,))
    insert_sql = """INSERT INTO cms_draft_blocks
        (page_id, title, content, block_type, sort_order, updated)
        VALUES (?, ?, ?, ?, ?, ?)"""
    for idx, block in enumerate(blocks):
        cursor.execute(
            insert_sql,
            (page_id, block['title'], block['content'], block['block_type'], idx, _now())
        )
    conn.commit()
    conn.close()
    after = _snapshot(page_id, 'cms_draft_blocks')
    _record_cms_history(slug, 'load_text_to_draft', before, after)
    log_admin_action('cms', 'load_text_to_draft', 'cms_page', slug, f"Текст страницы {slug} загружен в черновик")
    return len(blocks)


# ===== Endpoints =====

@app.get("/api/admin/cms/pages/{slug}/source", dependencies=[Depends(verify_admin)])
def get_page_source(slug: str, raw: int = 0):
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()
    row = cursor.execute("SELECT source_file FROM cms_pages WHERE slug = ?", (slug,)).fetchone()
    conn.close()
    if not row or not row[0]:
        raise HTTPException(status_code=404, detail="No source file")
    filename = row[0]

    # Если страницу уже редактировали через CMS, показываем именно актуальные блоки из БД,
    # а не старый текст из скомпилированного React-исходника.
    cms_md = cms_blocks_to_md(slug) if not raw else ""
    if cms_md:
        return {"content": cms_md, "filename": filename, "format": "markdown", "source": "cms"}

    path = os.path.join(BASE_DIR, "..", "src", "pages", filename)
    real_base = os.path.realpath(os.path.join(BASE_DIR, "..", "src", "pages"))
    real_path = os.path.realpath(path)
    if not real_path.startswith(real_base):
        raise HTTPException(status_code=403)
    if not os.path.exists(path):
        raise HTTPException(status_code=404, detail="File not found")
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    md = tsx_fallback_to_md(content)
    if not md:
        md = "/* Не удалось извлечь контент. Возможно, структура файла отличается. */"
    
    return {"content": md, "filename": filename, "format": "markdown"}

@app.post("/api/admin/cms/pages/{slug}/source", dependencies=[Depends(verify_admin)])
def save_page_source(slug: str, data: dict):
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()
    row = cursor.execute("SELECT source_file FROM cms_pages WHERE slug = ?", (slug,)).fetchone()
    conn.close()
    if not row or not row[0]:
        raise HTTPException(status_code=404)
    filename = row[0]
    path = os.path.join(BASE_DIR, "..", "src", "pages", filename)
    real_base = os.path.realpath(os.path.join(BASE_DIR, "..", "src", "pages"))
    real_path = os.path.realpath(path)
    if not real_path.startswith(real_base):
        raise HTTPException(status_code=403)
    
    md = data.get("content", "")

    # Главное исправление: сохраняем текст в CMS-блоки БД.
    # React-приложение уже умеет читать /api/cms/pages/{slug}/blocks,
    # поэтому изменения видны сразу без пересборки dist и без node_modules.
    blocks_count = save_markdown_to_cms(slug, md)

    # Раньше здесь пытались переписать TSX-файл и запустить npm build.
    # В готовом архиве сайт отдаётся из dist/, а node_modules обычно нет, поэтому такой подход
    # не менял видимую страницу. Теперь источник правды для админского редактора — CMS-блоки в БД.

    return {
        "status": "saved",
        "note": f"Черновик страницы обновлён. Создано блоков: {blocks_count}. Проверьте предпросмотр и нажмите «Опубликовать»."
    }



# --- История, логи, статистика, экспорт и backup ---
@app.get("/api/admin/logs", dependencies=[Depends(verify_admin)])
def get_admin_logs(limit: int = 100):
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    logs = cursor.execute("SELECT * FROM admin_logs ORDER BY id DESC LIMIT ?", (limit,)).fetchall()
    history = cursor.execute("SELECT id, page_slug, action, undone, created_at FROM cms_history ORDER BY id DESC LIMIT ?", (limit,)).fetchall()
    conn.close()
    return {"logs": _rows_to_dicts(logs), "history": _rows_to_dicts(history)}


@app.post("/api/admin/history/undo", dependencies=[Depends(verify_admin)])
def undo_last_history():
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    row = cursor.execute("SELECT * FROM cms_history WHERE undone = 0 ORDER BY id DESC LIMIT 1").fetchone()
    if not row:
        conn.close()
        return {"status": "nothing_to_undo"}
    row = dict(row)
    page = cursor.execute("SELECT id FROM cms_pages WHERE slug = ?", (row['page_slug'],)).fetchone()
    if not page:
        conn.close()
        raise HTTPException(status_code=404, detail="Page not found")
    page_id = page['id']
    conn.close()
    _restore_blocks(page_id, 'cms_draft_blocks', row.get('before_draft'))
    if row.get('before_published') is not None:
        _restore_blocks(page_id, 'cms_blocks', row.get('before_published'))
    conn = sqlite3.connect(database.DB_PATH)
    cursor = conn.cursor()
    cursor.execute("UPDATE cms_history SET undone = 1 WHERE id = ?", (row['id'],))
    conn.commit()
    conn.close()
    log_admin_action('cms', 'undo', 'cms_history', row['id'], f"Отменено действие {row['action']} на странице {row['page_slug']}")
    return {"status": "undone", "history_id": row['id'], "page_slug": row['page_slug']}


@app.get("/api/admin/stats", dependencies=[Depends(verify_admin)])
def get_admin_stats():
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    total_views = cursor.execute("SELECT COUNT(*) FROM page_views").fetchone()[0]
    total_unique = cursor.execute("SELECT COUNT(DISTINCT ip_hash) FROM page_views").fetchone()[0]

    today_prefix = datetime.now().strftime("%d.%m.%Y")
    today_views = cursor.execute("SELECT COUNT(*) FROM page_views WHERE viewed_at LIKE ?", (today_prefix + '%',)).fetchone()[0]
    today_unique = cursor.execute("SELECT COUNT(DISTINCT ip_hash) FROM page_views WHERE viewed_at LIKE ?", (today_prefix + '%',)).fetchone()[0]

    # Главная страница = вход на сайт. Остальные публичные маршруты считаем контентными страницами/статьями.
    home_views = cursor.execute("SELECT COUNT(*) FROM page_views WHERE path = '/' OR path = ''").fetchone()[0]
    home_unique = cursor.execute("SELECT COUNT(DISTINCT ip_hash) FROM page_views WHERE path = '/' OR path = ''").fetchone()[0]
    content_views = cursor.execute("SELECT COUNT(*) FROM page_views WHERE path <> '/' AND path <> ''").fetchone()[0]
    content_unique = cursor.execute("SELECT COUNT(DISTINCT ip_hash) FROM page_views WHERE path <> '/' AND path <> ''").fetchone()[0]

    # Раздел со спарсенными новостями/статьями.
    security_news_views = cursor.execute("SELECT COUNT(*) FROM page_views WHERE path = '/security-news'").fetchone()[0]
    security_news_unique = cursor.execute("SELECT COUNT(DISTINCT ip_hash) FROM page_views WHERE path = '/security-news'").fetchone()[0]

    top_pages = cursor.execute("SELECT path, COUNT(*) as views, COUNT(DISTINCT ip_hash) as visitors FROM page_views GROUP BY path ORDER BY views DESC LIMIT 10").fetchall()
    top_content_pages = cursor.execute("SELECT path, COUNT(*) as views, COUNT(DISTINCT ip_hash) as visitors FROM page_views WHERE path <> '/' AND path <> '' GROUP BY path ORDER BY views DESC LIMIT 10").fetchall()

    article_counts = cursor.execute("SELECT status, COUNT(*) as count FROM articles GROUP BY status").fetchall()
    total_articles = cursor.execute("SELECT COUNT(*) FROM articles").fetchone()[0]
    cms_pages = cursor.execute("SELECT COUNT(*) FROM cms_pages").fetchone()[0]
    cms_blocks = cursor.execute("SELECT COUNT(*) FROM cms_blocks").fetchone()[0]
    draft_blocks = cursor.execute("SELECT COUNT(*) FROM cms_draft_blocks").fetchone()[0]
    recent_logs = cursor.execute("SELECT * FROM admin_logs ORDER BY id DESC LIMIT 8").fetchall()
    conn.close()
    return {
        "views": {
            "total": total_views,
            "today": today_views,
            "unique_total": total_unique,
            "unique_today": today_unique,
            "home_views": home_views,
            "home_unique": home_unique,
            "content_views": content_views,
            "content_unique": content_unique,
            "security_news_views": security_news_views,
            "security_news_unique": security_news_unique,
            "top_pages": _rows_to_dicts(top_pages),
            "top_content_pages": _rows_to_dicts(top_content_pages),
        },
        "articles": {"total": total_articles, "by_status": _rows_to_dicts(article_counts)},
        "cms": {"pages": cms_pages, "published_blocks": cms_blocks, "draft_blocks": draft_blocks},
        "recent_logs": _rows_to_dicts(recent_logs),
    }


def _dump_table(cursor, table):
    rows = cursor.execute(f"SELECT * FROM {table}").fetchall()
    return _rows_to_dicts(rows)


@app.get("/api/admin/export/{kind}", dependencies=[Depends(verify_admin)])
def export_data(kind: str):
    allowed = {
        'articles': ['articles', 'sections'],
        'cms': ['cms_pages', 'cms_blocks', 'cms_draft_blocks', 'cms_history'],
        'all': ['articles', 'sections', 'cms_pages', 'cms_blocks', 'cms_draft_blocks', 'cms_history', 'admin_logs', 'page_views'],
    }
    if kind not in allowed:
        raise HTTPException(status_code=404, detail="Unknown export kind")
    conn = sqlite3.connect(database.DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    payload = {"exported_at": _now(), "kind": kind, "tables": {}}
    for table in allowed[kind]:
        payload['tables'][table] = _dump_table(cursor, table)
    conn.close()
    log_admin_action('system', 'export', 'export', kind, f"Экспорт данных: {kind}")
    resp = JSONResponse(payload)
    resp.headers['Content-Disposition'] = f'attachment; filename="cyberhealth_{kind}_export.json"'
    return resp


@app.post("/api/admin/backup", dependencies=[Depends(verify_admin)])
def create_backup():
    backup_dir = os.path.join(BASE_DIR, 'backups')
    os.makedirs(backup_dir, exist_ok=True)
    filename = 'cyber_security_' + datetime.now().strftime('%Y-%m-%d_%H-%M-%S') + '.db'
    dst = os.path.join(backup_dir, filename)
    shutil.copy2(database.DB_PATH, dst)
    log_admin_action('system', 'backup', 'database', filename, f"Создан backup базы: {filename}")
    return {"status": "created", "file": filename}


@app.get("/api/admin/backups", dependencies=[Depends(verify_admin)])
def list_backups():
    backup_dir = os.path.join(BASE_DIR, 'backups')
    os.makedirs(backup_dir, exist_ok=True)
    files = []
    for name in sorted(os.listdir(backup_dir), reverse=True):
        path = os.path.join(backup_dir, name)
        if os.path.isfile(path) and name.endswith('.db'):
            files.append({"name": name, "size": os.path.getsize(path)})
    return files


# --- Защищённые статические страницы ---
@app.get("/admin")
def admin_page(request: Request):
    if not _is_session_valid(request.cookies.get(SESSION_COOKIE)):
        return RedirectResponse('/login', status_code=302)
    return FileResponse(os.path.join(BASE_DIR, "admin.html"))


# --- Раздача фронтенда (React SPA) ---
from fastapi.staticfiles import StaticFiles

DIST_DIR = os.path.join(BASE_DIR, "..", "dist")
ASSETS_DIR = os.path.join(DIST_DIR, "assets")

if os.path.exists(ASSETS_DIR):
    app.mount("/assets", StaticFiles(directory=ASSETS_DIR), name="assets")
else:
    print("WARNING: dist/assets не найден. Фронтенд не раздается. Выполните 'npm run build' в папке проекта.")

# Catch-all для SPA: отдаём index.html на любой путь, кроме API и admin
@app.get("/{path:path}")
def spa_catchall(path: str):
    if path.startswith("api/") or path == "admin" or path == "favicon.ico":
        raise HTTPException(status_code=404, detail="Not found")
    index_file = os.path.join(DIST_DIR, "index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file)
    return Response(
        content="<h1>Фронтенд не собран</h1><p>Выполните 'npm run build' в папке проекта, затем перезапустите сервер.</p>",
        media_type="text/html",
        status_code=200
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
