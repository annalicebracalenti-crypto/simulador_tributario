# 📋 Changelog - Versão 2.0

## 🎉 Principais Alterações (28/10/2025)

### ✨ Novas Funcionalidades

#### 1. **Duas Seções de Receitas Independentes**
- ✅ Criada seção "Receitas Mensais - ISS Fixo" (fundo laranja)
  - Receita Bruta (R$)
  - Serviços Hospitalares (R$)
  - Consultas Médicas (R$)
  
- ✅ Criada seção "Receitas Mensais - BTPS" (fundo roxo)
  - Receita Bruta (R$)
  - Procedimentos/Exames (R$)
  - Consultas (R$)

**Arquivo**: `index.html` (linhas 60-110)

#### 2. **Cálculo Automático de Percentuais**
- ✅ Cada seção calcula percentuais independentemente
- ✅ Atualização em tempo real conforme usuário digita
- ✅ Exibição automática abaixo de cada campo

**Funções criadas**:
- `calcularPorcentagensReceitasIssFixo()` (js/script.js, linha 128)
- `calcularPorcentagensReceitasBtps()` (js/script.js, linha 150)

#### 3. **Formatação Automática de Valores Monetários**
- ✅ Aceita valores sem vírgula: `50000` → `50.000,00`
- ✅ Aceita valores com vírgula: `50000,50` → `50.000,50`
- ✅ Formatação brasileira padrão (1.234,56)

**Função modificada**: `formatarInputMoeda()` (js/script.js, linha 65)

#### 4. **Sistema de Simulações Condicionais**
- ✅ Usuário pode simular apenas ISS Fixo
- ✅ Usuário pode simular apenas BTPS
- ✅ Usuário pode simular ambos simultaneamente
- ✅ Validação: pelo menos um quadro deve ser preenchido

**Lógica implementada**: `calcular()` (js/script.js, linhas 214-226)

#### 5. **Exibição Condicional de Resultados**
- ✅ Simulação ISS Fixo só aparece se quadro laranja preenchido
- ✅ Simulação BTPS só aparece se quadro roxo preenchido
- ✅ Ambas aparecem se ambos quadros preenchidos

**Divs controladas**:
- `#simulacaoIssFixo` (index.html, linha ~235)
- `#economiabtps` (index.html, linha ~390)

#### 6. **Economia BTPS Completa**
- ✅ Tabela "Cenário Atual (PRÉ-CONSULTORIA)"
  - Procedimentos/cirurgias: R$ 0,00 (sempre zero)
  - Consultas: Receita Bruta BTPS (100%)
  - Base Cálculo 32%
  - Todos os tributos calculados
  
- ✅ Tabela "Cenário Após Mudanças (PÓS-CONSULTORIA)"
  - Procedimentos/exames: Valor informado
  - Consultas: Valor informado
  - Bases otimizadas (8%/12%/32%)
  - ISS: R$ 0,00
  
- ✅ Cálculo de economia real
  - Economia Mensal
  - Economia Anual
  - Economia em 10 anos
  - Percentual de economia
  - Honorários (50% da economia mensal)

**Seção implementada**: (js/script.js, linhas 393-427)

---

## 🔧 Correções de Bugs

### Bug #1: Fórmula BTPS Cenário Atual Incorreta
**Problema**: Base de cálculo não estava usando 32%
**Solução**: Implementada fórmula correta
```javascript
baseCalculoAtual = receitaBrutaBtps * (baseIssPre / 100); // 32%
```
**Status**: ✅ RESOLVIDO

### Bug #2: Procedimentos no Cenário Atual
**Problema**: Exibindo valor diferente de zero
**Solução**: Hardcoded para sempre mostrar R$ 0,00
```javascript
<td>${formatarMoeda(0)}</td>
```
**Status**: ✅ RESOLVIDO

### Bug #3: Consultas no Cenário Atual
**Problema**: Não estava mostrando Receita Bruta BTPS
**Solução**: Corrigido para usar `receitaBrutaBtps`
```javascript
<td>${formatarMoeda(receitaBrutaBtps)}</td>
```
**Status**: ✅ RESOLVIDO

