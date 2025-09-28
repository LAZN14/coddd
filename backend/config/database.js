const { Sequelize } = require('sequelize');
const path = require('path');

// Создаем экземпляр Sequelize для SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DATABASE_URL || path.join(__dirname, '../../database.sqlite'),
  logging: process.env.NODE_ENV === 'development', // Логи только в разработке
  define: {
    timestamps: true, // Автоматически добавляем createdAt и updatedAt
    underscored: true, // Используем snake_case для полей
  },
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
});

// Функция для подключения к БД
async function connectDatabase() {
  try {
    await sequelize.authenticate();
    console.log('✅ Подключение к базе данных установлено успешно');
    
    // Синхронизируем модели с БД только если таблицы не существуют
    await sequelize.sync({ alter: false });
    console.log('✅ Модели синхронизированы с базой данных');
    
    return sequelize;
  } catch (error) {
    console.error('❌ Ошибка подключения к базе данных:', error);
    throw error;
  }
}

module.exports = {
  sequelize,
  connectDatabase
};
