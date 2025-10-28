# 📊 Simulador Tributário - BTPS e ISS Fixo

**Análise de Viabilidade Econômica Completa para Empresas de Serviços Médicos e Hospitalares**

Sistema web profissional para análise tributária comparativa entre cenários PRÉ e PÓS consultoria tributária, contemplando IRPJ, CSLL e ISS (BTPS vs ISS Fixo).

---

## 🎯 Objetivo

Auxiliar empresas do setor de saúde (clínicas, consultórios, hospitais) a visualizarem o impacto econômico da otimização tributária através de **duas simulações independentes**:

### 🟠 **Simulação ISS Fixo**
Compara tributação convencional (ISS por Homologação) vs otimizada (ISS Fixo Uniprofissional)
- **Cenário PRÉ**: ISS calculado sobre faturamento
- **Cenário PÓS**: ISS fixo por profissional habilitado

### 🟣 **Simulação BTPS** 
Compara BTPS atual (tudo como consultas) vs BTPS otimizada (separação procedimentos/consultas)
- **Cenário Atual**: 100% da receita tributada como consultas (base 32%)
- **Cenário Após Mudanças**: Procedimentos com bases reduzidas (8%/12%/32%) e ISS zero

> 💡 **Flexibilidade**: Use apenas uma simulação ou ambas simultaneamente conforme sua necessidade!

---

## ✨ Funcionalidades Completas

### 🎯 **NOVIDADE: Simulações Independentes e Opcionais**
- **Flexibilidade Total**: Escolha o que deseja simular:
  - ✅ **Somente ISS Fixo**: Preencha apenas o quadro laranja
  - ✅ **Somente BTPS**: Preencha apenas o quadro roxo
  - ✅ **Ambos Simultaneamente**: Preencha os dois quadros
- **Exibição Condicional**: Resultados aparecem apenas para os cenários preenchidos
- **Cálculos Independentes**: Cada simulação usa suas próprias fórmulas e bases

### 📄 Geração de Relatório em PDF
- **Botão "Gerar PDF"**: Disponível após calcular a viabilidade
- **Relatório Completo**: Documento profissional com 2 páginas incluindo:
  - Cabeçalho personalizado com dados da empresa
  - Tabela comparativa completa (PRÉ vs PÓS consultoria)
  - Destaque visual da economia anual
  - Tabela de alíquotas efetivas dos tributos
  - Observações e conclusões detalhadas
  - Rodapé com data/hora de geração
- **Nome do Arquivo**: Gerado automaticamente com nome da empresa e timestamp
- **Formatação Profissional**: Layout organizado, cores corporativas e tipografia clara

### 📋 Dados Cadastrais
- **Empresa**: Nome da empresa
- **CNPJ**: Com formatação automática (00.000.000/0000-00)
- **Estado (UF)**: Lista completa de todos os 27 estados brasileiros
- **Município**: Lista dinâmica com 5.570+ municípios via API IBGE
- **Tributação**: Lucro Presumido, Lucro Real ou Simples Nacional

### 💰 Receitas Mensais - Duas Seções Independentes

#### 🟠 **ISS Fixo (Seção Laranja)**
- **Receita Bruta (R$)**: Faturamento mensal total
  - 💡 *Exibe automaticamente: 100,00% da Receita Bruta*
- **Serviços Hospitalares (R$)**: Receitas de serviços tipicamente hospitalares
  - 💡 *Calcula automaticamente o percentual em relação à Receita Bruta*
- **Consultas Médicas (R$)**: Receitas de consultas e gestão
  - 💡 *Calcula automaticamente o percentual em relação à Receita Bruta*

#### 🟣 **BTPS (Seção Roxa)**
- **Receita Bruta (R$)**: Faturamento mensal total BTPS
  - 💡 *Exibe automaticamente: 100,00% da Receita Bruta*
- **Procedimentos/Exames (R$)**: Receitas de procedimentos cirúrgicos e exames
  - 💡 *Calcula automaticamente o percentual em relação à Receita Bruta*
- **Consultas (R$)**: Receitas de consultas
  - 💡 *Calcula automaticamente o percentual em relação à Receita Bruta*

