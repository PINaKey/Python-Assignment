const { execSync } = require('child_process');
const fs = require('fs');
const os = require('os');

const SERVICES = ['httpd', 'rabbitMQ', 'postgreSQL'];

function checkService(serviceName) {
    try {
        // We use stdio: ['pipe', 'pipe', 'ignore'] to suppress stderr output from showing in console
        const stdout = execSync(`systemctl is-active ${serviceName}`, {
            encoding: 'utf-8',
            stdio: ['pipe', 'pipe', 'ignore'],
        });
        return stdout.trim() === 'active' ? 'UP' : 'DOWN';
    } catch (error) {
        return 'DOWN';
    }
}

async function main() {
    const hostName = os.hostname();

    const statuses = {};
    for (const service of SERVICES) {
        statuses[service] = checkService(service);
    }

    let appStatus = 'UP';
    if (Object.values(statuses).includes('DOWN')) {
        appStatus = 'DOWN';
    }

    for (const service of SERVICES) {
        const status = statuses[service];
        const now = new Date();

        const payload = {
            application_name: 'rbcapp1',
            application_status: appStatus,
            service_name: service,
            service_status: status,
            host_name: hostName,
            timestamp: now.toISOString(),
        };

        const filename = `${service}-status-${now.toISOString()}.json`;

        fs.writeFileSync(filename, JSON.stringify(payload, null, 3), 'utf-8');
    }
}

main();
