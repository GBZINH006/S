#!/usr/bin/env python3
"""
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║        🔌 ARDUINO UNO → API BRIDGE (Ponte USB → WiFi)       ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝

Este script:
1. Lê dados do Arduino UNO via Serial (USB)
2. Envia dados para a API via HTTP POST
3. Funciona como "ponte" entre Arduino e Backend
"""

import serial
import requests
import json
import time
import sys

# ==========================================
# CONFIGURAÇÕES - ALTERE AQUI
# ==========================================

# Porta COM do Arduino (Windows: COM3, COM4, etc)
PORTA_SERIAL = 'COM3'  # ← ALTERE se necessário

# Velocidade Serial (deve ser igual ao Arduino)
BAUD_RATE = 115200

# URL da API
API_URL = 'http://localhost:3000/data'

# ==========================================
# NÃO ALTERE DAQUI PRA BAIXO
# ==========================================

def conectar_arduino():
    """Conecta ao Arduino via Serial"""
    print("⏳ Conectando ao Arduino...")
    try:
        ser = serial.Serial(PORTA_SERIAL, BAUD_RATE, timeout=2)
        time.sleep(2)  # Aguarda Arduino resetar
        print(f"✓ Conectado em {PORTA_SERIAL} @ {BAUD_RATE} baud")
        return ser
    except serial.SerialException as e:
        print(f"❌ Erro ao conectar: {e}")
        print(f"\n💡 DICAS:")
        print(f"   • Arduino está conectado?")
        print(f"   • Porta correta? Tente: COM3, COM4, COM5...")
        print(f"   • Feche Arduino IDE Serial Monitor")
        print(f"   • Reinstale drivers CH340/FTDI")
        return None

def enviar_para_api(dados):
    """Envia dados para a API"""
    try:
        response = requests.post(API_URL, json=dados, timeout=5)
        
        if response.status_code == 200:
            print("✓ Dados enviados para API!")
            return True
        else:
            print(f"⚠️  API respondeu com código: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Erro ao enviar para API: {e}")
        print("⚠️  Certifique-se que o backend está rodando!")
        return False

def processar_linha(linha):
    """Processa linha recebida do Arduino"""
    linha = linha.strip()
    
    # Ignora linhas vazias
    if not linha:
        return
    
    # Processa dados JSON
    if linha.startswith('DATA:'):
        json_str = linha[5:]  # Remove "DATA:"
        try:
            dados = json.loads(json_str)
            
            print("\n📤 Dados recebidos do Arduino:")
            print(f"   Temperatura: {dados['temperatura']}°C")
            print(f"   Umidade: {dados['umidade']}%")
            print(f"   Luminosidade: {dados['luminosidade']} lux")
            print(f"   Nível Luz: {dados['nivelLuz']}")
            
            # Envia para API
            enviar_para_api(dados)
            print("───────────────────────────────────────────────────────────")
            
        except json.JSONDecodeError as e:
            print(f"⚠️  JSON inválido: {e}")
            
    # Processa erros
    elif linha.startswith('ERROR:'):
        print(f"❌ Arduino: {linha[6:]}")
        
    # Exibe outras mensagens
    else:
        print(f"Arduino: {linha}")

def main():
    print()
    print("╔══════════════════════════════════════════════════════════════╗")
    print("║                                                              ║")
    print("║        🔌 ARDUINO UNO → API BRIDGE (PONTE USB → WiFi)       ║")
    print("║                                                              ║")
    print("╚══════════════════════════════════════════════════════════════╝")
    print()
    print(f"📡 Configurações:")
    print(f"   Porta Serial: {PORTA_SERIAL}")
    print(f"   Baud Rate: {BAUD_RATE}")
    print(f"   API URL: {API_URL}")
    print()
    print("═══════════════════════════════════════════════════════════════")
    print()
    
    # Conecta ao Arduino
    arduino = conectar_arduino()
    
    if not arduino:
        print("\n❌ Não foi possível conectar ao Arduino!")
        print("\n💡 Para descobrir a porta correta:")
        print("   • Abra Arduino IDE")
        print("   • Tools → Port")
        print("   • Veja qual porta está selecionada (ex: COM3)")
        print("   • Altere PORTA_SERIAL no código")
        sys.exit(1)
    
    print()
    print("✓ Bridge iniciado!")
    print("✓ Aguardando dados do Arduino...")
    print()
    print("💡 Para parar: Ctrl+C")
    print()
    print("═══════════════════════════════════════════════════════════════")
    print()
    
    # Loop principal
    try:
        while True:
            if arduino.in_waiting > 0:
                linha = arduino.readline().decode('utf-8', errors='ignore')
                processar_linha(linha)
                
    except KeyboardInterrupt:
        print("\n\n⏹️  Bridge parado pelo usuário")
        arduino.close()
        sys.exit(0)
        
    except Exception as e:
        print(f"\n❌ Erro: {e}")
        arduino.close()
        sys.exit(1)

if __name__ == "__main__":
    main()