### 💡 **Formatação Automática de Valores**
- **Digite sem vírgula**: `50000` → Sistema adiciona `,00` → `50.000,00`
- **Digite com vírgula**: `50000,50` → Sistema formata → `50.000,50`
- **Atualização em tempo real**: Percentuais calculados conforme você digita

### 🧮 Bases de Cálculo (Todas Fixas)

#### PRÉ-CONSULTORIA (Valores Fixos)
- 🔒 Base IRPJ: **32%** (fixo)
- 🔒 Base CSLL: **32%** (fixo)
- 🔒 Base ISS/CSLL: **32%** (fixo)

#### PÓS-CONSULTORIA (Valores Fixos Otimizados)
- 🔒 Base IRPJ: **8%** (fixo)
- 🔒 Base CSLL: **12%** (fixo)
- 🔒 Base IRPJ/CSLL: **32%** (fixo)

> ⚠️ **Importante**: Todas as bases de cálculo são fixas conforme legislação tributária e estratégia de planejamento fiscal para serviços médicos/hospitalares. Os valores não podem ser alterados pelo usuário.

### 📊 Alíquotas dos Tributos

#### Alíquotas Fixas (Federais)
- 🔒 **IRPJ**: 15% (fixo - sobre toda a base de cálculo)
- 🔒 **Adicional IRPJ**: 10% (fixo - **APENAS sobre o excedente de R$ 20.000**)
- 🔒 **CSLL**: 9% (fixo)

> ⚠️ **Regra do Adicional IRPJ**: O adicional de 10% só é cobrado sobre a parcela da base de cálculo que exceder R$ 20.000,00. Por exemplo:
> - Base de cálculo = R$ 15.000 → Adicional IRPJ = R$ 0,00
> - Base de cálculo = R$ 25.000 → Adicional IRPJ = (R$ 25.000 - R$ 20.000) × 10% = R$ 500,00

#### Alíquota Variável (Municipal)
- ✏️ **ISS Homologação**: 5% (editável - varia por município)

### 🔒 ISS Fixo (Uniprofissional)
- **Número de Sócios**: Quantidade de profissionais habilitados
- **ISS Fixo TOTAL**: Calculado automaticamente e atualizado em tempo real
  - Fórmula: **(ISS Homologação PRÉ ÷ 12 meses) × Número de Sócios**
  - Campo somente leitura
  - Atualiza automaticamente ao alterar: Receita Bruta, Alíquota ISS ou Número de Sócios

---

## 📈 Cálculos Realizados

### 🔀 **Sistema de Simulações Independentes**

O simulador agora funciona com **dois sistemas de cálculo separados**:
- **ISS Fixo (Seção Laranja)**: Compara PRÉ vs PÓS Consultoria usando ISS Fixo Uniprofissional
- **BTPS (Seção Roxa)**: Compara Cenário Atual vs Cenário Após Mudanças na BTPS

Você pode simular **apenas um** ou **ambos simultaneamente**!

---

### 1️⃣ **SIMULAÇÃO ISS FIXO** (Opcional)

#### 1.1 Cenário PRÉ-CONSULTORIA

**Bases de Cálculo:**
```
Base de Cálculo IRPJ = Receita Bruta (ISS Fixo) × 32%
Base de Cálculo CSLL = Receita Bruta (ISS Fixo) × 32%
Base de Cálculo ISS UNIP/CSLL = Receita Bruta (ISS Fixo) × 32%
```

**Cálculo dos Tributos:**
```
IRPJ = Base IRPJ × 15%
Adicional IRPJ = MAX(0; (Base IRPJ - 20.000) × 10%)
Total IRPJ = IRPJ + Adicional IRPJ

CSLL = Base CSLL × 9%

ISS Homologação = Receita Bruta × Alíquota ISS (editável)
```

> 💡 **Adicional IRPJ**: Só incide sobre o excedente de R$ 20.000 da base de cálculo.

**Total Pré-Consultoria:**
```
Total = IRPJ Total + CSLL + ISS Homologação
```