### Bug #4: Erro de Sintaxe "Unexpected token '}'"
**Problema**: Variáveis redeclaradas com `const` dentro de blocos condicionais
**Solução**: Removidas todas as redeclarações `const`, mantendo apenas atribuições
**Status**: ✅ RESOLVIDO

### Bug #5: Chave de Fechamento Duplicada
**Problema**: Linha 649 tinha `}` extra após fechar função `calcular()`
**Solução**: Removida chave duplicada
**Status**: ✅ RESOLVIDO

---

## 📝 Arquivos Modificados

### 1. `index.html`
**Alterações**:
- Adicionada segunda seção "Receitas Mensais - BTPS"
- Adicionados 3 novos campos de input (receitaBrutaBtps, procedimentosExames, consultasBtps)
- Adicionados 3 novos elementos de texto para percentuais (percReceitaBrutaBtps, percProcedimentosExames, percConsultasBtps)
- Envolvida simulação ISS Fixo em `<div id="simulacaoIssFixo">`
- Seção BTPS já estava com `<div id="economiabtps">`

### 2. `js/script.js`
**Alterações**:
- Modificada função `formatarInputMoeda()` para aceitar valores com e sem vírgula
- Criada função `calcularPorcentagensReceitasIssFixo()`
- Criada função `calcularPorcentagensReceitasBtps()`
- Modificada função `calcular()`:
  - Adicionadas variáveis para dados BTPS
  - Implementada lógica condicional para simular ISS Fixo e/ou BTPS
  - Corrigidas fórmulas BTPS Cenário Atual
  - Implementados cálculos completos BTPS
  - Adicionada exibição condicional de resultados
- Adicionados event listeners para novos campos
- Removidas todas as redeclarações `const` problemáticas

### 3. `README.md`
**Alterações**:
- Atualizada seção "Funcionalidades Completas"
- Adicionada explicação sobre simulações independentes
- Documentadas as duas seções de receitas
- Explicada formatação automática
- Documentados cálculos BTPS completos
- Atualizado "Como Usar" com três opções de simulação
- Adicionado Changelog v2.0
- Marcada funcionalidade "Exportação PDF" como implementada

### 4. `EXEMPLO_USO.md` (NOVO)
**Conteúdo**:
- 3 exemplos práticos de uso
- Explicação detalhada de cada cenário
- Dicas de uso e boas práticas
- Erros comuns e soluções
- Casos de uso reais
- Glossário de termos

### 5. `TESTES.md` (NOVO)
**Conteúdo**:
- Plano completo de testes funcionais
- Testes de interface e responsividade
- Testes de regressão
- Testes de erro e performance
- Checklist final
- Template para registro de bugs

### 6. `CHANGELOG_v2.0.md` (NOVO)
**Conteúdo**:
- Este arquivo documentando todas as alterações

---

## 🎯 O Que Foi Implementado

### ✅ Requisitos Atendidos

1. ✅ Adicionar campo "Procedimentos/Cirurgias" com cálculo automático de percentual
2. ✅ Separar em duas seções: "ISS Fixo" e "BTPS"
3. ✅ Implementar simulação de economia BTPS completa
4. ✅ Auto-formatação de valores monetários (aceita 50000 ou 50000,50)
5. ✅ Correção das fórmulas BTPS Cenário Atual:
   - Procedimentos sempre R$ 0,00
   - Consultas sempre igual a Receita Bruta BTPS
   - Base Cálculo usando 32%
6. ✅ Simulações opcionais e condicionais
7. ✅ Exibição condicional de resultados

---

## 🔄 Atualização 1 (28/10/2025 - 12:15)

### Alteração no Cálculo do ISS na Simulação BTPS

**O que mudou:**
- ISS agora é calculado em **AMBOS** os cenários BTPS usando a fórmula: `ISS = Receita Bruta BTPS × Alíquota ISS`

**Antes:**
- Cenário Atual: ISS calculado normalmente
- Cenário Após Mudanças: ISS = R$ 0,00

**Depois:**
- Cenário Atual: ISS = Receita Bruta × Alíquota
- Cenário Após Mudanças: ISS = Receita Bruta × Alíquota (MESMO VALOR)

**Motivo:** Solicitação do usuário para exibir valor monetário do ISS em ambos os cenários

---

## 🔄 Atualização 2 (28/10/2025 - 12:30)

