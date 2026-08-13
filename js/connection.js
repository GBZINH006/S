/* =========================================================
   SMARTCLASS IoT — API CONNECTION MANAGER
   ========================================================= */

class APIConnection {
    constructor() {
        this.apiURL = localStorage.getItem('api_url') || '';
        this.updateInterval = parseInt(localStorage.getItem('update_interval')) || 5000;
        this.isConnected = false;
        this.updateTimer = null;
        this.retryCount = 0;
        this.maxRetries = 3;
        
        // Dados simulados para demonstração
        this.simulatedData = {
            temperature: 23.5,
            humidity: 62,
            light: 420,
            presence: 28
        };

        this.init();
    }

    init() {
        this.updateConnectionStatus(false);
        
        // Se tiver URL configurada, tenta conectar
        if (this.apiURL) {
            this.connect();
        } else {
            // Usa dados simulados
            this.useSimulatedData();
        }

        console.log('✓ API Connection Manager initialized');
    }

    async connect() {
        console.log(`Attempting to connect to API at ${this.apiURL}...`);
        
        try {
            const response = await fetch(this.apiURL, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                const data = await response.json();
                this.isConnected = true;
                this.retryCount = 0;
                this.updateConnectionStatus(true);
                this.startAutoUpdate();
                
                if (window.notificationManager) {
                    window.notificationManager.addNotification({
                        type: 'success',
                        message: 'Conectado à API com sucesso!',
                        timestamp: new Date()
                    });
                }

                console.log('✓ Connected to API');
                return true;
            }
        } catch (error) {
            console.error('API connection error:', error);
            this.handleConnectionError();
        }

        return false;
    }

    handleConnectionError() {
        this.retryCount++;
        
        if (this.retryCount < this.maxRetries) {
            console.log(`Retrying connection (${this.retryCount}/${this.maxRetries})...`);
            setTimeout(() => this.connect(), 2000);
        } else {
            console.log('Max retries reached. Using simulated data.');
            this.isConnected = false;
            this.updateConnectionStatus(false);
            this.useSimulatedData();
            
            if (window.notificationManager && this.apiURL) {
                window.notificationManager.addNotification({
                    type: 'warning',
                    message: 'Não foi possível conectar à API. Usando dados simulados.',
                    timestamp: new Date()
                });
            }
        }
    }

    useSimulatedData() {
        console.log('Using simulated data mode');
        this.startAutoUpdate();
        
        if (window.notificationManager && !this.apiURL) {
            window.notificationManager.addNotification({
                type: 'info',
                message: 'API não configurada. Configure em Configurações.',
                timestamp: new Date()
            });
        }
    }

    startAutoUpdate() {
        if (this.updateTimer) {
            clearInterval(this.updateTimer);
        }

        // Atualiza imediatamente
        this.fetchData();

        // Configura atualização automática
        this.updateTimer = setInterval(() => {
            this.fetchData();
        }, this.updateInterval);

        console.log(`Auto-update started (interval: ${this.updateInterval}ms)`);
    }

    async fetchData() {
        let data;

        if (this.isConnected && this.apiURL) {
            try {
                const response = await fetch(this.apiURL, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });

                if (response.ok) {
                    const rawData = await response.json();
                    
                    // Adapta formato da API para formato do dashboard
                    data = {
                        temperature: rawData.temperatura || rawData.temperature || 0,
                        humidity: rawData.umidade || rawData.humidity || 0,
                        light: rawData.luminosidade || rawData.light || 0,
                        presence: rawData.presenca || rawData.presence || 0,
                        thermalSensation: rawData.sensacaoTermica,
                        lightLevel: rawData.nivelLuz
                    };

                    console.log('✓ Dados recebidos da API:', data);
                } else {
                    throw new Error('Failed to fetch data');
                }
            } catch (error) {
                console.error('Error fetching API data:', error);
                this.isConnected = false;
                this.updateConnectionStatus(false);
                data = this.generateSimulatedData();
            }
        } else {
            data = this.generateSimulatedData();
        }

