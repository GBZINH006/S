# SmartClass IoT - Script de Commits Automáticos
# Execute: .\fazer_commits.ps1

Write-Host "
╔══════════════════════════════════════════════════════╗
║                                                      ║
║     🚀 SMARTCLASS IOT - COMMITS AUTOMÁTICOS 🚀      ║
║                                                      ║
╚══════════════════════════════════════════════════════╝
" -ForegroundColor Cyan

# Verifica se está no diretório correto
if (!(Test-Path "index.html")) {
    Write-Host "❌ Erro: Execute este script na pasta do projeto!" -ForegroundColor Red
    exit 1
}

# Adiciona todos os arquivos
Write-Host "📦 Adicionando todos os arquivos..." -ForegroundColor Yellow
git add .

# Faz o commit
Write-Host "💾 Criando commit..." -ForegroundColor Yellow
git commit -m "feat: SmartClass IoT - Sistema completo v1.0.0

Funcionalidades implementadas:
✓ Dashboard responsivo com 5 páginas navegáveis
✓ Design premium com glassmorphism e animações
✓ Sistema de notificações em tempo real
✓ Conexão ESP32 com modo simulação
✓ Alertas inteligentes de temperatura/umidade
✓ Código Arduino/ESP32 completo
✓ Documentação detalhada (6 guias)

Tecnologias:
- Frontend: HTML5, CSS3, JavaScript Vanilla
- Hardware: ESP32, DHT22, LDR, PIR
- API: REST com JSON
- Storage: LocalStorage
- Notificações: Desktop Notifications API

Páginas:
1. Dashboard - Métricas em tempo real
2. Analytics - Estatísticas e gráficos
3. Automation - Controle de automações
4. Notifications - Histórico de alertas
5. Settings - Configuração ESP32

Sensores:
- DHT22: Temperatura e umidade (GPIO 4)
- LDR: Luminosidade (GPIO 34)
- PIR: Presença/movimento (GPIO 5)

Documentação:
- README.md - Visão geral
- GUIA_RAPIDO.md - Tutorial português
- CONEXAO_ESP32.md - Guia técnico
- DIAGRAMA_CONEXAO.txt - Esquema visual
- INICIO_RAPIDO.txt - Setup 5 minutos
- COMO_CONFIGURAR_IP.txt - Tutorial IP
- GIT_COMMITS.md - Guia de commits

Autor: Gabriel Dutra
Ano: 2026
SmartClass IoT v1.0.0"

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Commit criado com sucesso!" -ForegroundColor Green
    
    # Cria tag
    Write-Host "`n🏷️  Criando tag v1.0.0..." -ForegroundColor Yellow
    git tag -a v1.0.0 -m "SmartClass IoT v1.0.0 - Release Inicial"
    
    Write-Host "✅ Tag criada com sucesso!" -ForegroundColor Green
    
    # Mostra resumo
    Write-Host "`n📊 RESUMO:" -ForegroundColor Cyan
    Write-Host ""
    git log --oneline -1
    Write-Host ""
    git tag
    Write-Host ""
    
    # Próximos passos
    Write-Host "✨ PRÓXIMOS PASSOS:" -ForegroundColor Green
    Write-Host ""
    Write-Host "1. Crie um repositório no GitHub"
    Write-Host "2. Execute:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "   git remote add origin https://github.com/SEU_USUARIO/smartclass-iot.git" -ForegroundColor White
    Write-Host "   git branch -M main" -ForegroundColor White
    Write-Host "   git push -u origin main" -ForegroundColor White
    Write-Host "   git push --tags" -ForegroundColor White
    Write-Host ""
    Write-Host "🎉 Seu projeto estará online!" -ForegroundColor Green
    Write-Host ""
    
} else {
    Write-Host "❌ Erro ao criar commit!" -ForegroundColor Red
    Write-Host "Execute: git status" -ForegroundColor Yellow
}
