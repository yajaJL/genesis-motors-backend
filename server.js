require('dotenv').config();
const app = require('./src/app');
const { sequelize } = require('./src/models');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión a la base de datos establecida.');
    
    // En producción, no usar force ni alter
    if (process.env.NODE_ENV === 'production') {
      console.log('📦 Modo producción - Tablas existentes');
    } else {
      await sequelize.sync({ alter: true });
      console.log('✅ Modelos sincronizados.');
    }

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar:', error);
    process.exit(1);
  }
}

startServer();