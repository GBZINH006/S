/* =========================================================
   SMARTCLASS IoT — NOTIFICATION MANAGER
   ========================================================= */

class NotificationManager {
    constructor() {
        this.notifications = [];
        this.maxNotifications = 50;
        this.init();
    }

    init() {
        // Solicita permissão para notificações do navegador
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }

        // Carrega notificações salvas
        this.loadFromStorage();
        
        console.log('✓ Notification Manager initialized');
    }

    addNotification(notification) {
        const notif = {
            id: Date.now(),
            type: notification.type || 'info', // success, warning, info
            message: notification.message,
            timestamp: notification.timestamp || new Date()
        };

        this.notifications.unshift(notif);

        // Limita o número de notificações
        if (this.notifications.length > this.maxNotifications) {
            this.notifications = this.notifications.slice(0, this.maxNotifications);
        }

        // Salva no localStorage
        this.saveToStorage();

        // Atualiza UI
        this.updateBadge();
        this.renderAlerts();

        // Mostra notificação do navegador
        this.showBrowserNotification(notif);

        return notif;
    }

    showBrowserNotification(notification) {
        if ('Notification' in window && Notification.permission === 'granted') {
            const desktopNotif = new Notification('SmartClass IoT', {
                body: notification.message,
                icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%2338bdf8" width="100" height="100" rx="20"/><text x="50" y="70" font-size="60" text-anchor="middle" fill="white">S</text></svg>',
                badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle fill="%2338bdf8" cx="50" cy="50" r="50"/></svg>',
                tag: notification.id,
                requireInteraction: notification.type === 'warning'
            });

            desktopNotif.onclick = () => {
                window.focus();
                if (window.pageManager) {
                    window.pageManager.showPage('notifications');
                }
                desktopNotif.close();
            };
        }
    }

    updateBadge() {
        const badge = document.querySelector('.notification-badge');
        const topbarBadge = document.getElementById('notification-count');
        const sidebarBadge = document.getElementById('sidebar-notification-count');
        const buttonBadge = document.querySelector('.button-badge');
        
        const count = this.notifications.length;
        
        if (badge) {
            badge.textContent = count > 99 ? '99+' : count;
            badge.style.display = count > 0 ? 'grid' : 'none';
        }

        if (topbarBadge) {
            topbarBadge.textContent = count > 99 ? '99+' : count;
            topbarBadge.style.display = count > 0 ? 'grid' : 'none';
        }

        if (sidebarBadge) {
            sidebarBadge.textContent = count > 99 ? '99+' : count;
            sidebarBadge.style.display = count > 0 ? 'grid' : 'none';
        }

        if (buttonBadge) {
            buttonBadge.textContent = count > 99 ? '99+' : count;
            buttonBadge.style.display = count > 0 ? 'grid' : 'none';
        }
    }

    renderAlerts() {
        const alertsList = document.getElementById('alerts-list');
        if (!alertsList) return;

        const recentAlerts = this.notifications.slice(0, 5);

        if (recentAlerts.length === 0) {
            alertsList.innerHTML = `
                <div style="text-align: center; padding: 30px 20px;">
                    <i class="fas fa-bell-slash" style="font-size: 32px; color: var(--text-muted); opacity: 0.3;"></i>
                    <p style="margin-top: 12px; color: var(--text-muted); font-size: 12px;">Nenhum alerta recente</p>
                </div>
            `;
            return;
        }

        alertsList.innerHTML = recentAlerts.map(notif => `
            <div class="alert-item ${notif.type}">
                <div class="alert-icon">
                    <i class="fas fa-${this.getIconForType(notif.type)}"></i>
                </div>
                <div class="alert-content">
                    <strong>${notif.message}</strong>
                    <span>${this.formatTime(notif.timestamp)}</span>
                </div>
                <time>${this.formatDate(notif.timestamp)}</time>
            </div>
        `).join('');
    }

    getIconForType(type) {
        const icons = {
            success: 'check-circle',
            warning: 'exclamation-triangle',
            info: 'info-circle',
            error: 'times-circle'
        };
        return icons[type] || 'bell';
    }

    formatTime(date) {
        const timestamp = new Date(date);
        const now = new Date();
        const diff = Math.floor((now - timestamp) / 1000);
        
        if (diff < 60) return 'Agora mesmo';
        if (diff < 3600) return `${Math.floor(diff / 60)} min atrás`;
        if (diff < 86400) return `${Math.floor(diff / 3600)}h atrás`;
        return `${Math.floor(diff / 86400)}d atrás`;
    }

    formatDate(date) {
        const timestamp = new Date(date);
        return timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    }

    clearAll() {
        this.notifications = [];
        this.saveToStorage();
        this.updateBadge();
        this.renderAlerts();
    }

    saveToStorage() {
        try {
            localStorage.setItem('smartclass_notifications', JSON.stringify(this.notifications));
        } catch (e) {
            console.error('Failed to save notifications:', e);
        }
    }

    loadFromStorage() {
        try {
            const saved = localStorage.getItem('smartclass_notifications');
            if (saved) {
                this.notifications = JSON.parse(saved);
                this.updateBadge();
            }
        } catch (e) {
            console.error('Failed to load notifications:', e);
            this.notifications = [];
        }
    }
}

// Inicialização
window.notificationManager = null;

document.addEventListener('DOMContentLoaded', () => {
    window.notificationManager = new NotificationManager();
});