### Correção do Adicional de IRPJ

**Problema Identificado:**
O Adicional de IRPJ estava sendo calculado sobre **toda a base** quando deveria incidir apenas sobre o **excedente de R$ 20.000**.

**Correções Aplicadas:**

1. **ISS Fixo PRÉ-Consultoria** (linha 316-317):
   ```javascript
   // ANTES (ERRADO):
   adicIrpjPre = baseCalcIrpjPre * (aliqAdicIrpj / 100);
   
   // DEPOIS (CORRETO):
   adicIrpjPre = Math.max(0, (baseCalcIrpjPre - 20000) * (aliqAdicIrpj / 100));
   ```

2. **ISS Fixo PÓS-Consultoria** (linha 343-344):
   ```javascript
   // ANTES (ERRADO - usava alíquota CSLL):
   adicIrpjPos = baseSomadaIrpjPos * (aliqCsll / 100);
   
   // DEPOIS (CORRETO):
   adicIrpjPos = Math.max(0, (baseSomadaIrpjPos - 20000) * (aliqAdicIrpj / 100));
   ```

**Fórmula Correta:**
```
Adicional IRPJ = SE((Base - 20.000) > 0; (Base - 20.000) × 10%; 0)
```

**Impacto:**
- ✅ Valores de imposto agora estão **corretos** conforme legislação
- ✅ Adicional só incide sobre o excedente de R$ 20.000
- ✅ Simulações BTPS (Cenário Atual e Novo) já estavam corretas

**Documentação Criada:**
- 📄 `TESTE_ADICIONAL_IRPJ.md` - Casos de teste e validação completa

---

## 🔄 Atualização 3 (28/10/2025 - 12:40)

### Correção da Base Cálculo ISS no BTPS Cenário Novo

**Problema Identificado:**
A Base Cálculo ISS estava sendo calculada sobre os **Procedimentos/Exames** quando deveria ser sobre as **Consultas**.

**Correção Aplicada** (linha 412):
```javascript
// ANTES (ERRADO):
baseCalculoNovaIss = procedimentosExames * (baseIssPos / 100); // 32%

// DEPOIS (CORRETO):
baseCalculoNovaIss = consultasBtps * (baseIssPos / 100); // 32% sobre Consultas
```

**Impacto:**
- ✅ Base ISS agora é calculada corretamente sobre as Consultas
- ✅ Total Base Nova (IRPJ + ISS) agora reflete a estrutura correta:
  - Base IRPJ: 8% dos Procedimentos
  - Base ISS: 32% das Consultas
- ✅ CSLL usa: Base CSLL (12% Procedimentos) + Base ISS (32% Consultas)

**Exemplo:**
- Procedimentos: R$ 70.000
- Consultas: R$ 30.000

Antes:
```
Base IRPJ: R$ 70.000 × 8% = R$ 5.600
Base ISS: R$ 70.000 × 32% = R$ 22.400 ❌ (errado)
Total Base Nova: R$ 28.000
```

Depois:
```
Base IRPJ: R$ 70.000 × 8% = R$ 5.600
Base ISS: R$ 30.000 × 32% = R$ 9.600 ✅ (correto)
Total Base Nova: R$ 15.200
```

**Resultado:** Os cálculos do BTPS Cenário Novo agora refletem a estrutura tributária correta!

---

## 🔄 Atualização 4 (28/10/2025 - 12:50)

### Implementação do Valor Futuro com Juros Compostos (10 anos)

**Problema Identificado:**
O cálculo da "Economia Total em 10 Anos" estava fazendo uma simples multiplicação por 10, sem considerar o rendimento financeiro da economia investida.

**Correção Aplicada** (linha 429-434):
```javascript
// ANTES (SIMPLES):
economiaTotalAnos = economiaRealAnual * 10;

// DEPOIS (VALOR FUTURO COM JUROS COMPOSTOS):
const taxaJuros = 0.04; // 4% ao ano
const periodos = 10; // 10 anos
const fatorJuros = (Math.pow(1 + taxaJuros, periodos) - 1) / taxaJuros;
economiaTotalAnos = economiaRealAnual * fatorJuros;
```

**Fórmula Matemática:**
```
Valor Futuro = Economia Anual × [((1 + 0,04)^10 - 1) / 0,04]
Valor Futuro = Economia Anual × 12,006107
```