        this.updateUI(data);
        this.checkThresholds(data);
    }

    generateSimulatedData() {
        // Gera dados simulados com variação realista
        this.simulatedData.temperature += (Math.random() - 0.5) * 0.5;
        this.simulatedData.humidity += (Math.random() - 0.5) * 2;
        this.simulatedData.light += (Math.random() - 0.5) * 50;
        this.simulatedData.presence = Math.max(0, this.simulatedData.presence + Math.floor((Math.random() - 0.5) * 3));

        // Mantém valores dentro de limites realistas
        this.simulatedData.temperature = Math.max(18, Math.min(30, this.simulatedData.temperature));
        this.simulatedData.humidity = Math.max(30, Math.min(80, this.simulatedData.humidity));
        this.simulatedData.light = Math.max(0, Math.min(1000, this.simulatedData.light));
        this.simulatedData.presence = Math.max(0, Math.min(50, this.simulatedData.presence));

        return {
            temperature: parseFloat(this.simulatedData.temperature.toFixed(1)),
            humidity: Math.round(this.simulatedData.humidity),
            light: Math.round(this.simulatedData.light),
            presence: this.simulatedData.presence
        };
    }

    updateUI(data) {
        // Atualiza cards de métricas
        const tempValue = document.getElementById('temp-value');
        const humidityValue = document.getElementById('humidity-value');
        const lightValue = document.getElementById('light-value');
        const presenceValue = document.getElementById('presence-value');

        if (tempValue) tempValue.textContent = data.temperature;
        if (humidityValue) humidityValue.textContent = data.humidity;
        if (lightValue) lightValue.textContent = data.light;
        if (presenceValue) presenceValue.textContent = data.presence;

        // Atualiza painel ambiental
        const envTemp = document.getElementById('env-temp');
        const envHumidity = document.getElementById('env-humidity');

        if (envTemp) envTemp.textContent = `${data.temperature}°C`;
        if (envHumidity) envHumidity.textContent = `${data.humidity}%`;
    }

    checkThresholds(data) {
        // Temperatura alta
        if (data.temperature > 26) {
            if (!this.hasRecentAlert('temp_high')) {
                window.notificationManager?.addNotification({
                    type: 'warning',
                    message: `Temperatura alta: ${data.temperature}°C`,
                    timestamp: new Date()
                });
                this.setAlertFlag('temp_high');
            }
        }

        // Temperatura baixa
        if (data.temperature < 20) {
            if (!this.hasRecentAlert('temp_low')) {
                window.notificationManager?.addNotification({
                    type: 'warning',
                    message: `Temperatura baixa: ${data.temperature}°C`,
                    timestamp: new Date()
                });
                this.setAlertFlag('temp_low');
            }
        }

        // Umidade alta
        if (data.humidity > 70) {
            if (!this.hasRecentAlert('humidity_high')) {
                window.notificationManager?.addNotification({
                    type: 'warning',
                    message: `Umidade alta: ${data.humidity}%`,
                    timestamp: new Date()
                });
                this.setAlertFlag('humidity_high');
            }
        }

        // Luminosidade baixa
        if (data.light < 200 && data.presence > 0) {
            if (!this.hasRecentAlert('light_low')) {
                window.notificationManager?.addNotification({
                    type: 'info',
                    message: 'Luminosidade baixa detectada',
                    timestamp: new Date()
                });
                this.setAlertFlag('light_low');
            }
        }
    }

    hasRecentAlert(alertType) {
        const key = `alert_${alertType}`;
        const lastAlert = localStorage.getItem(key);
        
        if (!lastAlert) return false;
        
        const lastTime = parseInt(lastAlert);
        const now = Date.now();
        
        // Considera "recente" se foi nos últimos 5 minutos
        return (now - lastTime) < 300000;
    }

    setAlertFlag(alertType) {
        const key = `alert_${alertType}`;
        localStorage.setItem(key, Date.now().toString());
    }

    updateConnectionStatus(connected) {
        this.isConnected = connected;
        
        const statusDot = document.querySelector('.status-dot');
        const statusText = document.querySelector('.device-status strong');
        
        if (statusDot && statusText) {
            if (connected) {
                statusDot.style.background = 'var(--success)';
                statusDot.style.boxShadow = '0 0 0 4px var(--success-soft), 0 0 12px var(--success-glow)';
                statusText.textContent = 'API Conectada';
            } else {
                statusDot.style.background = '#fb7185';
                statusDot.style.boxShadow = '0 0 0 4px rgba(251, 113, 133, 0.15)';
                statusText.textContent = this.apiURL ? 'API Desconectada' : 'Modo Simulação';
            }
        }
    }

    updateSettings(newURL, newInterval) {
        const urlChanged = this.apiURL !== newURL;
        
        this.apiURL = newURL;
        this.updateInterval = newInterval;

        // Salva no localStorage
        localStorage.setItem('api_url', newURL);
        localStorage.setItem('update_interval', newInterval.toString());

        console.log(`Settings updated: URL=${newURL}, Interval=${newInterval}ms`);

        // Se a URL mudou, reconecta
        if (urlChanged) {
            this.retryCount = 0;
            if (this.updateTimer) {
                clearInterval(this.updateTimer);
            }

            if (newURL) {
                this.connect();
            } else {
                this.useSimulatedData();
            }
        } else {
            // Apenas reinicia o timer com novo intervalo
            this.startAutoUpdate();
        }
    }

    disconnect() {
        if (this.updateTimer) {
            clearInterval(this.updateTimer);
            this.updateTimer = null;
        }
        this.isConnected = false;
        this.updateConnectionStatus(false);
        console.log('Disconnected from API');
    }
}

