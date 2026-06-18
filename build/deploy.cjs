// deploy.js — upload /dist to HostPapa via FTP using basic-ftp
//
// Requires FTP_USER and FTP_PASS set in .env or as environment variables.
// Usage:
//   node scripts/deploy.js
//   npm run deploy

const path = require('path');
const ftp = require('basic-ftp');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const HOST = 'ftp.monis.me.uk';
const REMOTE_PATH = '/';
const LOCAL_DIR = path.join(__dirname, '../dist');

const { FTP_USER, FTP_PASS } = process.env;

if (!FTP_USER || !FTP_PASS) {
    console.error('FTP_USER and FTP_PASS must be set in .env or as environment variables.');
    process.exit(1);
}

async function deploy() {
    const client = new ftp.Client();
    client.ftp.verbose = false;

    try {
        console.log(`Opening Client ${ FTP_USER }@${ HOST }`);
        await client.access({
            host: HOST,
            user: FTP_USER,
            password: FTP_PASS,
            secure: false,
        });

        console.log(`Uploading dist/ → ftp://${HOST}${REMOTE_PATH} ...`);

        await client.ensureDir(REMOTE_PATH);
        await client.clearWorkingDir();
        await client.uploadFromDir(LOCAL_DIR);

        console.log('Deploy complete.');
    } catch (err) {
        console.error('Deploy failed:', err.message);
        process.exit(1);
    } finally {
        client.close();
    }
}

deploy();