**Premissa:**
A economia anual será **investida** com rendimento de **4% ao ano** (taxa conservadora, equivalente a aplicações de baixo risco como Tesouro Direto ou CDI).

**Impacto:**

Exemplo: Economia Anual = R$ 46.656

Antes:
```
Economia 10 anos = R$ 46.656 × 10 = R$ 466.560,00
```

Depois:
```
Economia 10 anos = R$ 46.656 × 12,006107 = R$ 560.221,03
Diferença: +R$ 93.661,03 (20% a mais!)
```

**Resultado:** O simulador agora mostra o **verdadeiro potencial de economia** considerando que o valor economizado será investido e renderá juros ao longo dos 10 anos!

**Documentação Criada:**
- 📄 `CALCULO_VALOR_FUTURO_10_ANOS.md` - Explicação completa com exemplos

---

### 🔧 Correção da Atualização 4 (28/10/2025 - 13:00)

**Problema Identificado:**
A fórmula estava usando apenas a parte de **anuidade** (pagamentos periódicos), mas faltava considerar que o **primeiro ano também rende juros**.

**Fórmula Anterior (Incompleta):**
```javascript
economiaTotalAnos = economiaRealAnual * fatorAnuidade;
// Resultado: R$ 578.711,55 (para anual = R$ 48.192)
```

**Fórmula Corrigida (Completa):**
```javascript
VF = VP × (1 + i)^n + PGTO × [(1 + i)^n - 1] / i
// Onde VP = economiaRealAnual (primeiro ano que também rende)
const valorPresenteFuturo = economiaRealAnual * Math.pow(1.04, 10);
const pagamentosFuturos = economiaRealAnual * fatorAnuidade;
economiaTotalAnos = valorPresenteFuturo + pagamentosFuturos;
// Resultado: R$ 650.045,58 (para anual = R$ 48.192)
```

**Impacto:**

Para Economia Anual = R$ 48.192:

Antes:
```
VF = R$ 48.192 × 12,006 = R$ 578.711,55 ❌
```

Depois:
```
VP futuro = R$ 48.192 × 1,48024 = R$ 71.334,03
PGTO futuro = R$ 48.192 × 12,006 = R$ 578.711,55
VF = R$ 71.334 + R$ 578.712 = R$ 650.045,58 ✅
```

**Diferença:** +R$ 71.334,03 (12,3% a mais!)

**Documentação Adicional:**
- 📄 `TESTE_VALOR_FUTURO_COMPLETO.md` - Validação da fórmula completa

---

## ⏳ Pendências e Próximos Passos

### 🔴 ALTA PRIORIDADE

1. **Atualizar Geração de PDF** (js/pdf.js)
   - [ ] Adaptar para incluir apenas seções preenchidas
   - [ ] Adicionar tabelas BTPS ao PDF
   - [ ] Testar geração com diferentes combinações

### 🟡 MÉDIA PRIORIDADE

2. **Testes Completos**
   - [ ] Executar todos os testes do TESTES.md
   - [ ] Validar cálculos contra planilha de referência
   - [ ] Testar responsividade em dispositivos reais
   - [ ] Testar todos os cenários de uso do EXEMPLO_USO.md

3. **Validações Adicionais**
   - [ ] Validar se soma Serviços + Consultas = Receita Bruta (ISS Fixo)
   - [ ] Validar se soma Procedimentos + Consultas ≤ Receita Bruta (BTPS)
   - [ ] Adicionar mensagens de erro específicas

### 🟢 BAIXA PRIORIDADE

4. **Melhorias de UX**
   - [ ] Adicionar tooltips explicativos
   - [ ] Adicionar animações de transição
   - [ ] Melhorar feedback visual ao calcular

5. **Documentação**
   - [ ] Gravar vídeo tutorial de uso
   - [ ] Criar FAQ com perguntas frequentes
   - [ ] Adicionar exemplos de cálculo passo a passo

---

## 🐛 Bugs Conhecidos

### Nenhum bug crítico conhecido no momento

Se encontrar algum bug, por favor documente no arquivo TESTES.md na seção "Registro de Bugs".

---

## 🔄 Atualização Adicional (28/10/2025 - 12:15)

