const db = require("../../connection/db");
const mysqldump = require('mysqldump');
const fs = require('fs');
const path = require('path');
const os = require('os');
const archiver = require('archiver');
const config = require("../../config/config");


const Backup = async (req, res) => {
    try {
        const sqlDump = await mysqldump({
            connection: {
                host: config.DB_HOST,
                user: config.DB_USER,
                password: config.DB_PASSWORD,
                database: config.DB_NAME
            },
            dumpToFile: null, // Direct response
        });

        res.setHeader('Content-Disposition', 'attachment; filename=ajvamotors_ajva.sql');
        res.setHeader('Content-Type', 'application/sql');
        res.send(sqlDump.dump.schema + sqlDump.dump.data);
    } catch (error) {
        console.error("Backup Error:", error);
        res.status(500).json({ message: "Backup failed" });
    }
};

const BackupUploads = async (req, res) => {
    try {
        const date = new Date().toISOString().split("T")[0];
        const uploadsDir = path.resolve(__dirname, config.BACKUP_UPLOAD_PATH);

        if (!fs.existsSync(uploadsDir)) {
            return res.status(404).json({ message: "Uploads folder not found." });
        }

        const zipFileName = `uploads_backup_${date}.zip`;
        const tempPath = path.join(os.tmpdir(), zipFileName);
        const output = fs.createWriteStream(tempPath);
        const archive = archiver('zip', { zlib: { level: 9 } });

        output.on('close', () => {
            res.setHeader('Content-Disposition', `attachment; filename = ${zipFileName}`);
            res.setHeader('Content-Type', 'application/zip');

            const readStream = fs.createReadStream(tempPath);
            readStream.pipe(res);

            readStream.on('close', () => {
                fs.unlinkSync(tempPath); // delete temp file after sending
            });
        });

        archive.on('error', (err) => {
            console.error("ZIP Archive Error:", err.message);
            res.status(500).json({ message: "Uploads backup failed", error: err.message });
        });

        archive.pipe(output);
        archive.directory(uploadsDir, false);
        archive.finalize();

    } catch (error) {
        console.error("Uploads ZIP Backup Error:", error.message);
        res.status(500).json({ message: "Uploads backup failed", error: error.message });
    }
};


module.exports = { Backup, BackupUploads };
