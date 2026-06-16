import sqlite3
import os
from datetime import datetime

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, 'cyber_security.db')

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # --- Таблицы парсера ---
    cursor.execute('''CREATE TABLE IF NOT EXISTS articles
                      (id INTEGER PRIMARY KEY AUTOINCREMENT,
                       title TEXT, image TEXT, url TEXT, updated TEXT,
                       status TEXT DEFAULT 'pending')''')
    cursor.execute('''CREATE TABLE IF NOT EXISTS sections
                      (id INTEGER PRIMARY KEY AUTOINCREMENT,
                       article_id INTEGER, subtitle TEXT, details TEXT,
                       FOREIGN KEY(article_id) REFERENCES articles(id))''')

    # --- Таблицы CMS ---
    cursor.execute('''CREATE TABLE IF NOT EXISTS cms_pages
                      (id INTEGER PRIMARY KEY AUTOINCREMENT,
                       slug TEXT UNIQUE NOT NULL,
                       title TEXT,
                       description TEXT,
                       is_editable INTEGER DEFAULT 1,
                       source_file TEXT)''')

    cursor.execute('''CREATE TABLE IF NOT EXISTS cms_blocks
                      (id INTEGER PRIMARY KEY AUTOINCREMENT,
                       page_id INTEGER NOT NULL,
                       block_key TEXT,
                       title TEXT,
                       content TEXT,
                       block_type TEXT DEFAULT 'text',
                       sort_order INTEGER DEFAULT 0,
                       source_article_id INTEGER,
                       source_section_id INTEGER,
                       updated TEXT,
                       FOREIGN KEY(page_id) REFERENCES cms_pages(id),
                       FOREIGN KEY(source_article_id) REFERENCES articles(id))''')

    # --- Черновики CMS: редактируются в админке, публикуются вручную ---
    cursor.execute('''CREATE TABLE IF NOT EXISTS cms_draft_blocks
                      (id INTEGER PRIMARY KEY AUTOINCREMENT,
                       page_id INTEGER NOT NULL,
                       block_key TEXT,
                       title TEXT,
                       content TEXT,
                       block_type TEXT DEFAULT 'text',
                       sort_order INTEGER DEFAULT 0,
                       source_article_id INTEGER,
                       source_section_id INTEGER,
                       updated TEXT,
                       FOREIGN KEY(page_id) REFERENCES cms_pages(id),
                       FOREIGN KEY(source_article_id) REFERENCES articles(id))''')

    # --- История изменений CMS для отката ---
    cursor.execute('''CREATE TABLE IF NOT EXISTS cms_history
                      (id INTEGER PRIMARY KEY AUTOINCREMENT,
                       page_slug TEXT,
                       action TEXT,
                       before_draft TEXT,
                       after_draft TEXT,
                       before_published TEXT,
                       after_published TEXT,
                       undone INTEGER DEFAULT 0,
                       created_at TEXT)''')

    # --- Логи действий администратора ---
    cursor.execute('''CREATE TABLE IF NOT EXISTS admin_logs
                      (id INTEGER PRIMARY KEY AUTOINCREMENT,
                       category TEXT,
                       action TEXT,
                       entity_type TEXT,
                       entity_id TEXT,
                       message TEXT,
                       details TEXT,
                       created_at TEXT)''')

    # --- Статистика просмотров публичных страниц ---
    cursor.execute('''CREATE TABLE IF NOT EXISTS page_views
                      (id INTEGER PRIMARY KEY AUTOINCREMENT,
                       path TEXT,
                       ip_hash TEXT,
                       user_agent TEXT,
                       viewed_at TEXT)''')

    conn.commit()

    # --- Добавляем колонки если старая база ---
    cursor.execute("PRAGMA table_info(cms_pages)")
    columns = [c[1] for c in cursor.fetchall()]
    if 'is_editable' not in columns:
        cursor.execute("ALTER TABLE cms_pages ADD COLUMN is_editable INTEGER DEFAULT 1")
        conn.commit()
    if 'source_file' not in columns:
        cursor.execute("ALTER TABLE cms_pages ADD COLUMN source_file TEXT")
        conn.commit()

    # --- Сидим страницы если пусто ---
    cursor.execute("SELECT COUNT(*) FROM cms_pages")
    if cursor.fetchone()[0] == 0:
        pages = [
            ("home", "Главная", "Главная страница CyberHealth", 1, "Home.tsx"),
            ("phishing", "Фишинг и социальная инженерия", "", 1, "Phishing.tsx"),
            ("deepfakes", "Дипфейки и поддельный голос", "", 1, "Deepfakes.tsx"),
            ("qr-phishing", "QR-фишинг", "", 1, "QRPhishing.tsx"),
            ("stealers", "Стиллеры (программы-воры)", "", 1, "Stealers.tsx"),
            ("passwords", "Слабые пароли и отсутствие 2FA", "", 1, "Passwords.tsx"),
            ("data-exposure", "Что о вас знают мошенники", "", 1, "DataExposure.tsx"),
            ("device-security", "Защита данных при продаже устройства", "", 1, "DeviceSecurity.tsx"),
            ("malicious-links", "Вредоносные ссылки, файлы, боты", "", 1, "MaliciousLinks.tsx"),
            ("session-theft", "Кража сессий и Passkeys", "", 1, "SessionTheft.tsx"),
            ("screen-sharing", "Атака через демонстрацию экрана", "", 1, "ScreenSharing.tsx"),
            ("fake-extensions", "Поддельные расширения браузера", "", 1, "FakeExtensions.tsx"),
            ("money-theft", "Финансы: как крадут деньги", "", 1, "MoneyTheft.tsx"),
            ("droppers", "Дропперство", "", 1, "Droppers.tsx"),
            # Блок "Как защититься" — не редактируемые в CMS
            ("quick-guide", "Инструкция за 5 минут", "", 0, "QuickGuide.tsx"),
            ("telegram-checklist", "Чек-лист Telegram", "", 0, "TelegramChecklist.tsx"),
            ("vk-checklist", "Чек-лист ВКонтакте", "", 0, "VKChecklist.tsx"),
            ("ok-checklist", "Чек-лист Одноклассники", "", 0, "OKChecklist.tsx"),
            ("mail-checklist", "Чек-лист Почта Mail.ru", "", 0, "MailChecklist.tsx"),
            ("gosuslugi-checklist", "Чек-лист Госуслуги", "", 0, "GosuslugiChecklist.tsx"),
            ("whatsapp-checklist", "Чек-лист WhatsApp", "", 0, "WhatsAppChecklist.tsx"),
            ("hacked-account", "Что делать, если аккаунт взломали", "", 0, "HackedAccount.tsx"),
            ("resources", "Полезные ресурсы", "", 0, "Resources.tsx"),
            ("glossary", "Словарь", "", 0, "Glossary.tsx"),
            ("security-news", "Новости безопасности", "Парсер новостей", 1, "SecurityNews.tsx"),
        ]
        cursor.executemany(
            "INSERT INTO cms_pages (slug, title, description, is_editable, source_file) VALUES (?, ?, ?, ?, ?)",
            pages
        )
        conn.commit()

    conn.close()


