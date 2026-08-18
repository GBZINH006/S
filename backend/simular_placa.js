const http = require('http');

// ==========================================
// SIMULADOR DE PLACA ESP32
// ==========================================

const API_URL = 'http://localhost:3000/data';
const INTERVALO = 5000; // 5 segundos

// Dados base
let dados = {
    temperatura: 23.5,
    umidade: 58.0,
    sensacaoTermica: 24.0,
    luminosidade: 350,
    nivelLuz: 'Normal'
};

console.log('╔══════════════════════════════════════════════════════════════╗');
console.log('║                                                              ║');
console.log('║        🤖 SIMULADOR DE PLACA ESP32 - PARA TESTES 🤖         ║');
console.log('║                                                              ║');
console.log('╚══════════════════════════════════════════════════════════════╝');
console.log('');
console.log('⚠️  ATENÇÃO: Este é um SIMULADOR para testar o dashboard');
console.log('   Usa dados fictícios que variam automaticamente');
console.log('');
console.log(`✓ Enviando dados para: ${API_URL}`);
console.log(`✓ Intervalo: ${INTERVALO/1000} segundos`);
console.log('');
console.log('═══════════════════════════════════════════════════════════════');
console.log('📡 Iniciando envio de dados simulados...');
console.log('');

function gerarDados() {
    // Varia os dados de forma realista
    dados.temperatura += (Math.random() - 0.5) * 0.8;
    dados.umidade += (Math.random() - 0.5) * 3;
    dados.luminosidade += (Math.random() - 0.5) * 100;
    
    // Mantém valores realistas
    dados.temperatura = Math.max(18, Math.min(32, dados.temperatura));
    dados.umidade = Math.max(30, Math.min(80, dados.umidade));
    dados.luminosidade = Math.max(0, Math.min(1000, dados.luminosidade));
    
    // Calcula sensação térmica
    dados.sensacaoTermica = dados.temperatura + (dados.umidade / 100) * 2;
    
    // Define nível de luz
    if (dados.luminosidade < 100) {
        dados.nivelLuz = 'Escuro';
    } else if (dados.luminosidade < 500) {
        dados.nivelLuz = 'Normal';
    } else {
        dados.nivelLuz = 'Claro';
    }
    
    return {
        temperatura: parseFloat(dados.temperatura.toFixed(1)),
        umidade: parseFloat(dados.umidade.toFixed(1)),
        sensacaoTermica: parseFloat(dados.sensacaoTermica.toFixed(1)),
        luminosidade: Math.round(dados.luminosidade),
        nivelLuz: dados.nivelLuz
    };
}

function enviarDados() {
    const dadosAtual = gerarDados();
    const json = JSON.stringify(dadosAtual);
    
    console.log('📤 Enviando dados:');
    console.log(`   Temperatura: ${dadosAtual.temperatura}°C`);
    console.log(`   Umidade: ${dadosAtual.umidade}%`);
    console.log(`   Luminosidade: ${dadosAtual.luminosidade} lux`);
    console.log(`   Nível Luz: ${dadosAtual.nivelLuz}`);
    
    const options = {
        hostname: 'localhost',
        port: 3000,
        path: '/data',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(json)
        }
    };
    
    const req = http.request(options, (res) => {
        let responseData = '';
        
        res.on('data', (chunk) => {
            responseData += chunk;
        });
        
        res.on('end', () => {
            if (res.statusCode === 200) {
                console.log('✓ Dados enviados com sucesso!');
            } else {
                console.log(`⚠️  Resposta HTTP: ${res.statusCode}`);
            }
            console.log('───────────────────────────────────────────────────────────');
            console.log('');
        });
    });
    
    req.on('error', (error) => {
        console.log('❌ Erro ao enviar dados:', error.message);
        console.log('⚠️  Certifique-se que o backend está rodando!');
        console.log('   Execute: npm start');
        console.log('───────────────────────────────────────────────────────────');
        console.log('');
    });
    
    req.write(json);
    req.end();
}

// Primeira execução imediata
enviarDados();

// Envia dados no intervalo definido
setInterval(enviarDados, INTERVALO);

console.log('💡 DICA: Para parar o simulador, pressione Ctrl+C');
console.log('');
