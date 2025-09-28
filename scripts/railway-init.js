const fs = require('fs');
const path = require('path');
const { connectDatabase } = require('../backend/config/database');
const { initContacts } = require('./init-contacts');
const { initProjects } = require('./init-projects');
const { initUsers } = require('./init-users');

async function railwayInit() {
  try {
    console.log('🚀 Инициализация для Railway...');
    
    // Создаем папку uploads если её нет
    const uploadsDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
      console.log('✅ Папка uploads создана');
    }
    
    // Подключаемся к базе данных
    await connectDatabase();
    
    // Синхронизируем модели
    const { sequelize } = require('../backend/models');
    await sequelize.sync({ force: false });
    console.log('✅ Модели синхронизированы');
    
    // Инициализируем данные
    await initContacts();
    await initProjects();
    await initUsers();
    
    console.log('✅ Инициализация завершена успешно');
    process.exit(0);
  } catch (error) {
    console.error('❌ Ошибка инициализации:', error);
    process.exit(1);
  }
}

railwayInit();
