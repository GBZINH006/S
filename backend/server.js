const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Armazena os dados dos sensores (em memória)
let sensorData = {
    temperatura: 24.7,
    umidade: 58.3,
    sensacaoTermica: 24.9,
    luminosidade: 126,
    nivelLuz: "Escuro"
};

// Armazena histórico (últimas 100 leituras)
let historico = [];
const MAX_HISTORICO = 100;

// ==========================================
// ENDPOINTS API
// ==========================================

// GET /data - Retorna dados atuais dos sensores
app.get('/data', (req, res) => {
    res.json(sensorData);
});

// POST /data - Recebe dados da placa ESP32
app.post('/data', (req, res) => {
    const { temperatura, umidade, sensacaoTermica, luminosidade, nivelLuz } = req.body;
    
    // Valida dados
    if (temperatura === undefined || umidade === undefined || luminosidade === undefined) {
        return res.status(400).json({ 
            error: 'Dados incompletos',
            required: ['temperatura', 'umidade', 'luminosidade']
        });
    }
    
    // Atualiza dados
    sensorData = {
        temperatura: parseFloat(temperatura),
        umidade: parseFloat(umidade),
        sensacaoTermica: sensacaoTermica ? parseFloat(sensacaoTermica) : null,
        luminosidade: parseInt(luminosidade),
        nivelLuz: nivelLuz || calcularNivelLuz(parseInt(luminosidade)),
        timestamp: new Date().toISOString()
    };
    
    // Adiciona ao histórico
    historico.unshift({ ...sensorData });
    if (historico.length > MAX_HISTORICO) {
        historico = historico.slice(0, MAX_HISTORICO);
    }
    
    console.log('✓ Dados recebidos:', sensorData);
    
    res.json({ 
        success: true,
        message: 'Dados atualizados com sucesso'
    });
});

// GET /historico - Retorna histórico de leituras
app.get('/historico', (req, res) => {
    const limit = parseInt(req.query.limit) || 50;
    res.json(historico.slice(0, limit));
});

// GET /status - Status da API
app.get('/status', (req, res) => {
    res.json({
        status: 'online',
        uptime: process.uptime(),
        lastUpdate: sensorData.timestamp || null
    });
});

// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

function calcularNivelLuz(luminosidade) {
    if (luminosidade < 100) return 'Escuro';
    if (luminosidade < 500) return 'Normal';
    return 'Claro';
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================

app.listen(PORT, () => {
    console.log('╔══════════════════════════════════════════════════════════════╗');
    console.log('║                                                              ║');
    console.log('║           🚀 SMARTCLASS IoT API - BACKEND REAL 🚀            ║');
    console.log('║                                                              ║');
    console.log('╚══════════════════════════════════════════════════════════════╝');
    console.log('');
    console.log(`✓ API rodando em: http://localhost:${PORT}`);
    console.log(`✓ Endpoint dados: http://localhost:${PORT}/data`);
    console.log(`✓ Endpoint histórico: http://localhost:${PORT}/historico`);
    console.log(`✓ Endpoint status: http://localhost:${PORT}/status`);
    console.log('');
    console.log('📡 Aguardando dados da placa ESP32...');
    console.log('');
    console.log('═══════════════════════════════════════════════════════════════');
});
