require('dotenv').config();

module.exports = {
    API_KEY: process.env.API_KEY,
    JWT_SECRET: process.env.JWT_SECRET,
    ABSOLUTE_UPLOAD_PATH: process.env.ABSOLUTE_UPLOAD_PATH,
    BACKUP_UPLOAD_PATH: process.env.BACKUP_UPLOAD_PATH,
    DB_HOST: process.env.DB_HOST,
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_NAME: process.env.DB_NAME
};