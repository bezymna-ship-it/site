# Portfolio — GitHub Pages

Статический сайт: открывается с любого хостинга, без сборки.

```
index.html      страница (не трогать)
site.css        стили
site.js         движок: сетка, кейсы, шоурил, живые анимации
media.js        ВЕСЬ КОНТЕНТ: имя, ссылки, шоурил, проекты — правится только он
fonts/          Schibsted Grotesk (свои файлы, без Google Fonts)
assets/         видео и картинки
tools/make-media.sh   сжатие видео и картинок (ffmpeg)
.nojekyll       чтобы GitHub отдавал файлы как есть
```

Страницы переключаются по адресу: `/#flower`, `/#studies`, `/#reel`.

## 1. Медиа

```
tools/make-media.sh reel  masters/reel.mov            # assets/reel-1280|1920|2560.mp4 + reel-poster.webp
tools/make-media.sh video masters/flower.mov flower   # assets/flower.mp4 (6 с, без звука) + flower.webp
tools/make-media.sh image masters/still.png flower-01 # assets/flower-01.webp + -960 + -480
```

Потом в `media.js` вписать пути: `cover:"assets/flower.mp4", poster:"assets/flower.webp"`, `stills:["assets/flower-01.webp", ...]`,
в `reel.sources` — `assets/reel-1280.mp4` и т. д.

Ограничения GitHub: файл до 100 МБ, сайт до 1 ГБ. Git LFS не использовать — Pages такие файлы не отдаёт.
Ориентир по весу: шоурил 20 с — 1–10 МБ на версию, обложка — 0.5–2 МБ, картинка — до 300 КБ.

## 2. Публикация

1. На github.com создать **публичный** репозиторий (например `motion-portfolio`).
2. Залить в корень репозитория содержимое этой папки (`index.html` должен лежать в корне).
3. Settings → Pages → Source: **Deploy from a branch**, Branch: `main`, папка `/ (root)` → Save.
4. Через 1–2 минуты сайт на `https://<логин>.github.io/<репозиторий>/`.

Обновление: заменить файлы и закоммитить — сайт обновится сам. Чтобы браузеры не держали старое, поднять `?v=5` в `index.html`.

## 3. Свой домен

1. Купить домен (`.com`, `.studio`).
2. В DNS у регистратора:
   - `A` для `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` для `www` → `<логин>.github.io`
3. Settings → Pages → Custom domain → ввести домен → Save (GitHub сам создаст файл `CNAME`).
4. Когда проверка пройдёт — включить **Enforce HTTPS**.

## 4. Проверка

- Открыть сайт с телефона на мобильном интернете и через VPN из другой страны.
- На iPhone проверить, что видео играет.