# --- Функции парсера ---

def save_article(data):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    status = data.get('status', 'pending')
    cursor.execute('''INSERT INTO articles (title, image, url, updated, status)
                      VALUES (?, ?, ?, ?, ?)''',
                   (data['title'], data['image'], data['url'], data['updated'], status))
    article_id = cursor.lastrowid

    for sec in data['sections']:
        cursor.execute('INSERT INTO sections (article_id, subtitle, details) VALUES (?, ?, ?)',
                       (article_id, sec['subtitle'], sec['details']))

    conn.commit()
    conn.close()
    return article_id

def delete_article(article_id):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("DELETE FROM sections WHERE article_id = ?", (article_id,))
    cursor.execute("DELETE FROM articles WHERE id = ?", (article_id,))
    conn.commit()
    conn.close()

def create_manual_article():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    now = datetime.now().strftime("%d.%m.%Y %H:%M")
    cursor.execute('''INSERT INTO articles (title, image, url, updated, status)
                      VALUES (?, ?, ?, ?, ?)''',
                   ("Новая пустая статья", "https://via.placeholder.com/800x400?text=Manual+Post", "manual", now, "draft"))
    new_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return new_id


# --- Функции CMS ---

def get_cms_pages():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    rows = cursor.execute("SELECT * FROM cms_pages WHERE is_editable = 1 ORDER BY id").fetchall()
    conn.close()
    return [dict(r) for r in rows]

def get_page_blocks(slug):
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    page = cursor.execute("SELECT * FROM cms_pages WHERE slug = ?", (slug,)).fetchone()
    if not page:
        conn.close()
        return None
    page = dict(page)
    blocks = cursor.execute(
        "SELECT * FROM cms_blocks WHERE page_id = ? ORDER BY sort_order",
        (page['id'],)
    ).fetchall()
    page['blocks'] = [dict(b) for b in blocks]
    conn.close()
    return page

def create_block(page_id, title, content, block_type='text', sort_order=0,
                 source_article_id=None, source_section_id=None):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    now = datetime.now().strftime("%d.%m.%Y %H:%M")
    cursor.execute('''INSERT INTO cms_blocks
        (page_id, title, content, block_type, sort_order, source_article_id, source_section_id, updated)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)''',
        (page_id, title, content, block_type, sort_order, source_article_id, source_section_id, now))
    new_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return new_id

def update_block(block_id, title, content, block_type=None):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    now = datetime.now().strftime("%d.%m.%Y %H:%M")
    if block_type:
        cursor.execute(
            "UPDATE cms_blocks SET title = ?, content = ?, block_type = ?, updated = ? WHERE id = ?",
            (title, content, block_type, now, block_id)
        )
    else:
        cursor.execute(
            "UPDATE cms_blocks SET title = ?, content = ?, updated = ? WHERE id = ?",
            (title, content, now, block_id)
        )
    conn.commit()
    conn.close()

def delete_block(block_id):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("DELETE FROM cms_blocks WHERE id = ?", (block_id,))
    conn.commit()
    conn.close()

def reorder_blocks(page_id, block_ids):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    for idx, bid in enumerate(block_ids):
        cursor.execute(
            "UPDATE cms_blocks SET sort_order = ? WHERE id = ? AND page_id = ?",
            (idx, bid, page_id)
        )
    conn.commit()
    conn.close()
