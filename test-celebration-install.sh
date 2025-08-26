#!/bin/bash

# Script para testar instalação do Celebration Design System
# Este script tenta diferentes possibilidades de nome e localização do pacote

echo "🔍 Testando diferentes possibilidades de instalação do Celebration Design System..."

# Possíveis nomes de pacotes para testar
packages=(
    "@ambev/celebration"
    "@ambev/celebration-design-system" 
    "@ambev/celebration-angular"
    "@celebration/angular"
    "@celebration/design-system"
    "@celebration/components"
    "celebration-design-system"
    "ambev-celebration"
)

echo "📦 Testando disponibilidade dos pacotes..."

for package in "${packages[@]}"; do
    echo "Testando: $package"
    npm view $package > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        echo "✅ $package - ENCONTRADO!"
        npm view $package versions --json | tail -5
    else
        echo "❌ $package - Não encontrado no registry público"
    fi
    echo "---"
done

echo ""
echo "📋 PRÓXIMOS PASSOS:"
echo "1. Se nenhum pacote foi encontrado, precisamos configurar acesso ao registry privado"
echo "2. Consulte a equipe da Ambev sobre:"
echo "   - URL do registry NPM privado"
echo "   - Credenciais de acesso"
echo "   - Nome exato do pacote"
echo "3. Use o arquivo .npmrc.example como base para configuração"

echo ""
echo "🔧 PARA CONFIGURAR ACESSO PRIVADO:"
echo "1. cp .npmrc.example .npmrc"
echo "2. Edite .npmrc com as credenciais reais"
echo "3. Execute: npm install [nome-do-pacote-correto]"