/* =========================================================
   SMARTCLASS IoT — APP CORE
   ========================================================= */

// Sistema de Gerenciamento de Páginas
class PageManager {
    constructor() {
        this.currentPage = 'dashboard';
        this.pages = {
            dashboard: this.renderDashboard,
            analytics: this.renderAnalytics,
            automation: this.renderAutomation,
            settings: this.renderSettings,
            notifications: this.renderNotifications
        };
        this.init();
    }

    init() {
        this.setupNavigation();
        this.showPage('dashboard');
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.getAttribute('data-page');
                if (page) {
                    this.showPage(page);
                }
            });
        });

        // Botão de notificações na topbar
        const notificationBtn = document.querySelector('.icon-button[data-page="notifications"]');
        if (notificationBtn) {
            notificationBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showPage('notifications');
            });
        }
    }

    showPage(pageName) {
        // Atualiza navegação ativa
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-page') === pageName) {
                item.classList.add('active');
            }
        });

        // Atualiza título da página
        const pageTitles = {
            dashboard: 'Dashboard',
            analytics: 'Analytics',
            automation: 'Automação',
            settings: 'Configurações',
            notifications: 'Notificações'
        };

        const pageHeading = document.querySelector('.page-heading h2');
        if (pageHeading) {
            pageHeading.textContent = pageTitles[pageName] || 'Dashboard';
        }

        // Renderiza página
        this.currentPage = pageName;
        const renderFunction = this.pages[pageName];
        if (renderFunction) {
            renderFunction.call(this);
        }
    }

    renderDashboard() {
        const content = document.querySelector('.dashboard');
        content.innerHTML = `
            <section class="metrics-grid">
                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-icon temperature">
                            <i class="fas fa-temperature-high"></i>
                        </div>
                        <span class="metric-status normal">Normal</span>
                    </div>
                    <div class="metric-body">
                        <span class="metric-label">Temperatura</span>
                        <div class="metric-value">
                            <strong id="temp-value">--</strong>
                            <span>°C</span>
                        </div>
                    </div>
                </div>

                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-icon humidity">
                            <i class="fas fa-tint"></i>
                        </div>
                        <span class="metric-status normal">Normal</span>
                    </div>
                    <div class="metric-body">
                        <span class="metric-label">Umidade</span>
                        <div class="metric-value">
                            <strong id="humidity-value">--</strong>
                            <span>%</span>
                        </div>
                    </div>
                </div>

                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-icon light">
                            <i class="fas fa-sun"></i>
                        </div>
                        <span class="metric-status active">Ativo</span>
                    </div>
                    <div class="metric-body">
                        <span class="metric-label">Luminosidade</span>
                        <div class="metric-value">
                            <strong id="light-value">--</strong>
                            <span>lux</span>
                        </div>
                    </div>
                </div>

                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-icon presence">
                            <i class="fas fa-user-check"></i>
                        </div>
                        <span class="metric-status active">Detectado</span>
                    </div>
                    <div class="metric-body">
                        <span class="metric-label">Presença</span>
                        <div class="metric-value">
                            <strong id="presence-value">--</strong>
                            <span>pessoas</span>
                        </div>
                    </div>
                </div>
            </section>

            <section class="panel">
                <header class="panel-header">
                    <div>
                        <span class="live-indicator">
                            <span></span>
                            AO VIVO
                        </span>
                        <h3>Status Ambiental</h3>
                    </div>
                    <select class="period-select">
                        <option>Tempo real</option>
                        <option>Última hora</option>
                        <option>Hoje</option>
                    </select>
                </header>
                <div class="panel-body">
                    <div class="environment-status">
                        <div class="environment-circle">
                            <strong>Ideal</strong>
                            <span>Conforto térmico ótimo</span>
                        </div>
                        <div class="environment-details">
                            <div class="detail-item">
                                <i class="fas fa-temperature-high"></i>
                                <div>
                                    <span>Temperatura</span>
                                    <strong id="env-temp">--°C</strong>
                                </div>
                            </div>
                            <div class="detail-item">
                                <i class="fas fa-tint"></i>
                                <div>
                                    <span>Umidade</span>
                                    <strong id="env-humidity">--%</strong>
                                </div>
                            </div>
                            <div class="detail-item">
                                <i class="fas fa-wind"></i>
                                <div>
                                    <span>Qualidade do Ar</span>
                                    <strong>Excelente</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section-heading">
                <h3>Automação Ativa</h3>
                <button class="text-button">
                    Ver todas
                    <i class="fas fa-arrow-right"></i>
                </button>
            </section>

            <div class="automation-grid">
                <div class="automation-card">
                    <div class="automation-icon light">
                        <i class="fas fa-lightbulb"></i>
                    </div>
                    <div class="automation-info">
                        <strong>Iluminação Automática</strong>
                        <span>Ajuste baseado em presença</span>
                    </div>
                    <span class="automation-live">ATIVO</span>
                    <label class="switch">
                        <input type="checkbox" checked>
                        <span class="slider"></span>
                    </label>
                </div>

                <div class="automation-card">
                    <div class="automation-icon temperature">
                        <i class="fas fa-thermometer-half"></i>
                    </div>
                    <div class="automation-info">
                        <strong>Controle de Clima</strong>
                        <span>Temperatura ideal 21-24°C</span>
                    </div>
                    <span class="automation-live">ATIVO</span>
                    <label class="switch">
                        <input type="checkbox" checked>
                        <span class="slider"></span>
                    </label>
                </div>

                <div class="automation-card">
                    <div class="automation-icon ventilation">
                        <i class="fas fa-fan"></i>
                    </div>
                    <div class="automation-info">
                        <strong>Ventilação Inteligente</strong>
                        <span>CO₂ e qualidade do ar</span>
                    </div>
                    <label class="switch">
                        <input type="checkbox">
                        <span class="slider"></span>
                    </label>
                </div>
            </div>

            <aside class="alerts-panel">
                <header class="panel-header">
                    <h3>Alertas Recentes</h3>
                    <div class="notification-badge" id="notification-count">0</div>
                </header>
                <div class="alerts-list" id="alerts-list">
                    <!-- Alertas dinâmicos -->
                </div>
            </aside>
        `;

        // Atualiza alertas
        if (window.notificationManager) {
            window.notificationManager.renderAlerts();
        }
    }

    renderAnalytics() {
        const content = document.querySelector('.dashboard');
        content.innerHTML = `
            <section class="analytics-header">
                <div class="analytics-controls">
                    <button class="analytics-btn active">Hoje</button>
                    <button class="analytics-btn">Semana</button>
                    <button class="analytics-btn">Mês</button>
                    <button class="analytics-btn">Ano</button>
                </div>
            </section>

            <section class="metrics-grid">
                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-icon temperature">
                            <i class="fas fa-chart-line"></i>
                        </div>
                        <span class="metric-status normal">+2.3%</span>
                    </div>
                    <div class="metric-body">
                        <span class="metric-label">Média Temperatura</span>
                        <div class="metric-value">
                            <strong>22.8</strong>
                            <span>°C</span>
                        </div>
                    </div>
                </div>

                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-icon presence">
                            <i class="fas fa-users"></i>
                        </div>
                        <span class="metric-status normal">+5.1%</span>
                    </div>
                    <div class="metric-body">
                        <span class="metric-label">Ocupação Média</span>
                        <div class="metric-value">
                            <strong>24</strong>
                            <span>pessoas</span>
                        </div>
                    </div>
                </div>

                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-icon light">
                            <i class="fas fa-bolt"></i>
                        </div>
                        <span class="metric-status normal">-8.4%</span>
                    </div>
                    <div class="metric-body">
                        <span class="metric-label">Consumo Energia</span>
                        <div class="metric-value">
                            <strong>142</strong>
                            <span>kWh</span>
                        </div>
                    </div>
                </div>

                <div class="metric-card">
                    <div class="metric-header">
                        <div class="metric-icon humidity">
                            <i class="fas fa-clock"></i>
                        </div>
                        <span class="metric-status active">100%</span>
                    </div>
                    <div class="metric-body">
                        <span class="metric-label">Uptime Sistema</span>
                        <div class="metric-value">
                            <strong>99.8</strong>
                            <span>%</span>
                        </div>
                    </div>
                </div>
            </section>

            <section class="panel">
                <header class="panel-header">
                    <div>
                        <h3>Histórico de Dados</h3>
                    </div>
                </header>
                <div class="panel-body">
                    <div class="chart-placeholder">
                        <i class="fas fa-chart-area" style="font-size: 48px; color: var(--brand); opacity: 0.3;"></i>
                        <p style="margin-top: 16px; color: var(--text-muted);">Gráficos disponíveis em breve</p>
                    </div>
                </div>
            </section>
        `;
    }

    renderAutomation() {
        const content = document.querySelector('.dashboard');
        content.innerHTML = `
            <section class="section-heading">
                <h3>Todas as Automações</h3>
                <button class="text-button">
                    <i class="fas fa-plus"></i>
                    Nova regra
                </button>
            </section>

            <div class="automation-grid">
                <div class="automation-card">
                    <div class="automation-icon light">
                        <i class="fas fa-lightbulb"></i>
                    </div>
                    <div class="automation-info">
                        <strong>Iluminação Automática</strong>
                        <span>Ajuste baseado em presença</span>
                    </div>
                    <span class="automation-live">ATIVO</span>
                    <label class="switch">
                        <input type="checkbox" checked>
                        <span class="slider"></span>
                    </label>
                </div>

                <div class="automation-card">
                    <div class="automation-icon temperature">
                        <i class="fas fa-thermometer-half"></i>
                    </div>
                    <div class="automation-info">
                        <strong>Controle de Clima</strong>
                        <span>Temperatura ideal 21-24°C</span>
                    </div>
                    <span class="automation-live">ATIVO</span>
                    <label class="switch">
                        <input type="checkbox" checked>
                        <span class="slider"></span>
                    </label>
                </div>

                <div class="automation-card">
                    <div class="automation-icon ventilation">
                        <i class="fas fa-fan"></i>
                    </div>
                    <div class="automation-info">
                        <strong>Ventilação Inteligente</strong>
                        <span>CO₂ e qualidade do ar</span>
                    </div>
                    <label class="switch">
                        <input type="checkbox">
                        <span class="slider"></span>
                    </label>
                </div>

                <div class="automation-card">
                    <div class="automation-icon presence">
                        <i class="fas fa-door-open"></i>
                    </div>
                    <div class="automation-info">
                        <strong>Modo Economia</strong>
                        <span>Desliga tudo sem presença</span>
                    </div>
                    <label class="switch">
                        <input type="checkbox">
                        <span class="slider"></span>
                    </label>
                </div>

                <div class="automation-card">
                    <div class="automation-icon light">
                        <i class="fas fa-moon"></i>
                    </div>
                    <div class="automation-info">
                        <strong>Modo Noturno</strong>
                        <span>Iluminação reduzida 22h-6h</span>
                    </div>
                    <label class="switch">
                        <input type="checkbox" checked>
                        <span class="slider"></span>
                    </label>
                </div>

                <div class="automation-card">
                    <div class="automation-icon temperature">
                        <i class="fas fa-bell"></i>
                    </div>
                    <div class="automation-info">
                        <strong>Alertas de Temperatura</strong>
                        <span>Notifica quando fora do range</span>
                    </div>
                    <span class="automation-live">ATIVO</span>
                    <label class="switch">
                        <input type="checkbox" checked>
                        <span class="slider"></span>
                    </label>
                </div>
            </div>
        `;
    }

    renderSettings() {
        const content = document.querySelector('.dashboard');
        const currentURL = window.apiConnection ? window.apiConnection.apiURL : '';
        const currentInterval = window.apiConnection ? Math.floor(window.apiConnection.updateInterval / 1000) : 5;
        
        content.innerHTML = `
            <section class="section-heading">
                <h3>Configurações do Sistema</h3>
            </section>

            <section class="panel">
                <header class="panel-header">
                    <h3>🔌 Conexão API</h3>
                </header>
                <div class="panel-body" style="padding: 24px;">
                    <div class="connection-status-box" style="padding: 16px; background: rgba(56, 189, 248, 0.08); border-radius: 12px; border: 1px solid var(--border); margin-bottom: 24px;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <div class="status-dot" id="settings-status-dot"></div>
                            <div>
                                <strong id="settings-connection-text">Verificando conexão...</strong>
                                <p style="font-size: 12px; color: var(--text-muted); margin: 4px 0 0 0;">
                                    ${currentURL ? 'URL: ' + currentURL : 'Nenhuma API configurada'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div class="settings-group">
                        <label for="api-url">URL da API</label>
                        <input 
                            type="text" 
                            id="api-url" 
                            class="settings-input" 
                            placeholder="https://api.exemplo.com/sensor/data" 
                            value="${currentURL}"
                            autocomplete="off"
                        >
                        <small style="font-size: 11px; color: var(--text-muted); margin-top: 4px; display: block;">
                            Cole aqui a URL completa da sua API REST que retorna os dados dos sensores
                        </small>
                    </div>

                    <div class="settings-group">
                        <label for="update-interval">Intervalo de Atualização (segundos)</label>
                        <input 
                            type="number" 
                            id="update-interval" 
                            class="settings-input" 
                            value="${currentInterval}" 
                            min="1" 
                            max="60"
                        >
                        <small style="font-size: 11px; color: var(--text-muted); margin-top: 4px; display: block;">
                            Recomendado: 5 segundos
                        </small>
                    </div>

                    <div style="display: flex; gap: 12px; margin-top: 24px;">
                        <button class="settings-save-btn" id="save-connection">
                            <i class="fas fa-save"></i>
                            Salvar e Conectar
                        </button>
                        
                        <button class="settings-test-btn" id="test-connection">
                            <i class="fas fa-plug"></i>
                            Testar Conexão
                        </button>
                    </div>

                    <div style="margin-top: 24px; padding: 16px; background: rgba(255, 193, 7, 0.1); border-radius: 10px; border: 1px solid rgba(255, 193, 7, 0.3);">
                        <strong style="color: #ffc107; font-size: 13px;">📝 Formato JSON Esperado:</strong>
                        <pre style="margin-top: 8px; padding: 12px; background: #1e1e1e; color: #d4d4d4; border-radius: 8px; font-size: 11px; overflow-x: auto;">{
  "temperatura": 24.7,
  "umidade": 58.3,
  "sensacaoTermica": 24.9,
  "luminosidade": 126,
  "nivelLuz": "Escuro"
}</pre>
                    </div>
                </div>
            </section>

            <section class="panel">
                <header class="panel-header">
                    <h3>⚙️ Preferências</h3>
                </header>
                <div class="panel-body" style="padding: 24px;">
                    <div class="settings-item">
                        <div>
                            <strong>Notificações Desktop</strong>
                            <span>Receber alertas no navegador</span>
                        </div>
                        <label class="switch">
                            <input type="checkbox" id="desktop-notifications" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                    <div class="settings-item">
                        <div>
                            <strong>Sons de Alerta</strong>
                            <span>Reproduzir som em alertas críticos</span>
                        </div>
                        <label class="switch">
                            <input type="checkbox" id="sound-alerts">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <div class="settings-item">
                        <div>
                            <strong>Modo Escuro</strong>
                            <span>Interface escura (padrão)</span>
                        </div>
                        <label class="switch">
                            <input type="checkbox" id="dark-mode" checked disabled>
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
            </section>

            <section class="panel">
                <header class="panel-header">
                    <h3>ℹ️ Sobre o Sistema</h3>
                </header>
                <div class="panel-body" style="padding: 24px;">
                    <div class="about-info">
                        <p><strong>SmartClass IoT</strong></p>
                        <p>Versão 1.0.3</p>
                        <p style="margin-top: 12px; color: var(--text-muted); font-size: 13px;">
                            Sistema de monitoramento e automação para salas de aula inteligentes.
                        </p>
                        <p style="margin-top: 12px; color: var(--text-muted); font-size: 12px;">
                            <i class="fas fa-code"></i> Desenvolvido com HTML, CSS e JavaScript<br>
                            <i class="fas fa-cloud"></i> Conecta via API REST
                        </p>
                    </div>
                </div>
            </section>
        `;

        // Atualiza status visual da conexão
        this.updateSettingsConnectionStatus();

        // Event listener para SALVAR conexão
        const saveBtn = document.getElementById('save-connection');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                const url = document.getElementById('api-url').value.trim();
                const interval = document.getElementById('update-interval').value;
                
                if (!url) {
                    alert('⚠️ Por favor, digite a URL da API!');
                    return;
                }
                
                // Valida URL
                try {
                    new URL(url);
                } catch (e) {
                    alert('⚠️ URL inválida! Use: https://api.exemplo.com/data');
                    return;
                }
                
                if (window.apiConnection) {
                    window.apiConnection.updateSettings(url, parseInt(interval) * 1000);
                    
                    if (window.notificationManager) {
                        window.notificationManager.addNotification({
                            type: 'success',
                            message: `Conectando à API...`,
                            timestamp: new Date()
                        });
                    }

                    // Atualiza status após 2 segundos
                    setTimeout(() => {
                        this.updateSettingsConnectionStatus();
                    }, 2000);
                }
            });
        }

        // Event listener para TESTAR conexão
        const testBtn = document.getElementById('test-connection');
        if (testBtn) {
            testBtn.addEventListener('click', async () => {
                const url = document.getElementById('api-url').value.trim();
                
                if (!url) {
                    alert('⚠️ Digite uma URL primeiro!');
                    return;
                }

                testBtn.disabled = true;
                testBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Testando...';

                try {
                    const response = await fetch(url, {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    });

                    if (response.ok) {
                        const data = await response.json();
                        alert(`✅ Conexão bem-sucedida!\n\nDados recebidos:\n${JSON.stringify(data, null, 2)}`);
                        
                        if (window.notificationManager) {
                            window.notificationManager.addNotification({
                                type: 'success',
                                message: 'Teste de conexão bem-sucedido!',
                                timestamp: new Date()
                            });
                        }
                    } else {
                        throw new Error(`HTTP ${response.status}`);
                    }
                } catch (error) {
                    alert(`❌ Falha na conexão!\n\nVerifique:\n• URL está correta?\n• API está online?\n• CORS habilitado?\n\nErro: ${error.message}`);
                }

                testBtn.disabled = false;
                testBtn.innerHTML = '<i class="fas fa-plug"></i> Testar Conexão';
            });
        }
    }

    updateSettingsConnectionStatus() {
        const statusDot = document.getElementById('settings-status-dot');
        const statusText = document.getElementById('settings-connection-text');
        
        if (!statusDot || !statusText) return;

        if (window.apiConnection && window.apiConnection.isConnected) {
            statusDot.style.background = 'var(--success)';
            statusDot.style.boxShadow = '0 0 0 4px var(--success-soft), 0 0 12px var(--success-glow)';
            statusText.textContent = '✅ API Conectada';
            statusText.style.color = 'var(--success)';
        } else if (window.apiConnection && window.apiConnection.apiURL) {
            statusDot.style.background = '#fbbf24';
            statusDot.style.boxShadow = '0 0 0 4px rgba(251, 191, 36, 0.15)';
            statusText.textContent = '⚠️ API Desconectada';
            statusText.style.color = '#fbbf24';
        } else {
            statusDot.style.background = '#fb7185';
            statusDot.style.boxShadow = '0 0 0 4px rgba(251, 113, 133, 0.15)';
            statusText.textContent = '❌ Nenhuma API Configurada';
            statusText.style.color = 'var(--text-muted)';
        }
    }
        
        content.innerHTML = `
            <section class="section-heading">
                <h3>Configurações do Sistema</h3>
            </section>

            <section class="panel">
                <header class="panel-header">
                    <h3>🔌 Conexão ESP32</h3>
                </header>
                <div class="panel-body" style="padding: 24px;">
                    <div class="connection-status-box" style="padding: 16px; background: rgba(56, 189, 248, 0.08); border-radius: 12px; border: 1px solid var(--border); margin-bottom: 24px;">
                        <div style="display: flex; align-items: center; gap: 12px;">
                            <div class="status-dot" id="settings-status-dot"></div>
                            <div>
                                <strong id="settings-connection-text">Verificando conexão...</strong>
                                <p style="font-size: 12px; color: var(--text-muted); margin: 4px 0 0 0;">
                                    ${currentIP ? 'IP: ' + currentIP : 'Nenhum IP configurado'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div class="settings-group">
                        <label for="esp32-ip">Endereço IP do ESP32</label>
                        <input 
                            type="text" 
                            id="esp32-ip" 
                            class="settings-input" 
                            placeholder="192.168.1.100" 
                            value="${currentIP}"
                            autocomplete="off"
                        >
                        <small style="font-size: 11px; color: var(--text-muted); margin-top: 4px; display: block;">
                            Digite o IP que apareceu no Serial Monitor do Arduino
                        </small>
                    </div>

                    <div class="settings-group">
                        <label for="update-interval">Intervalo de Atualização (segundos)</label>
                        <input 
                            type="number" 
                            id="update-interval" 
                            class="settings-input" 
                            value="${currentInterval}" 
                            min="1" 
                            max="60"
                        >
                        <small style="font-size: 11px; color: var(--text-muted); margin-top: 4px; display: block;">
                            Recomendado: 5 segundos
                        </small>
                    </div>

                    <div style="display: flex; gap: 12px; margin-top: 24px;">
                        <button class="settings-save-btn" id="save-connection">
                            <i class="fas fa-save"></i>
                            Salvar e Conectar
                        </button>
                        
                        <button class="settings-test-btn" id="test-connection">
                            <i class="fas fa-plug"></i>
                            Testar Conexão
                        </button>
                    </div>
                </div>
            </section>

            <section class="panel">
                <header class="panel-header">
                    <h3>⚙️ Preferências</h3>
                </header>
                <div class="panel-body" style="padding: 24px;">
                    <div class="settings-item">
                        <div>
                            <strong>Notificações Desktop</strong>
                            <span>Receber alertas no navegador</span>
                        </div>
                        <label class="switch">
                            <input type="checkbox" id="desktop-notifications" checked>
                            <span class="slider"></span>
                        </label>
                    </div>
                    <div class="settings-item">
                        <div>
                            <strong>Sons de Alerta</strong>
                            <span>Reproduzir som em alertas críticos</span>
                        </div>
                        <label class="switch">
                            <input type="checkbox" id="sound-alerts">
                            <span class="slider"></span>
                        </label>
                    </div>
                    <div class="settings-item">
                        <div>
                            <strong>Modo Escuro</strong>
                            <span>Interface escura (padrão)</span>
                        </div>
                        <label class="switch">
                            <input type="checkbox" id="dark-mode" checked disabled>
                            <span class="slider"></span>
                        </label>
                    </div>
                </div>
            </section>

            <section class="panel">
                <header class="panel-header">
                    <h3>ℹ️ Sobre o Sistema</h3>
                </header>
                <div class="panel-body" style="padding: 24px;">
                    <div class="about-info">
                        <p><strong>SmartClass IoT</strong></p>
                        <p>Versão 1.0.0</p>
                        <p style="margin-top: 12px; color: var(--text-muted); font-size: 13px;">
                            Sistema de monitoramento e automação para salas de aula inteligentes.
                        </p>
                        <p style="margin-top: 12px; color: var(--text-muted); font-size: 12px;">
                            <i class="fas fa-code"></i> Desenvolvido com HTML, CSS e JavaScript<br>
                            <i class="fas fa-microchip"></i> ESP32 + Sensores DHT22, LDR, PIR
                        </p>
                    </div>
                </div>
            </section>
        `;

        // Atualiza status visual da conexão
        this.updateSettingsConnectionStatus();

        // Event listener para SALVAR conexão
        const saveBtn = document.getElementById('save-connection');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                const ip = document.getElementById('esp32-ip').value.trim();
                const interval = document.getElementById('update-interval').value;
                
                if (!ip) {
                    alert('⚠️ Por favor, digite o endereço IP do ESP32!');
                    return;
                }
                
                // Valida formato IP
                const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
                if (!ipRegex.test(ip)) {
                    alert('⚠️ Formato de IP inválido! Use: 192.168.1.100');
                    return;
                }
                
                if (window.esp32Connection) {
                    window.esp32Connection.updateSettings(ip, parseInt(interval) * 1000);
                    
                    if (window.notificationManager) {
                        window.notificationManager.addNotification({
                            type: 'success',
                            message: `Conectando ao ESP32 em ${ip}...`,
                            timestamp: new Date()
                        });
                    }

                    // Atualiza status após 2 segundos
                    setTimeout(() => {
                        this.updateSettingsConnectionStatus();
                    }, 2000);
                }
            });
        }

        // Event listener para TESTAR conexão
        const testBtn = document.getElementById('test-connection');
        if (testBtn) {
            testBtn.addEventListener('click', async () => {
                const ip = document.getElementById('esp32-ip').value.trim();
                
                if (!ip) {
                    alert('⚠️ Digite um IP primeiro!');
                    return;
                }

                testBtn.disabled = true;
                testBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Testando...';

                try {
                    const response = await fetch(`http://${ip}/status`, {
                        method: 'GET',
                        mode: 'cors',
                        timeout: 5000
                    });

                    if (response.ok) {
                        const data = await response.json();
                        alert(`✅ Conexão bem-sucedida!\n\nDispositivo: ${data.device || 'ESP32'}\nStatus: ${data.status || 'OK'}`);
                        
                        if (window.notificationManager) {
                            window.notificationManager.addNotification({
                                type: 'success',
                                message: 'Teste de conexão bem-sucedido!',
                                timestamp: new Date()
                            });
                        }
                    } else {
                        throw new Error('Resposta inválida');
                    }
                } catch (error) {
                    alert(`❌ Falha na conexão!\n\nVerifique:\n• ESP32 está ligado?\n• IP está correto?\n• Mesma rede WiFi?\n\nErro: ${error.message}`);
                }

                testBtn.disabled = false;
                testBtn.innerHTML = '<i class="fas fa-plug"></i> Testar Conexão';
            });
        }
    }

    updateSettingsConnectionStatus() {
        const statusDot = document.getElementById('settings-status-dot');
        const statusText = document.getElementById('settings-connection-text');
        
        if (!statusDot || !statusText) return;

        if (window.esp32Connection && window.esp32Connection.isConnected) {
            statusDot.style.background = 'var(--success)';
            statusDot.style.boxShadow = '0 0 0 4px var(--success-soft), 0 0 12px var(--success-glow)';
            statusText.textContent = '✅ ESP32 Conectado';
            statusText.style.color = 'var(--success)';
        } else if (window.esp32Connection && window.esp32Connection.esp32IP) {
            statusDot.style.background = '#fbbf24';
            statusDot.style.boxShadow = '0 0 0 4px rgba(251, 191, 36, 0.15)';
            statusText.textContent = '⚠️ ESP32 Desconectado';
            statusText.style.color = '#fbbf24';
        } else {
            statusDot.style.background = '#fb7185';
            statusDot.style.boxShadow = '0 0 0 4px rgba(251, 113, 133, 0.15)';
            statusText.textContent = '❌ Nenhum IP Configurado';
            statusText.style.color = 'var(--text-muted)';
        }
    }

    renderNotifications() {
        const content = document.querySelector('.dashboard');
        const notifications = window.notificationManager ? window.notificationManager.notifications : [];
        
        let notificationHTML = '';
        if (notifications.length === 0) {
            notificationHTML = `
                <div style="text-align: center; padding: 60px 20px;">
                    <i class="fas fa-bell-slash" style="font-size: 48px; color: var(--text-muted); opacity: 0.3;"></i>
                    <p style="margin-top: 16px; color: var(--text-muted);">Nenhuma notificação</p>
                </div>
            `;
        } else {
            notificationHTML = notifications.map(notif => `
                <div class="alert-item ${notif.type}">
                    <div class="alert-icon">
                        <i class="fas fa-${notif.type === 'warning' ? 'exclamation-triangle' : notif.type === 'success' ? 'check-circle' : 'info-circle'}"></i>
                    </div>
                    <div class="alert-content">
                        <strong>${notif.message}</strong>
                        <span>${this.formatTime(notif.timestamp)}</span>
                    </div>
                    <time>${this.formatDate(notif.timestamp)}</time>
                </div>
            `).join('');
        }

        content.innerHTML = `
            <section class="section-heading">
                <h3>Todas as Notificações</h3>
                <button class="text-button" id="clear-notifications">
                    <i class="fas fa-trash"></i>
                    Limpar tudo
                </button>
            </section>

            <section class="panel">
                <div class="alerts-list">
                    ${notificationHTML}
                </div>
            </section>
        `;

        // Event listener para limpar notificações
        const clearBtn = document.getElementById('clear-notifications');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                if (window.notificationManager) {
                    window.notificationManager.clearAll();
                    this.renderNotifications();
                }
            });
        }
    }

    formatTime(date) {
        const now = new Date();
        const diff = Math.floor((now - date) / 1000); // segundos
        
        if (diff < 60) return 'Agora mesmo';
        if (diff < 3600) return `${Math.floor(diff / 60)} min atrás`;
        if (diff < 86400) return `${Math.floor(diff / 3600)}h atrás`;
        return `${Math.floor(diff / 86400)}d atrás`;
    }

    formatDate(date) {
        return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }
}

// Inicialização
console.log('SmartClass IoT v1.0 - Initializing...');
window.pageManager = null;

document.addEventListener('DOMContentLoaded', () => {
    window.pageManager = new PageManager();
    console.log('✓ Page Manager initialized');
});
