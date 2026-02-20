// URL вебхука Discord
const WEBHOOK_URL = 'https://discord.com/api/webhooks/1459495544337469652/SyvDUpuXi7NziSY5lvBDgpnkvSlNeAodLJddP0zlomGAsd1bRoqewoiev2-ADEv9Xkd0';

// Функция для получения IP-адреса через сторонние сервисы
async function getIP() {
    const services = [
        'https://api.ipify.org',
        'https://ident.me',
        'https://ipecho.net/plain'
    ];

    for (const service of services) {
        try {
            const response = await fetch(service);
            if (response.ok) {
                const ip = await response.text();
                return ip.trim();
            }
        } catch (error) {
            console.warn(`Не удалось получить IP от ${service}:`, error);
        }
    }

    throw new Error('Не удалось определить IP-адрес');
}

// Функция отправки данных на вебхук Discord
async function sendToWebhook(ip) {
    const payload = {
        content: `🔎 Обнаружен новый IP-адрес:\n\`\`\`${ip}\`\`\``,
        username: 'IP Tracker',
        avatar_url: 'https://cdn.icon-icons.com/icons2/2413/PNG/512/ip_address_icon_146850.png'
    };

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`Ошибка вебхука: ${response.status}`);
        }

        return true;
    } catch (error) {
        console.error('Ошибка отправки на вебхук:', error);
        throw error;
    }
}

// Основная функция
async function init() {
    const ipDisplay = document.getElementById('ipAddress');
    const statusDisplay = document.getElementById('status');

    try {
        // Получаем IP-адрес
        const ip = await getIP();
        ipDisplay.textContent = ip;

        // Отправляем на вебхук
        await sendToWebhook(ip);

        // Показываем статус успеха
        statusDisplay.textContent = 'IP-адрес успешно отправлен на вебхук!';
        statusDisplay.className = 'status success';
    } catch (error) {
        ipDisplay.textContent = 'Ошибка получения IP';
        statusDisplay.textContent = `Ошибка: ${error.message}`;
        statusDisplay.className = 'status error';
        console.error('Критическая ошибка:', error);
    }
}

// Запускаем при загрузке страницы
document.addEventListener('DOMContentLoaded', init);
