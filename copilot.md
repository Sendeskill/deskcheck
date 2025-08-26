# 📋 Plano de Integração - Celebration Design System da Ambev

## 🔍 Situação Atual do Projeto

### Projeto poc2-deskcheck:
- **Angular 20.2.0** com arquitetura modular bem estruturada
- **ng-zorro-antd 20.1.2** como biblioteca de componentes atual
- **SCSS** para estilização personalizada
- **ApexCharts** para visualização de dados
- Estrutura organizada: `core/`, `features/`, `layout/`, `shared/`

### Documentação Celebration Design System:
- **URL**: https://celebration-dev.ambevdevs.com.br/storybook-angular/?path=/docs/get-started-1-intro--docs
- **Pacote NPM**: Não disponível publicamente (registry privado da Ambev)

### Status da Análise:
⚠️ **Importante**: O pacote do Celebration Design System não está disponível publicamente no NPM. Provavelmente é um pacote interno da Ambev que precisa ser acessado através de um registry privado.

## 🎯 Plano de Integração Estruturado

### **Fase 1: Preparação e Acesso ao Celebration Design System**

#### 1.1 🔐 Configurar Acesso ao Registry Privado
```bash
# Configurar registry NPM privado da Ambev (exemplo)
npm config set @ambev:registry https://celebration-dev.ambevdevs.com.br/npm/
npm config set //celebration-dev.ambevdevs.com.br/npm/:_authToken <TOKEN>
```

#### 1.2 📦 Instalar Celebration Design System
```bash
# Instalar o pacote principal (nome exato a confirmar na documentação)
npm install @ambev/celebration-design-system

# Ou possíveis variações
npm install @celebration/angular
npm install @ambev/celebration-angular
```

#### 1.3 🛠️ Configurar Storybook
```bash
# Instalar Storybook específico para Angular
npx storybook@latest init

# Configurar addons para design tokens
npm install --save-dev @storybook/addon-controls @storybook/addon-docs
```

### **Fase 2: Configuração Base do Projeto**

#### 2.1 ⚙️ Atualizar angular.json
```json
{
  "styles": [
    "node_modules/@ambev/celebration-design-system/styles/index.css",
    "node_modules/@ambev/celebration-design-system/themes/ambev.css",
    "src/styles.scss"
  ],
  "scripts": [
    "node_modules/@ambev/celebration-design-system/scripts/index.js"
  ]
}
```

#### 2.2 🎨 Configurar Design Tokens
```scss
// src/styles.scss
@import '~@ambev/celebration-design-system/tokens/variables';
@import '~@ambev/celebration-design-system/tokens/mixins';

// Manter apenas customizações específicas
:root {
  // Sobrescrever tokens se necessário
  --celebration-primary-color: #your-brand-color;
}
```

#### 2.3 📱 Atualizar app.module.ts
```typescript
import { NgModule } from '@angular/core';
import { CelebrationModule } from '@ambev/celebration-design-system/angular';

@NgModule({
  declarations: [App],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    CelebrationModule, // Adicionar aqui
    AppRoutingModule,
    LayoutModule
  ],
  // ...
})
export class AppModule { }
```

### **Fase 3: Migração Gradual de Componentes**

#### 3.1 🔍 Auditoria de Componentes ng-zorro-antd
**Mapeamento sugerido:**
```typescript
// Componentes a migrar do ng-zorro-antd para Celebration
ng-zorro-antd              →  Celebration
├── nz-button             →  cel-button
├── nz-input              →  cel-input
├── nz-select             →  cel-select
├── nz-table              →  cel-table
├── nz-card               →  cel-card
├── nz-layout             →  cel-layout
├── nz-menu               →  cel-menu
└── nz-icon               →  cel-icon
```

#### 3.2 🏗️ Migração por Módulos
**Ordem de prioridade:**

1. **Layout Components** (maior impacto visual)
   - Header, Sidebar, Footer
   - Navigation, Breadcrumbs

2. **Form Components** (funcionalidade crítica)
   - Buttons, Inputs, Selects
   - Form validation

3. **Data Display** (features específicas)
   - Tables, Cards, Charts integration
   - Data visualization

### **Fase 4: Implementação Prática**

#### 4.1 🎭 Configurar Storybook Stories
```typescript
// src/stories/Button.stories.ts
import type { Meta, StoryObj } from '@storybook/angular';
import { CelButtonComponent } from '@ambev/celebration-design-system/angular';

const meta: Meta<CelButtonComponent> = {
  title: 'Celebration/Button',
  component: CelButtonComponent,
  parameters: {
    docs: {
      description: {
        component: 'Celebration Design System Button component'
      }
    }
  }
};

export default meta;
type Story = StoryObj<CelButtonComponent>;

export const Primary: Story = {
  args: {
    label: 'Primary Button',
    variant: 'primary'
  }
};
```

#### 4.2 🧪 Script de Migração Automatizada
```bash
# Criar script para migração automática de imports
# replace-imports.sh
#!/bin/bash

find src -name "*.ts" -type f -exec sed -i 's/nz-button/cel-button/g' {} \;
find src -name "*.html" -type f -exec sed -i 's/nz-button/cel-button/g' {} \;
```

### **Fase 5: Testes e Validação**

#### 5.1 ✅ Checklist de Validação
- [ ] Todos os componentes renderizam corretamente
- [ ] Responsividade mantida em todos os breakpoints
- [ ] Acessibilidade (WCAG 2.1 AA) preservada
- [ ] Performance não degradada
- [ ] Temas dark/light funcionais