> ⚠️ **Importante - Fórmulas PRÉ-CONSULTORIA**: 
> - Bases IRPJ, CSLL e ISS UNIP/CSLL incidem sobre **Receita Bruta × 32%**
> - **ISS Homologação** é calculado diretamente sobre **Receita Bruta × Alíquota ISS** (não usa base de 32%)

---

#### 1.2 Cenário PÓS-CONSULTORIA (ISS Fixo)

#### Bases de Cálculo
```
Base de Cálculo IRPJ = Serviços Hospitalares × 8%
Base de Cálculo CSLL = Serviços Hospitalares × 12%
Base de Cálculo ISS UNIP/CSLL = Consultas Médicas × 32%
```

#### Cálculo dos Tributos
```
Base Somada IRPJ = Base IRPJ + Base ISS UNIP/CSLL
IRPJ = Base Somada IRPJ × 15%
Adicional IRPJ = MAX(0; (Base Somada IRPJ - 20.000) × 10%)
Total IRPJ = IRPJ + Adicional IRPJ

Base Somada CSLL = Base CSLL + Base ISS UNIP/CSLL
CSLL = Base Somada CSLL × 9%

ISS Uniprofissional = Valor por Sócio × Nº de Sócios
```

> 💡 **Adicional IRPJ**: Só incide sobre o excedente de R$ 20.000 da base somada IRPJ.

#### Total Pós-Consultoria
```
Total = IRPJ Total + CSLL + ISS Uniprofissional
```

> ⚠️ **Importante - Fórmulas PÓS-CONSULTORIA**: 
> - **IRPJ** = (Base IRPJ + Base ISS UNIP/CSLL) × 15%
> - **Adicional IRPJ** = (Base IRPJ + Base ISS UNIP/CSLL) × 9%
> - **CSLL** = (Base CSLL + Base ISS UNIP/CSLL) × 9%
> - A Base ISS UNIP/CSLL é somada tanto no IRPJ quanto no CSLL!

---

### 2️⃣ **SIMULAÇÃO BTPS** (Opcional)

#### 2.1 Cenário Atual (PRÉ-CONSULTORIA)

**Composição:**
```
Procedimentos/cirurgias = R$ 0,00 (SEMPRE ZERO no cenário atual)
Consultas = Receita Bruta BTPS (100% tratado como consultas)
```

**Bases de Cálculo:**
```
Base Cálculo IRPJ/CSLL = Consultas (Receita Bruta BTPS) × 32%
```

**Cálculo dos Tributos:**
```
IRPJ = Base Cálculo × 15% = (Receita Bruta BTPS × 32%) × 15% = 4,8%

Adicional IRPJ = SE (Base Cálculo - 20.000) > 0
                 ENTÃO (Base Cálculo - 20.000) × 10%
                 SENÃO 0
(Só incide sobre o lucro presumido que exceder R$ 20.000/mês)

CSLL = Base Cálculo × 9% = (Receita Bruta BTPS × 32%) × 9% = 2,88%
ISS = Receita Bruta BTPS × Alíquota ISS Homologação
PIS = Receita Bruta BTPS × 0,65%
COFINS = Receita Bruta BTPS × 3%
```

**Total Impostos Cenário Atual:**
```
Total = IRPJ + Adic. IRPJ + CSLL + ISS + PIS + COFINS
```

> 🔍 **Importante**: No cenário atual (PRÉ), toda a receita é considerada como "Consultas" e tributada pela base de 32%.

---

#### 2.2 Cenário Após Mudanças (PÓS-CONSULTORIA)

**Composição:**
```
Procedimentos/exames = Valor informado pelo usuário
Consultas = Valor informado pelo usuário
```

**Bases de Cálculo (Otimizadas):**
```
Base Cálculo IRPJ = Procedimentos/Exames × 8%
Base Cálculo CSLL = Procedimentos/Exames × 12%
Base Cálculo ISS = Consultas × 32%
Total Base Nova = Base IRPJ + Base ISS
```

> 💡 **Importante**: No cenário otimizado, a Base ISS é calculada sobre as **Consultas**, não sobre os Procedimentos.

