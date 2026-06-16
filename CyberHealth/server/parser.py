import os
import database
from playwright.sync_api import sync_playwright
from datetime import datetime

ARCHIVE_FOLDER = 'articles_archive'

def universal_parser(url):
    if not os.path.exists(ARCHIVE_FOLDER):
        os.makedirs(ARCHIVE_FOLDER)

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            page.goto(url, wait_until="domcontentloaded", timeout=60000)
            page.wait_for_timeout(2000)

            # Очистка страницы от технических элементов
            page.evaluate("""() => {
                const trash = ['script', 'style', 'iframe', 'footer', 'nav', 'aside', '.ads'];
                trash.forEach(s => document.querySelectorAll(s).forEach(el => el.remove()));
            }""")

            title = page.title().split(' — ')[0].split(' | ')[0].strip()
            h1 = page.locator("h1").first
            if h1.count() > 0: title = h1.inner_text().strip()

            sections = []
            headers = page.locator("h2, h3").all()

            for h in headers:
                h_text = h.inner_text().strip()
                if len(h_text) < 5: continue
                details = page.evaluate("""(hText) => {
                    let res = "";
                    let els = Array.from(document.querySelectorAll('h2, h3'));
                    let el = els.find(x => x.textContent.trim().includes(hText.trim()));
                    if (!el) return "";
                    let next = el.nextElementSibling;
                    let count = 0;
                    while (next && !['H2', 'H3', 'H1'].includes(next.tagName) && count < 6) {
                        if (next.innerText.trim().length > 10) res += next.innerText.trim() + "\\n\\n";
                        next = next.nextElementSibling;
                        count++;
                    }
                    return res.trim();
                }""", h_text)
                
                if len(details) > 80:
                    sections.append({"subtitle": h_text, "details": details})

            data = {
                "title": title, "image": "https://via.placeholder.com/800x400?text=Security+News", 
                "url": url, "sections": sections, 
                "updated": datetime.now().strftime("%d.%m.%Y %H:%M")
            }

            # Сохранение в текстовый архив
            safe_name = "".join([c for c in title if c.isalnum() or c==' ']).strip()[:50]
            with open(os.path.join(ARCHIVE_FOLDER, f"{safe_name}.txt"), 'w', encoding='utf-8') as f:
                f.write(f"TITLE: {title}\nURL: {url}\n\n")
                for s in sections:
                    f.write(f"--- {s['subtitle']} ---\n{s['details']}\n\n")

            return data
        except Exception as e:
            print(f"Ошибка при парсинге {url}: {e}")
            return None
        finally:
            browser.close()

if __name__ == "__main__":
    database.init_db()
    urls = [
        "https://www.reg.ru/blog/black-black-friday-kak-ne-popast-na-sajt-poddelku/",
        "https://www.securitylab.ru/analytics/538889.php"
    ]
    for i, link in enumerate(urls):
        res = universal_parser(link)
        if res:
            res['status'] = 'approved' if i == 0 else 'pending'
            database.save_article(res)
            print(f"Готово: {res['title']}")