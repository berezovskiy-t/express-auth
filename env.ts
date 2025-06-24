import {z} from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
    // General
    NODE_ENV:           z.enum(['development', 'testing', 'production']).default('development'),
    PORT:               z.coerce.number().int().positive(),

    // Postgres
    DB_HOST:            z.string().nonempty(),
    DB_PORT:            z.coerce.number().int().positive(),
    DB_USER:            z.string().nonempty(),
    DB_PASSWORD:        z.string().nonempty(),
    DB_NAME:            z.string().nonempty(),

    // JWT
    JWT_ACCESS_SECRET:  z.string().nonempty(),
    JWT_REFRESH_SECRET: z.string().nonempty(),

    // SMTP
    SMTP_HOST:          z.string().nonempty(),
    SMTP_PORT:          z.coerce.number().int().positive(),
    SMTP_USER:          z.string().nonempty(),
    SMTP_PASS:          z.string().nonempty(),

    // URL
    API_URL:            z.string().url(),
    CLIENT_URL:         z.string().url(),
});

export const env = envSchema.parse(process.env);


export type Environment = z.infer<typeof envSchema>;