**Cálculo dos Tributos:**
```
IRPJ = Total Base Nova × 15%

Adicional IRPJ = SE (Total Base Nova - 20.000) > 0
                 ENTÃO (Total Base Nova - 20.000) × 10%
                 SENÃO 0
(Só incide sobre o lucro presumido que exceder R$ 20.000/mês)

CSLL = (Base CSLL + Base ISS) × 9%
ISS = Receita Bruta BTPS × Alíquota ISS Homologação (igual ao Cenário Atual)
PIS = Receita Bruta BTPS × 0,65%
COFINS = Receita Bruta BTPS × 3%
```

**Total Impostos Cenário Novo:**
```
Total = IRPJ + Adic. IRPJ + CSLL + ISS + PIS + COFINS
```

> 💡 **Vantagem**: Com as mudanças, reduz-se a base de cálculo do IRPJ e CSLL, gerando economia nos tributos federais. O ISS permanece o mesmo em ambos os cenários.

---

#### 2.3 Economia Real BTPS

```
Economia Mensal = Total Impostos Atual - Total Impostos Novo
Economia Anual = Economia Mensal × 12
Economia em 10 Anos = Economia Anual × Fator de Valor Futuro (12,006107)
Percentual de Economia = (Economia Mensal / Total Impostos Atual) × 100
Honorários Mensais = Economia Mensal × 50%
```

> 💰 **Valor Futuro com Juros Compostos**: O cálculo da economia em 10 anos considera que a economia anual será **investida** com rendimento de **4% ao ano**. A fórmula usada é:
> ```
> Valor Futuro = Economia Anual × [((1,04)^10 - 1) / 0,04]
> Valor Futuro = Economia Anual × 12,006107
> ```
> Isso reflete o potencial real de acumulação de patrimônio ao investir a economia tributária em aplicações conservadoras (Tesouro Direto, CDI, etc.).

---

### 3️⃣ Análise de Economia (ISS Fixo)

```
Economia Mensal ISS = ISS Homologação - ISS Uniprofissional
Economia Anual ISS = Economia Mensal × 12 meses
```

---

### 4️⃣ Alíquotas Efetivas (ISS Fixo)

Para cada tributo:
```
Alíquota Efetiva PRÉ = (Valor do Tributo PRÉ-Consultoria / Receita Bruta) × 100
Alíquota Efetiva PÓS = (Valor do Tributo PÓS-Consultoria / Receita Bruta) × 100
Benefício = Alíquota Efetiva PRÉ - Alíquota Efetiva PÓS
```

**Fórmulas Específicas PRÉ-Consultoria:**
```
% IRPJ = (Valor IRPJ / Receita Bruta) × 100
% IRPJ ADIC = (Valor Adic. IRPJ / Receita Bruta) × 100
% CSLL = (Valor CSLL / Receita Bruta) × 100
% ISS = (Valor ISS Homologação / Receita Bruta) × 100
```

**Fórmulas Específicas PÓS-Consultoria:**
```
% IRPJ = (Valor IRPJ / Receita Bruta) × 100
% IRPJ ADIC = (Valor Adic. IRPJ / Receita Bruta) × 100
% CSLL = (Valor CSLL / Receita Bruta) × 100
% ISS = (Valor ISS Uniprofissional / Receita Bruta) × 100
```

**Totalizadores:**
```
Total % Federais = % IRPJ + % IRPJ ADIC + % CSLL + % PIS + % COFINS
Total % Geral = Total % Federais + % ISS
```

Tributos analisados:
- IRPJ (15%)
- IRPJ Adicional (10% PRÉ / 9% PÓS)
- CSLL (9%)
- PIS (0,65% - fixo sem variação)
- COFINS (3,00% - fixo sem variação)
- ISS (variável conforme município)
- **Total % Federais** (soma dos tributos federais)
- **Total % Geral** (federais + municipais)

---

## 📋 Resultados Apresentados

### 1. Cabeçalho Informativo
- Dados da empresa
- CNPJ
- Localização completa
- Regime tributário

### 2. Tabela Comparativa Detalhada
Estrutura de colunas:
- Descrição do item
- % e Valor Pré-Consultoria
- % e Valor Pós-Consultoria