// Inicialização
window.apiConnection = null;

document.addEventListener('DOMContentLoaded', () => {
    window.apiConnection = new APIConnection();
    
    // Compatibilidade com código antigo (esp32Connection)
    window.esp32Connection = window.apiConnection;
});
    constructor() {
        this.esp32IP = localStorage.getItem('esp32_ip') || '';
        this.updateInterval = parseInt(localStorage.getItem('update_interval')) || 5000;
        this.isConnected = false;
        this.updateTimer = null;
        this.retryCount = 0;
        this.maxRetries = 3;
        
        // Dados simulados para demonstração
        this.simulatedData = {
            temperature: 23.5,
            humidity: 62,
            light: 420,
            presence: 28
        };

        this.init();
    }

    init() {
        this.updateConnectionStatus(false);
        
        // Se tiver IP configurado, tenta conectar
        if (this.esp32IP) {
            this.connect();
        } else {
            // Usa dados simulados
            this.useSimulatedData();
        }

        console.log('✓ ESP32 Connection Manager initialized');
    }

    async connect() {
        console.log(`Attempting to connect to ESP32 at ${this.esp32IP}...`);
        
        try {
            const response = await fetch(`http://${this.esp32IP}/status`, {
                method: 'GET',
                mode: 'cors',
                timeout: 5000
            });

            if (response.ok) {
                const data = await response.json();
                this.isConnected = true;
                this.retryCount = 0;
                this.updateConnectionStatus(true);
                this.startAutoUpdate();
                
                if (window.notificationManager) {
                    window.notificationManager.addNotification({
                        type: 'success',
                        message: 'Conectado ao ESP32 com sucesso!',
                        timestamp: new Date()
                    });
                }

                console.log('✓ Connected to ESP32');
                return true;
            }
        } catch (error) {
            console.error('ESP32 connection error:', error);
            this.handleConnectionError();
        }

        return false;
    }

    handleConnectionError() {
        this.retryCount++;
        
        if (this.retryCount < this.maxRetries) {
            console.log(`Retrying connection (${this.retryCount}/${this.maxRetries})...`);
            setTimeout(() => this.connect(), 2000);
        } else {
            console.log('Max retries reached. Using simulated data.');
            this.isConnected = false;
            this.updateConnectionStatus(false);
            this.useSimulatedData();
            
            if (window.notificationManager && this.esp32IP) {
                window.notificationManager.addNotification({
                    type: 'warning',
                    message: 'Não foi possível conectar ao ESP32. Usando dados simulados.',
                    timestamp: new Date()
                });
            }
        }
    }

    useSimulatedData() {
        console.log('Using simulated data mode');
        this.startAutoUpdate();
        
        if (window.notificationManager && !this.esp32IP) {
            window.notificationManager.addNotification({
                type: 'info',
                message: 'ESP32 não configurado. Configure em Configurações.',
                timestamp: new Date()
            });
        }
    }

    startAutoUpdate() {
        if (this.updateTimer) {
            clearInterval(this.updateTimer);
        }

        // Atualiza imediatamente
        this.fetchData();

        // Configura atualização automática
        this.updateTimer = setInterval(() => {
            this.fetchData();
        }, this.updateInterval);

        console.log(`Auto-update started (interval: ${this.updateInterval}ms)`);
    }

    async fetchData() {
        let data;

        if (this.isConnected && this.esp32IP) {
            try {
                const response = await fetch(`http://${this.esp32IP}/data`, {
                    method: 'GET',
                    mode: 'cors',
                    timeout: 5000
                });

                if (response.ok) {
                    const rawData = await response.json();
                    
                    // Adapta formato da placa para formato do dashboard
                    data = {
                        temperature: rawData.temperatura || rawData.temperature || 0,
                        humidity: rawData.umidade || rawData.humidity || 0,
                        light: rawData.luminosidade || rawData.light || 0,
                        presence: rawData.presenca || rawData.presence || 0,
                        thermalSensation: rawData.sensacaoTermica,
                        lightLevel: rawData.nivelLuz
                    };

                    console.log('✓ Dados recebidos da placa:', data);
                } else {
                    throw new Error('Failed to fetch data');
                }
            } catch (error) {
                console.error('Error fetching ESP32 data:', error);
                this.isConnected = false;
                this.updateConnectionStatus(false);
                data = this.generateSimulatedData();
            }
        } else {
            data = this.generateSimulatedData();
        }

        this.updateUI(data);
        this.checkThresholds(data);
    }

    generateSimulatedData() {
        // Gera dados simulados com variação realista
        this.simulatedData.temperature += (Math.random() - 0.5) * 0.5;
        this.simulatedData.humidity += (Math.random() - 0.5) * 2;
        this.simulatedData.light += (Math.random() - 0.5) * 50;
        this.simulatedData.presence = Math.max(0, this.simulatedData.presence + Math.floor((Math.random() - 0.5) * 3));

        // Mantém valores dentro de limites realistas
        this.simulatedData.temperature = Math.max(18, Math.min(30, this.simulatedData.temperature));
        this.simulatedData.humidity = Math.max(30, Math.min(80, this.simulatedData.humidity));
        this.simulatedData.light = Math.max(0, Math.min(1000, this.simulatedData.light));
        this.simulatedData.presence = Math.max(0, Math.min(50, this.simulatedData.presence));

        return {
            temperature: parseFloat(this.simulatedData.temperature.toFixed(1)),
            humidity: Math.round(this.simulatedData.humidity),
            light: Math.round(this.simulatedData.light),
            presence: this.simulatedData.presence
        };
    }

    updateUI(data) {
        // Atualiza cards de métricas
        const tempValue = document.getElementById('temp-value');
        const humidityValue = document.getElementById('humidity-value');
        const lightValue = document.getElementById('light-value');
        const presenceValue = document.getElementById('presence-value');

        if (tempValue) tempValue.textContent = data.temperature;
        if (humidityValue) humidityValue.textContent = data.humidity;
        if (lightValue) lightValue.textContent = data.light;
        if (presenceValue) presenceValue.textContent = data.presence;

        // Atualiza painel ambiental
        const envTemp = document.getElementById('env-temp');
        const envHumidity = document.getElementById('env-humidity');

        if (envTemp) envTemp.textContent = `${data.temperature}°C`;
        if (envHumidity) envHumidity.textContent = `${data.humidity}%`;
    }

    checkThresholds(data) {
        // Temperatura alta
        if (data.temperature > 26) {
            if (!this.hasRecentAlert('temp_high')) {
                window.notificationManager?.addNotification({
                    type: 'warning',
                    message: `Temperatura alta: ${data.temperature}°C`,
                    timestamp: new Date()
                });
                this.setAlertFlag('temp_high');
            }
        }

        // Temperatura baixa
        if (data.temperature < 20) {
            if (!this.hasRecentAlert('temp_low')) {
                window.notificationManager?.addNotification({
                    type: 'warning',
                    message: `Temperatura baixa: ${data.temperature}°C`,
                    timestamp: new Date()
                });
                this.setAlertFlag('temp_low');
            }
        }

        // Umidade alta
        if (data.humidity > 70) {
            if (!this.hasRecentAlert('humidity_high')) {
                window.notificationManager?.addNotification({
                    type: 'warning',
                    message: `Umidade alta: ${data.humidity}%`,
                    timestamp: new Date()
                });
                this.setAlertFlag('humidity_high');
            }
        }

        // Luminosidade baixa
        if (data.light < 200 && data.presence > 0) {
            if (!this.hasRecentAlert('light_low')) {
                window.notificationManager?.addNotification({
                    type: 'info',
                    message: 'Luminosidade baixa detectada',
                    timestamp: new Date()
                });
                this.setAlertFlag('light_low');
            }
        }
    }

    hasRecentAlert(alertType) {
        const key = `alert_${alertType}`;
        const lastAlert = localStorage.getItem(key);
        
        if (!lastAlert) return false;
        
        const lastTime = parseInt(lastAlert);
        const now = Date.now();
        
        // Considera "recente" se foi nos últimos 5 minutos
        return (now - lastTime) < 300000;
    }

    setAlertFlag(alertType) {
        const key = `alert_${alertType}`;
        localStorage.setItem(key, Date.now().toString());
    }

    updateConnectionStatus(connected) {
        this.isConnected = connected;
        
        const statusDot = document.querySelector('.status-dot');
        const statusText = document.querySelector('.device-status strong');
        
        if (statusDot && statusText) {
            if (connected) {
                statusDot.style.background = 'var(--success)';
                statusDot.style.boxShadow = '0 0 0 4px var(--success-soft), 0 0 12px var(--success-glow)';
                statusText.textContent = 'ESP32 Conectado';
            } else {
                statusDot.style.background = '#fb7185';
                statusDot.style.boxShadow = '0 0 0 4px rgba(251, 113, 133, 0.15)';
                statusText.textContent = this.esp32IP ? 'ESP32 Desconectado' : 'Modo Simulação';
            }
        }
    }

    updateSettings(newIP, newInterval) {
        const ipChanged = this.esp32IP !== newIP;
        
        this.esp32IP = newIP;
        this.updateInterval = newInterval;

        // Salva no localStorage
        localStorage.setItem('esp32_ip', newIP);
        localStorage.setItem('update_interval', newInterval.toString());

        console.log(`Settings updated: IP=${newIP}, Interval=${newInterval}ms`);

        // Se o IP mudou, reconecta
        if (ipChanged) {
            this.retryCount = 0;
            if (this.updateTimer) {
                clearInterval(this.updateTimer);
            }

            if (newIP) {
                this.connect();
            } else {
                this.useSimulatedData();
            }
        } else {
            // Apenas reinicia o timer com novo intervalo
            this.startAutoUpdate();
        }
    }

    disconnect() {
        if (this.updateTimer) {
            clearInterval(this.updateTimer);
            this.updateTimer = null;
        }
        this.isConnected = false;
        this.updateConnectionStatus(false);
        console.log('Disconnected from ESP32');
    }
}

// Inicialização
window.esp32Connection = null;

document.addEventListener('DOMContentLoaded', () => {
    window.esp32Connection = new ESP32Connection();
});