#### 5.2 📊 Monitoramento de Performance
```bash
# Comparar bundle size antes/depois
npm run build -- --stats-json
npx webpack-bundle-analyzer dist/poc2-deskcheck/stats.json
```

## 🚨 Pontos de Atenção Críticos

### 1. **Acesso ao Pacote**
- Confirmar com equipe da Ambev o registry NPM correto
- Obter credenciais de acesso se necessário
- Verificar versionamento e compatibilidade

### 2. **Compatibilidade Angular 20**
- Validar se Celebration suporta Angular 20
- Verificar dependências conflitantes
- Testar em ambiente isolado primeiro

### 3. **Migração ng-zorro-antd**
- Manter ambas bibliotecas temporariamente
- Migração gradual por módulo/feature
- Documentar diferenças de API

### 4. **Customizações Existentes**
- Preservar funcionalidades específicas do projeto
- Adaptar estilos customizados aos tokens do Celebration
- Manter ApexCharts integration

## 📋 TODO List - Status do Projeto

### ✅ Concluído
- [x] Analisar documentação oficial do Celebration Design System da Ambev
- [x] Verificar disponibilidade e nome correto do pacote NPM do Celebration - Pacote não encontrado publicamente
- [x] Criar plano detalhado baseado na documentação oficial do Celebration Design System
- [x] **FASE 1.3** - Configurar Storybook no projeto Angular - ✅ Storybook já estava configurado, addon-essentials instalado
- [x] **FASE 1.1/1.2** - Investigar acesso ao registry privado - ✅ Confirmado que é registry privado, criados arquivos de configuração

### 🔄 Pendente
- [ ] Configurar Storybook no projeto Angular existente
- [ ] Instalar dependências específicas do framework Celebration
- [ ] Configurar tema e estilos do Celebration no projeto
- [ ] Migrar componentes existentes para usar componentes do Celebration
- [ ] Criar stories do Storybook para os componentes migrados
- [ ] Atualizar documentação do projeto com instruções do Celebration
- [ ] Realizar testes de integração e validação da implementação
- [ ] Instalar pacote oficial do Celebration Design System
- [ ] Configurar angular.json com estilos e scripts do Celebration
- [ ] Importar módulos do Celebration no app.module.ts
- [ ] Auditar componentes ng-zorro-antd para identificar substituições
- [ ] Migrar componentes de layout para usar Celebration
- [ ] Atualizar estilos globais com tokens do Celebration
- [ ] Configurar Storybook para documentar componentes Celebration
- [ ] Testar integração completa do Celebration Design System

## 🎯 Próximos Passos Imediatos

1. **🔐 Configurar acesso ao registry privado** - Fundamental para prosseguir
2. **📦 Instalar e testar um componente básico** - Validar integração
3. **🎨 Configurar design tokens** - Base para toda estilização

## 🎯 Status da Fase 1 - CONCLUÍDA ✅

### ✅ O que foi realizado:

#### 1.3 🛠️ Storybook - CONFIGURADO
- ✅ Storybook já estava instalado (v9.1.3)
- ✅ Instalado @storybook/addon-essentials para funcionalidades avançadas
- ✅ Configuração atualizada em .storybook/main.ts
- ✅ Stories de exemplo funcionando
- ✅ Comando disponível: `npm run storybook`

#### 1.1/1.2 🔐 Investigação do Registry Privado - CONCLUÍDA
- ✅ Confirmado: Celebration Design System é um pacote privado da Ambev
- ✅ Testados 8 possíveis nomes de pacotes - nenhum público
- ✅ Criado .npmrc.example com configurações de exemplo
- ✅ Criado script test-celebration-install.sh para testes
- ✅ Documentado processo de configuração de acesso

### 🚨 BLOQUEIO IDENTIFICADO:
**Para prosseguir para a Fase 2, precisamos:**
1. **URL do registry NPM privado da Ambev**
2. **Token de autenticação ou credenciais**
3. **Nome exato do pacote do Celebration Design System**

### 📋 Arquivos criados na Fase 1:
- `.npmrc.example` - Template de configuração do registry
- `test-celebration-install.sh` - Script de teste de pacotes
- Configuração do Storybook atualizada

### 🎯 Próximo passo:
**Obter acesso ao registry privado da Ambev ou informações sobre como instalar o pacote Celebration**

---

## 📝 Notas e Observações

### Dependências Estimadas
```json
{
  "devDependencies": {
    "@storybook/angular": "^7.x.x",
    "@storybook/addon-essentials": "^7.x.x",
    "@storybook/addon-interactions": "^7.x.x"
  },
  "dependencies": {
    "@ambev/celebration-angular": "^x.x.x", // Nome a confirmar
    "@ambev/celebration-tokens": "^x.x.x"   // Nome a confirmar
  }
}
```

### Arquivos de Configuração a Modificar
- `angular.json` - Adicionar estilos e scripts do Celebration
- `src/app/app.module.ts` - Importar módulos do Celebration
- `src/styles.scss` - Configurar design tokens
- `.storybook/main.ts` - Configurar Storybook
- `package.json` - Adicionar dependências

### Estrutura de Arquivos Sugerida
```
src/
├── stories/               # Storybook stories
│   ├── celebration/       # Stories dos componentes Celebration
│   └── migration/         # Stories de comparação ng-zorro vs Celebration
├── app/
│   ├── shared/
│   │   ├── components/    # Componentes migrados
│   │   └── celebration/   # Wrappers do Celebration
│   └── ...
└── styles/
    ├── celebration/       # Customizações do Celebration
    └── tokens/           # Design tokens personalizados
```

---

**Última atualização**: $(date)
**Responsável**: AI Assistant
**Status**: Planejamento concluído, aguardando configuração de acesso ao registry privado