Linhas apresentadas:
- Receita Bruta e seus componentes
- Bases de cálculo (IRPJ, CSLL, ISS)
- Tributos calculados (IRPJ, Adic. IRPJ, CSLL)
- ISS Homologação (Variável)
- ISS Uniprofissional (Fixo)
- **Total de tributos a pagar**

### 3. Destaque de Economia Anual
Banner verde com o valor total economizado em 12 meses

### 4. Tabela de Alíquotas Efetivas
Comparativo percentual completo mostrando:
- Alíquotas efetivas pré e pós consultoria
- Benefício econômico (redução percentual)
- Totalizadores por categoria (Federais + Municipais)

### 5. Geração de Relatório PDF
O botão **"Gerar PDF"** cria um documento profissional contendo:

**📄 Página 1 - Comparativo de Tributos:**
- Cabeçalho azul com título "SIMULADOR TRIBUTÁRIO"
- Seção "Dados da Empresa" com todas as informações cadastrais
- Tabela completa comparativa PRÉ vs PÓS consultoria com:
  - Receita bruta e distribuição (serviços hospitalares/consultas)
  - Bases de cálculo destacadas em cinza
  - Valores de IRPJ, Adicional IRPJ e CSLL
  - ISS Homologação e ISS Uniprofissional destacados em laranja claro
  - Total de tributos com fundo cinza e fonte maior
- Banner verde destacando a **Economia Anual com ISS Fixo**
- Economia total mensal e anual

**📄 Página 2 - Alíquotas Efetivas:**
- Cabeçalho "ALÍQUOTAS EFETIVAS DOS TRIBUTOS"
- Tabela completa com percentuais:
  - IRPJ, IRPJ ADIC, CSLL individualizados
  - PIS e COFINS (valores fixos)
  - Total % Federais (fundo cinza escuro)
  - ISS - Município
  - Total % Geral (fundo azul, destaque principal)
- Seção "OBSERVAÇÕES" com:
  - Economia total mensal e percentual
  - Detalhes do ISS Fixo Uniprofissional
  - Informação sobre bases de cálculo otimizadas
  - Aviso para consultar contador qualificado
- Rodapé com data/hora de geração e identificação do sistema

**💾 Download Automático:**
- Nome do arquivo: `Simulador_Tributario_[NomeEmpresa]_[Timestamp].pdf`
- Exemplo: `Simulador_Tributario_CLINICA_EXEMPLO_1732742835612.pdf`

---

## 🚀 Como Usar

### Passo 1: Dados Cadastrais
1. Preencha o nome da empresa
2. Informe o CNPJ
3. Selecione o Estado (UF)
4. Selecione o Município (carrega automaticamente)
5. Escolha o regime de tributação

### Passo 2: Escolha Sua Simulação

#### **Opção A: Simular Apenas ISS Fixo** 🟠
1. Preencha o quadro laranja **"Receitas Mensais - ISS Fixo"**:
   - Receita Bruta (R$)
   - Serviços Hospitalares (R$)
   - Consultas Médicas (R$)
2. Deixe o quadro roxo **"Receitas Mensais - BTPS"** em branco
3. Os percentuais são calculados automaticamente conforme você digita
4. O sistema mostrará apenas a simulação ISS Fixo nos resultados

#### **Opção B: Simular Apenas BTPS** 🟣
1. Preencha o quadro roxo **"Receitas Mensais - BTPS"**:
   - Receita Bruta (R$)
   - Procedimentos/Exames (R$)
   - Consultas (R$)
2. Deixe o quadro laranja **"Receitas Mensais - ISS Fixo"** em branco
3. Os percentuais são calculados automaticamente conforme você digita
4. O sistema mostrará apenas a economia BTPS nos resultados

#### **Opção C: Simular Ambos Simultaneamente** 🟠🟣
1. Preencha **AMBOS** os quadros:
   - Quadro laranja (ISS Fixo)
   - Quadro roxo (BTPS)
2. O sistema calculará e mostrará **ambas as simulações** independentemente

