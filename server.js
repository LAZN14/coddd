const express = require('express');
const cors = require('cors');
const path = require('path');
const { connectDatabase } = require('./backend/config/database');
const { initContacts } = require('./scripts/init-contacts');
const { initProjects } = require('./scripts/init-projects');
const { initUsers } = require('./scripts/init-users');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Отключаем кэширование для разработки
app.use((req, res, next) => {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    next();
});

// Статические файлы
app.use(express.static('.'));
// Раздача загруженных файлов
const uploadsPath = path.join(__dirname, 'uploads');
app.use('/uploads', express.static(uploadsPath));

// API Routes (пока заглушки)
app.use('/api/auth', require('./backend/routes/auth'));
app.use('/api/fines', require('./backend/routes/fines'));
app.use('/api/evacuations', require('./backend/routes/evacuations'));
app.use('/api/traffic-lights', require('./backend/routes/trafficLights'));
app.use('/api/accidents', require('./backend/routes/accidents'));
app.use('/api/news', require('./backend/routes/news'));
app.use('/api/documents', require('./backend/routes/documents'));
app.use('/api/projects', require('./backend/routes/projects'));
app.use('/api/transport', require('./backend/routes/transport'));
app.use('/api/services', require('./backend/routes/services'));
app.use('/api/orders', require('./backend/routes/orders'));
app.use('/api/vacancies', require('./backend/routes/vacancies'));
app.use('/api/contacts', require('./backend/routes/contacts'));
app.use('/api/search', require('./backend/routes/search'));

// Новые маршруты для аналитики и маршрутов
app.use('/api/fines-analytics', require('./backend/routes/finesAnalytics'));
app.use('/api/evacuation-analytics', require('./backend/routes/evacuationAnalytics'));
app.use('/api/evacuation-routes', require('./backend/routes/evacuationRoutes'));

// Healthcheck endpoint для Railway
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Главная страница
app.get('/', (req, res) => {
  try {
    res.sendFile(path.join(__dirname, 'index.html'));
  } catch (error) {
    console.error('Ошибка загрузки главной страницы:', error);
    // Fallback response
    res.status(200).json({ 
      message: 'ЦОДД Смоленской области - Сервер работает!',
      status: 'OK',
      timestamp: new Date().toISOString()
    });
  }
});

// Обработка ошибок
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Что-то пошло не так!' });
});

// 404 обработчик
app.use((req, res) => {
  res.status(404).json({ error: 'Страница не найдена' });
});

// Запуск сервера
async function startServer() {
  try {
    // Подключаемся к базе данных
    await connectDatabase();
    
    // ПРИНУДИТЕЛЬНО пересоздаем ВСЕ таблицы
    console.log('🔄 ПРИНУДИТЕЛЬНОЕ пересоздание базы данных...');
    const { sequelize } = require('./backend/models');
    await sequelize.sync({ force: true });
    console.log('✅ ВСЕ таблицы пересозданы с правильной схемой');
    
    // Инициализируем ВСЕ данные
    console.log('🔄 Инициализация всех данных...');
    await initContacts();
    await initProjects();
    await initUsers();
    console.log('✅ Все данные инициализированы');
    
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Сервер запущен на порту ${PORT}`);
      console.log(`📱 Откройте http://localhost:${PORT} в браузере`);
      console.log(`🗄️ База данных: database.sqlite`);
      console.log(`🌐 Railway URL: ${process.env.RAILWAY_PUBLIC_DOMAIN || 'Not set'}`);
    });
  } catch (error) {
    console.error('❌ Ошибка запуска сервера:', error);
    process.exit(1);
  }
}

startServer();


