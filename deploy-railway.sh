#!/bin/bash

echo "🚀 Подготовка к деплою на Railway..."

# Проверяем, что мы в git репозитории
if [ ! -d ".git" ]; then
    echo "❌ Это не git репозиторий. Инициализируем git..."
    git init
    git remote add origin https://github.com/LAZN14/coddd.git
fi

# Добавляем все файлы
echo "📁 Добавляем файлы в git..."
git add .

# Коммитим изменения
echo "💾 Создаем коммит..."
git commit -m "Настройка для Railway деплоя $(date)"

# Пушим в GitHub
echo "⬆️ Отправляем в GitHub..."
git push origin main

echo "✅ Готово! Теперь можно деплоить на Railway:"
echo "1. Перейди на https://railway.app"
echo "2. Создай новый проект"
echo "3. Подключи GitHub репозиторий LAZN14/coddd"
echo "4. Настрой переменные окружения (см. RAILWAY_DEPLOY.md)"
echo "5. Деплой запустится автоматически!"