### Passo 3: Bases de Cálculo (Somente Visualização)
- **PRÉ-CONSULTORIA**: Fixas em 32% (não editável)
- **PÓS-CONSULTORIA**: Fixas em 8% IRPJ, 12% CSLL, 32% ISS (não editável)
- ℹ️ **Nota**: Estes campos são apenas informativos e não podem ser alterados

### Passo 4: Alíquotas (Somente ISS é Editável)
- **IRPJ, Adicional IRPJ e CSLL**: Fixas (somente visualização)
- **ISS Homologação**: Ajuste conforme legislação do município (padrão 5%)

### Passo 5: ISS Fixo
1. Informe o número de sócios habilitados
2. O campo **ISS Fixo TOTAL** é **calculado automaticamente** e mostra o valor total:
   - Fórmula: (ISS Homologação PRÉ ÷ 12 meses) × Número de Sócios
   - Exemplo: (R$ 2.500 ÷ 12) × 4 sócios = R$ 208,33 × 4 = R$ 833,32
   - Atualiza em tempo real quando você altera:
     - Receita Bruta
     - Alíquota ISS
     - Número de Sócios

### Passo 6: Calcular e Visualizar Resultados
1. Clique em **"Calcular Viabilidade"** para processar os dados
2. O sistema valida automaticamente:
   - ✅ Se pelo menos um quadro (ISS Fixo ou BTPS) foi preenchido
   - ❌ Mostra alerta se ambos estiverem vazios
3. Analise os resultados exibidos conforme sua escolha:
   - **ISS Fixo preenchido**: Mostra tabela comparativa PRÉ vs PÓS, economia anual ISS e alíquotas efetivas
   - **BTPS preenchido**: Mostra comparativo Cenário Atual vs Novo, economia real e percentual
   - **Ambos preenchidos**: Mostra todas as simulações completas
4. Clique em **"Gerar PDF"** (botão verde) para criar o relatório profissional:
   - Download automático do arquivo PDF
   - Nome gerado: `Simulador_Tributario_[NomeEmpresa]_[Timestamp].pdf`
   - Documento pronto para apresentação ou arquivo

---

## 📊 Exemplo Prático

### Dados de Entrada:
- **Receita Bruta**: R$ 50.000,00
- **Serviços Hospitalares**: R$ 45.000,00
- **Consultas Médicas**: R$ 5.000,00
- **Alíquota ISS**: 5%
- **Nº Sócios**: 4
- **ISS Fixo TOTAL**: R$ 833,32 (calculado automaticamente: (R$ 2.500 ÷ 12) × 4 sócios)

### Resultados PRÉ-CONSULTORIA:
- Base IRPJ (32% × R$ 50.000): R$ 16.000,00
- Base CSLL (32% × R$ 50.000): R$ 16.000,00
- Base ISS UNIP/CSLL (32% × R$ 50.000): R$ 16.000,00
- IRPJ: R$ 16.000 × 15% = R$ 2.400,00
- Adic. IRPJ: R$ 16.000 × 10% = R$ 1.600,00
- IRPJ Total: R$ 4.000,00
- CSLL: R$ 16.000 × 9% = R$ 1.440,00
- ISS Homologação: R$ 50.000 × 5% = R$ 2.500,00
- **Total: R$ 7.940,00**

### Resultados PÓS-CONSULTORIA:
- Base IRPJ (8% × R$ 45.000): R$ 3.600,00
- Base CSLL (12% × R$ 45.000): R$ 5.400,00
- Base ISS UNIP/CSLL (32% × R$ 5.000): R$ 1.600,00
- **Base Somada IRPJ** (R$ 3.600 + R$ 1.600): R$ 5.200,00
- IRPJ: R$ 5.200 × 15% = R$ 780,00
- Adic. IRPJ: R$ 5.200 × 9% = R$ 468,00
- IRPJ Total: R$ 1.248,00
- **Base Somada CSLL** (R$ 5.400 + R$ 1.600): R$ 7.000,00
- CSLL: R$ 7.000 × 9% = R$ 630,00
- ISS Uniprofissional: R$ 208,33 × 4 sócios = R$ 833,32
- **Total: R$ 2.711,32**