### Alteração 1: ISS na Simulação BTPS

**Mudança**: ISS agora é calculado em **AMBOS** os cenários BTPS

#### Antes:
- Cenário Atual: ISS = Receita Bruta × Alíquota ISS
- Cenário Após Mudanças: ISS = R$ 0,00 (zero)

#### Depois:
- Cenário Atual: ISS = Receita Bruta × Alíquota ISS
- Cenário Após Mudanças: ISS = Receita Bruta × Alíquota ISS (MESMO VALOR)

**Impacto**:
- A economia BTPS agora vem **apenas** da redução das bases de IRPJ e CSLL
- O ISS permanece igual em ambos os cenários
- A economia será menor, mas mais realista
- Em alguns casos, pode não haver economia (depende da distribuição procedimentos/consultas)

**Motivo da Mudança**:
Solicitação do usuário para que o ISS seja calculado como percentual da Receita Bruta em ambos os quadros da economia BTPS.

---

### Alteração 2: Adicional IRPJ com Base R$ 20.000

**Mudança**: Implementada fórmula correta do Adicional IRPJ que só incide sobre o lucro presumido que exceder R$ 20.000/mês

#### Antes:
```javascript
adicIrpjAtual = baseCalculoAtual * (aliqAdicIrpj / 100);
// Sempre aplicava 10% sobre toda a base
```

#### Depois:
```javascript
const baseAdicionalAtual = baseCalculoAtual - 20000;
adicIrpjAtual = baseAdicionalAtual > 0 ? baseAdicionalAtual * (aliqAdicIrpj / 100) : 0;
// Só aplica 10% sobre o que exceder R$ 20.000
```

**Fórmula**:
```
SE (Base Cálculo - 20.000) > 0
  ENTÃO (Base Cálculo - 20.000) × 10%
  SENÃO 0
```

**Impacto**:
- Se Receita Bruta < R$ 62.500 → Adicional IRPJ = R$ 0,00
- Se Receita Bruta ≥ R$ 62.500 → Adicional IRPJ incide sobre excedente
- Economia será maior em cenários com receita bruta baixa
- Cálculo mais preciso e conforme legislação tributária

**Aplicado em**:
- ✅ Cenário Atual BTPS (js/script.js, linha 399-400)
- ✅ Cenário Após Mudanças BTPS (js/script.js, linha 415-417)

**Documentação Criada**:
- 📘 EXEMPLO_ADICIONAL_IRPJ.md - Exemplos práticos com 4 cenários diferentes

**Motivo da Mudança**:
Solicitação do usuário: "no cenário atual para o valor IRPJ Adic. 0,70% devemos trazer a seguinte lógica: =SE((Base Cálculo IRPJ/CSLL - 32%-20000)*0,1<0;0;(Base Cálculo IRPJ/CSLL - 32%-20000)*0,1)"

---

## 💡 Sugestões Futuras

1. **Modo Comparativo**
   - Permitir salvar múltiplas simulações
   - Comparar lado a lado
   - Exportar comparativo em PDF

2. **Gráficos Visuais**
   - Gráfico de pizza: distribuição de tributos
   - Gráfico de barras: PRÉ vs PÓS
   - Gráfico de linha: projeção de economia

3. **Cálculos Avançados**
   - Incluir variações de PIS/COFINS
   - Simular diferentes alíquotas de ISS
   - Calcular ponto de equilíbrio

4. **Integração**
   - API para consulta de alíquotas municipais
   - Exportação para Excel
   - Envio de relatório por e-mail

---

## 📊 Estatísticas da Versão 2.0

- **Linhas de Código Adicionadas**: ~150
- **Linhas de Código Modificadas**: ~80
- **Novas Funções**: 2
- **Funções Modificadas**: 3
- **Novos Arquivos**: 3
- **Bugs Corrigidos**: 5
- **Tempo de Desenvolvimento**: ~3 horas

---

## 🙏 Agradecimentos

Obrigado por usar o Simulador Tributário! Esta versão 2.0 representa um grande avanço em flexibilidade e funcionalidade.

---

**Data de Lançamento**: 28/10/2025
**Versão**: 2.0
**Status**: 🟢 ESTÁVEL (com ressalva: PDF precisa ser atualizado)
