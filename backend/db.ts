import 'dotenv/config';
import pg from 'pg';
if(!process.env.DATABASE_URL)throw new Error('Set DATABASE_URL in .env first');
export const pool=new pg.Pool({connectionString:process.env.DATABASE_URL,connectionTimeoutMillis:5000});

pool.on("error", err=>console.error("Idle database connection error:",err.message));