### Alíquotas Efetivas:

| Tributo | % PRÉ-Consultoria | % PÓS-Consultoria | Benefício |
|---------|-------------------|-------------------|-----------|
| **IRPJ** | 4,80% | 1,56% | 3,24% |
| **IRPJ ADIC** | 3,20% | 0,94% | 2,26% |
| **CSLL** | 2,88% | 1,26% | 1,62% |
| **PIS** | 0,65% | 0,65% | 0,00% |
| **COFINS** | 3,00% | 3,00% | 0,00% |
| **Total Federais** | 14,53% | 7,41% | 7,12% |
| **ISS** | 5,00% | 1,67% | 3,33% |
| **TOTAL GERAL** | 19,53% | 9,08% | 10,45% |

**Cálculos das Alíquotas Efetivas PRÉ:**
```
% IRPJ = R$ 2.400 / R$ 50.000 × 100 = 4,80%
% IRPJ ADIC = R$ 1.600 / R$ 50.000 × 100 = 3,20%
% CSLL = R$ 1.440 / R$ 50.000 × 100 = 2,88%
% ISS = R$ 2.500 / R$ 50.000 × 100 = 5,00%
Total Federais = 4,80% + 3,20% + 2,88% + 0,65% + 3,00% = 14,53%
Total Geral = 14,53% + 5,00% = 19,53%
```

**Cálculos das Alíquotas Efetivas PÓS:**
```
% IRPJ = R$ 780 / R$ 50.000 × 100 = 1,56%
% IRPJ ADIC = R$ 468 / R$ 50.000 × 100 = 0,94%
% CSLL = R$ 630 / R$ 50.000 × 100 = 1,26%
% ISS = R$ 833,32 / R$ 50.000 × 100 = 1,67%
Total Federais = 1,56% + 0,94% + 1,26% + 0,65% + 3,00% = 7,41%
Total Geral = 7,41% + 1,67% = 9,08%
```

### Economia:
- **Economia Total Mensal**: R$ 7.940,00 - R$ 2.711,32 = R$ 5.228,68
- **Economia ISS**: R$ 2.500,00 - R$ 833,32 = R$ 1.666,68
- **Economia ISS Anual**: R$ 1.666,68 × 12 = R$ 20.000,16
- **Benefício Total**: 10,45% de redução na carga tributária efetiva
- **Economia Anual Total**: R$ 5.228,68 × 12 = R$ 62.744,16

> 💡 **Observação**: Com 4 sócios, o ISS Fixo Total é R$ 833,32 (4 × R$ 208,33), gerando economia em relação ao ISS Homologação de R$ 2.500. A economia também vem da redução das bases de IRPJ e CSLL. A alíquota efetiva total reduz de 19,53% para 9,08%, representando uma economia de 53,5% na carga tributária.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica moderna
- **Tailwind CSS**: Framework CSS responsivo via CDN
- **JavaScript Vanilla**: Lógica de cálculos e manipulação DOM
- **jsPDF**: Biblioteca para geração de documentos PDF
- **jsPDF-AutoTable**: Plugin para criação de tabelas em PDF
- **API IBGE**: Integração para estados e municípios brasileiros
- **Font Awesome**: Ícones profissionais
- **Google Fonts (Inter)**: Tipografia moderna

---

## 📁 Estrutura de Arquivos

```
simulador-tributario/
├── index.html              # Interface principal
├── js/
│   ├── script.js          # Lógica de cálculos e formatação
│   └── pdf.js             # Função de geração de PDF
├── README.md              # Documentação completa
└── planilha_iss.xlsx      # Planilha de referência original
```

---

## 🔐 Validações Implementadas

- ✅ Formatação automática de CNPJ (00.000.000/0000-00)
- ✅ Formatação automática de valores monetários (R$ 1.234,56)
- ✅ Validação de receita bruta obrigatória
- ✅ Carregamento dinâmico de municípios por estado
- ✅ Campos numéricos com validação de tipo
- ✅ Percentuais configuráveis com casas decimais

---

## 📱 Responsividade

