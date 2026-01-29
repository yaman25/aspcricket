// // // import express from "express";
// // // import cors from "cors";
// // // import 'dotenv/config';
// // // import cookieParser from "cookie-parser";
// // // import connectDB from './config/mongodb.js'
// // // import authRouter from './routes/authRoutes.js'
// // // import userRouter from "./routes/userRoutes.js";


// // // const app = express();
// // // const port = process.env.PORT|| 4000
// // // connectDB();

// // // const allowedOrigins = process.env.NODE_ENV === 'production' 
// // //     ? ['https://aspcricket.com', 'https://www.aspcricket.com']
// // //     : ['http://localhost:5173'];

// // // app.use(express.json());
// // // app.use(cookieParser());
// // // app.use(cors({origin: allowedOrigins, credentials: true}));

// // // app.get('/', (req, res)=> res.send("Working Properly"));
// // // app.use('/api/auth', authRouter);
// // // app.use('/api/user', userRouter);

// // // app.listen(port, ()=> console.log(`server started on port: ${port}`));


// // import express from "express";
// // import cors from "cors";
// // import 'dotenv/config';
// // import cookieParser from "cookie-parser";
// // // REMOVE THIS: import connectDB from './config/mongodb.js'
// // import { connectDB } from './config/mysql.js'; // ADD THIS
// // import authRouter from './routes/authRoutes.js'
// // import userRouter from "./routes/userRoutes.js";

// // const app = express();
// // const port = process.env.PORT || 4000;
// // connectDB();

// // const allowedOrigins = process.env.NODE_ENV === 'production' 
// //     ? ['https://aspcricket.com', 'https://www.aspcricket.com']
// //     : ['http://localhost:5173'];

// // app.use(express.json());
// // app.use(cookieParser());
// // app.use(cors({origin: allowedOrigins, credentials: true}));

// // app.get('/', (req, res)=> res.send("Working Properly"));
// // app.use('/api/auth', authRouter);
// // app.use('/api/user', userRouter);

// // app.listen(port, ()=> console.log(`Server started on port: ${port}`));


// import express from "express";
// import cors from "cors";
// import 'dotenv/config';
// import cookieParser from "cookie-parser";
// import { connectDB } from './config/mysql.js';
// import authRouter from './routes/authRoutes.js';
// import userRouter from "./routes/userRoutes.js";


// const app = express();
// const port = process.env.PORT || 4000;
// connectDB();

// const allowedOrigins = ['http://localhost:5173']

// app.use(express.json());
// app.use(cookieParser());
// app.use(cors({origin: allowedOrigins, credentials: true}));

// app.get('/', (req, res)=> res.send("Working Properly"));
// app.use('/api/auth', authRouter);
// app.use('/api/user', userRouter);

// app.listen(port, ()=> console.log(`Server started on port: ${port}`));


import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import { connectDB } from './config/mysql.js';
import authRouter from './routes/authRoutes.js';
import userRouter from "./routes/userRoutes.js";

const app = express();
const port = process.env.PORT || 4000;

// Connect to MySQL database
connectDB();

// CORS Configuration - Updated for production
const allowedOrigins = process.env.NODE_ENV === 'production' 
    ? [
        'https://aspcricket.com', 
        'https://www.aspcricket.com',
        process.env.FRONTEND_URL // Your Hostinger frontend URL
      ].filter(Boolean) // Remove undefined values
    : ['http://localhost:5173', 'http://localhost:3000'];

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: function(origin, callback) {
        // Allow requests with no origin (like mobile apps, Postman, etc.)
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.indexOf(origin) === -1) {
            const msg = 'The CORS policy for this site does not allow access from the specified origin.';
            return callback(new Error(msg), false);
        }
        return callback(null, true);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Routes
app.get('/', (req, res) => res.send("ASP Cricket Backend API is Running"));
app.get('/health', (req, res) => res.json({ status: 'healthy', timestamp: new Date() }));
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        success: false, 
        message: process.env.NODE_ENV === 'production' 
            ? 'Internal server error' 
            : err.message 
    });
});

// Start server
app.listen(port, '0.0.0.0', () => {
    console.log(`✅ Server started on port: ${port}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
    console.log(`🔗 CORS enabled for: ${allowedOrigins.join(', ')}`);
});