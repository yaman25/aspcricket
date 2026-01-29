// import { Sequelize } from 'sequelize'; // Import from 'sequelize' package, not your config file

// const sequelize = new Sequelize(
//     process.env.DB_NAME,
//     process.env.DB_USER,
//     process.env.DB_PASSWORD,
//     {
//         host: process.env.DB_HOST,
//         dialect: 'mysql',
//         logging: false,
//         pool: {
//             max: 5,
//             min: 0,
//             acquire: 30000,
//             idle: 10000
//         }
//     }
// );

// const connectDB = async () => {
//     try {
//         await sequelize.authenticate();
//         console.log('MySQL Database Connected Successfully');
//     } catch (error) {
//         console.error('Unable to connect to database:', error);
//         process.exit(1);
//     }
// };

// export { sequelize, connectDB };

import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT || 3306,
        dialect: 'mysql',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
        
        // Connection pool configuration (optimized for free tier)
        pool: {
            max: 5,          // Maximum connections
            min: 0,          // Minimum connections
            acquire: 30000,  // Max time to get connection (30s)
            idle: 10000      // Max idle time before releasing (10s)
        },
        
        // Retry configuration for unstable connections
        retry: {
            max: 3,          // Retry 3 times
            timeout: 3000    // 3 seconds between retries
        },
        
        // Security and timezone
        dialectOptions: {
            connectTimeout: 60000,  // 60 seconds connection timeout
            // Uncomment if using SSL (some hosts require it)
            // ssl: {
            //     require: true,
            //     rejectUnauthorized: false
            // }
        },
        
        timezone: '+05:30' // Indian Standard Time (adjust as needed)
    }
);

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ MySQL Database Connected Successfully');
        console.log(`📍 Database: ${process.env.DB_NAME}`);
        console.log(`🌐 Host: ${process.env.DB_HOST}`);
        
        // Sync models (optional - be careful in production)
        // await sequelize.sync({ alter: false }); // Use { alter: true } only in development
        
    } catch (error) {
        console.error('❌ Unable to connect to database:');
        console.error('Error Details:', error.message);
        
        // Don't exit in production, let Render handle restart
        if (process.env.NODE_ENV !== 'production') {
            process.exit(1);
        } else {
            console.log('⚠️  Running without database connection - some features may not work');
        }
    }
};

// Handle connection errors after initial connection
sequelize.addHook('afterConnect', (connection) => {
    console.log('🔌 New database connection established');
});

// Graceful shutdown
process.on('SIGTERM', async () => {
    console.log('⚠️  SIGTERM received, closing database connections...');
    await sequelize.close();
    console.log('✅ Database connections closed');
});

export { sequelize, connectDB };