O simulador é totalmente responsivo:
- **Desktop**: Layout otimizado em múltiplas colunas
- **Tablet**: Adaptação inteligente de grid
- **Mobile**: Layout vertical com scroll suave

---

## ⚠️ Observações Importantes

### Legislação
1. **Consulte sempre um contador**: Este simulador é uma ferramenta de apoio. Decisões tributárias devem ser tomadas com profissionais habilitados.
2. **Legislação Municipal**: Valores de ISS Fixo variam por município e categoria profissional.
3. **Lucro Presumido**: Os percentuais de presunção podem variar conforme atividade.
4. **Adicional de IRPJ**: Aplicável sobre lucro que exceder R$ 20.000/mês.

### Dados
- **API IBGE**: Requer conexão com internet para carregar municípios
- **Valores Atualizados**: Mantenha alíquotas atualizadas conforme legislação vigente

---

## 🎨 Interface

### Paleta de Cores
- **Azul**: Tema principal e cabeçalhos
- **Verde**: Economia e resultados positivos
- **Amarelo**: Destaques importantes
- **Cinza**: Neutro para tabelas

### Componentes
- Cards com sombras suaves
- Tabelas com bordas e alternância de cores
- Badges e destaques visuais
- Animações suaves de transição

---

## ✅ Funcionalidades Implementadas Recentemente

- ✅ **Duas seções de receitas independentes** (ISS Fixo e BTPS)
- ✅ **Simulações opcionais e condicionais** (escolha o que simular)
- ✅ **Cálculo automático de percentuais** em tempo real
- ✅ **Formatação automática de valores monetários** (com e sem vírgula)
- ✅ **Exibição condicional de resultados** baseada nos campos preenchidos
- ✅ **Economia BTPS completa** (Cenário Atual vs Após Mudanças)
- ✅ **Fórmulas BTPS corretas** (Procedimentos R$ 0,00 no cenário atual)
- ✅ **Exportação de relatório em PDF** profissional

## 🚀 Próximas Melhorias

- [ ] **Atualizar PDF para simulações condicionais** (incluir apenas seções preenchidas)
- [ ] Gráficos comparativos (Chart.js)
- [ ] Histórico de simulações (localStorage)
- [ ] Comparação com Simples Nacional
- [ ] Cálculo de PIS e COFINS variáveis
- [ ] Banco de dados de alíquotas por município
- [ ] Projeções para diferentes cenários de crescimento
- [ ] Versão com backend e autenticação
- [ ] Relatórios personalizados para impressão

---

## 📄 Licença

Ferramenta educacional e de apoio à decisão tributária.  
Desenvolvido para auxiliar profissionais contábeis e empresários do setor de saúde.

---

## 🤝 Suporte

Para dúvidas ou sugestões sobre o simulador, consulte um profissional contábil qualificado.

---

**Desenvolvido com foco em precisão tributária e experiência do usuário** 💼📊

---

## 📝 Changelog

### Versão 2.0 (28/10/2025)
- ➕ Adicionada seção separada "Receitas Mensais - BTPS" (quadro roxo)
- ➕ Implementado sistema de simulações independentes e opcionais
- ➕ Cálculo automático de percentuais em tempo real para ambas as seções
- ➕ Formatação automática de valores monetários (aceita com e sem vírgula)
- ➕ Economia BTPS completa (Cenário Atual vs Após Mudanças)
- 🔧 Corrigidas fórmulas BTPS Cenário Atual (Procedimentos sempre R$ 0,00)
- 🔧 Corrigida Base Cálculo BTPS para usar Base ISS/CSLL PRÉ (32%)
- ✨ Exibição condicional de resultados (mostra apenas simulações preenchidas)
- 🎨 Interface aprimorada com duas seções de receitas visualmente distintas

### Versão 1.0 (2025)
- 🎉 Lançamento inicial com simulação ISS Fixo
- 📊 Tabela comparativa PRÉ vs PÓS consultoria
- 📄 Geração de relatório PDF profissional
- 🌐 Integração com API IBGE para estados e municípios
- 💰 Cálculo de economia anual e alíquotas efetivas

*Última atualização: 28/10/2025*
