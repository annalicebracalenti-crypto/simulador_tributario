# ✅ Plano de Testes - Simulador Tributário

Este documento lista todos os testes que devem ser realizados para garantir o funcionamento correto do simulador.

---

## 🧪 Testes Funcionais

### 1. Formatação de Valores Monetários

#### Teste 1.1: Valor sem vírgula
- **Entrada**: `50000` no campo Receita Bruta
- **Resultado Esperado**: Campo exibe `50.000,00`
- **Status**: ⏳ Pendente

#### Teste 1.2: Valor com vírgula
- **Entrada**: `50000,50` no campo Receita Bruta
- **Resultado Esperado**: Campo exibe `50.000,50`
- **Status**: ⏳ Pendente

#### Teste 1.3: Valor já formatado
- **Entrada**: `50.000,00` no campo (copiar/colar)
- **Resultado Esperado**: Campo mantém `50.000,00`
- **Status**: ⏳ Pendente

---

### 2. Cálculo Automático de Percentuais

#### Teste 2.1: Percentuais ISS Fixo
- **Entrada**: 
  - Receita Bruta: R$ 50.000,00
  - Serviços Hospitalares: R$ 45.000,00
  - Consultas Médicas: R$ 5.000,00
- **Resultado Esperado**:
  - Receita Bruta: 100,00%
  - Serviços Hospitalares: 90,00%
  - Consultas Médicas: 10,00%
- **Status**: ⏳ Pendente

#### Teste 2.2: Percentuais BTPS
- **Entrada**:
  - Receita Bruta: R$ 100.000,00
  - Procedimentos/Exames: R$ 70.000,00
  - Consultas: R$ 30.000,00
- **Resultado Esperado**:
  - Receita Bruta: 100,00%
  - Procedimentos/Exames: 70,00%
  - Consultas: 30,00%
- **Status**: ⏳ Pendente

#### Teste 2.3: Percentuais em tempo real
- **Ação**: Digitar valores e verificar atualização dos percentuais
- **Resultado Esperado**: Percentuais atualizam a cada caractere digitado
- **Status**: ⏳ Pendente

---

### 3. Simulações Condicionais

#### Teste 3.1: Somente ISS Fixo preenchido
- **Entrada**:
  - Quadro Laranja: Receita Bruta = R$ 50.000,00
  - Quadro Roxo: Vazio
- **Resultado Esperado**:
  - ✅ Div "simulacaoIssFixo" visível
  - ❌ Div "economiabtps" oculta
- **Status**: ⏳ Pendente

#### Teste 3.2: Somente BTPS preenchido
- **Entrada**:
  - Quadro Laranja: Vazio
  - Quadro Roxo: Receita Bruta = R$ 100.000,00
- **Resultado Esperado**:
  - ❌ Div "simulacaoIssFixo" oculta
  - ✅ Div "economiabtps" visível
- **Status**: ⏳ Pendente

#### Teste 3.3: Ambos preenchidos
- **Entrada**:
  - Quadro Laranja: Receita Bruta = R$ 50.000,00
  - Quadro Roxo: Receita Bruta = R$ 100.000,00
- **Resultado Esperado**:
  - ✅ Div "simulacaoIssFixo" visível
  - ✅ Div "economiabtps" visível
- **Status**: ⏳ Pendente

#### Teste 3.4: Ambos vazios
- **Entrada**: Não preencher nenhum dos quadros
- **Resultado Esperado**: Alert "Por favor, preencha pelo menos um dos quadros..."
- **Status**: ⏳ Pendente

---

### 4. Cálculos ISS Fixo

#### Teste 4.1: Cálculos PRÉ-Consultoria
- **Entrada**: Receita Bruta = R$ 50.000,00
- **Cálculos Esperados**:
  - Base IRPJ (32%): R$ 16.000,00
  - Base CSLL (32%): R$ 16.000,00
  - Base ISS UNIP/CSLL (32%): R$ 16.000,00
  - IRPJ (15%): R$ 2.400,00
  - Adic IRPJ (10%): R$ 1.600,00
  - CSLL (9%): R$ 1.440,00
  - ISS (5%): R$ 2.500,00
  - Total PRÉ: R$ 7.940,00
- **Status**: ⏳ Pendente

#### Teste 4.2: Cálculos PÓS-Consultoria
- **Entrada**:
  - Serviços Hospitalares: R$ 45.000,00
  - Consultas Médicas: R$ 5.000,00
  - Nº Sócios: 4
- **Cálculos Esperados**:
  - Base IRPJ (8%): R$ 3.600,00
  - Base CSLL (12%): R$ 5.400,00
  - Base ISS UNIP/CSLL (32%): R$ 1.600,00
  - Base Somada IRPJ: R$ 5.200,00
  - IRPJ (15%): R$ 780,00
  - Adic IRPJ (9%): R$ 468,00
  - Base Somada CSLL: R$ 7.000,00
  - CSLL (9%): R$ 630,00
  - ISS Fixo: R$ 833,32
  - Total PÓS: R$ 2.711,32
- **Status**: ⏳ Pendente

#### Teste 4.3: Economia ISS Fixo
- **Entrada**: Dados do teste 4.1 e 4.2
- **Resultado Esperado**:
  - Economia Mensal ISS: R$ 1.666,68
  - Economia Anual ISS: R$ 20.000,16
- **Status**: ⏳ Pendente

---

### 5. Cálculos BTPS

#### Teste 5.1: Cenário Atual (PRÉ)
- **Entrada**: Receita Bruta BTPS = R$ 100.000,00
- **Cálculos Esperados**:
  - Procedimentos/cirurgias: R$ 0,00
  - Consultas: R$ 100.000,00
  - Base Cálculo (32%): R$ 32.000,00
  - IRPJ (4,8%): R$ 4.800,00
  - Adic IRPJ (0,70%): R$ 700,00
  - CSLL (2,88%): R$ 2.880,00
  - ISS (5%): R$ 5.000,00
  - PIS (0,65%): R$ 650,00
  - COFINS (3%): R$ 3.000,00
  - Total Atual: R$ 17.030,00
  - Alíquota Efetiva: 17,03%
- **Status**: ⏳ Pendente

#### Teste 5.2: Cenário Após Mudanças (PÓS)
- **Entrada**:
  - Receita Bruta BTPS: R$ 100.000,00
  - Procedimentos/Exames: R$ 70.000,00
  - Consultas: R$ 30.000,00
- **Cálculos Esperados**:
  - Base IRPJ (8%): R$ 5.600,00
  - Base CSLL (12%): R$ 8.400,00
  - Base ISS (32%): R$ 22.400,00
  - Total Base Nova: R$ 28.000,00
  - IRPJ: R$ 4.200,00
  - Adic IRPJ: R$ 2.520,00
  - CSLL: R$ 2.772,00
  - ISS: R$ 0,00
  - PIS: R$ 650,00
  - COFINS: R$ 3.000,00
  - Total Novo: R$ 13.142,00
  - Alíquota Efetiva: 13,14%
- **Status**: ⏳ Pendente

#### Teste 5.3: Economia BTPS
- **Entrada**: Dados do teste 5.1 e 5.2
- **Resultado Esperado**:
  - Economia Mensal: R$ 3.888,00
  - Economia Anual: R$ 46.656,00
  - Economia 10 anos: R$ 466.560,00
  - Percentual Economia: 22,83%
  - Honorários (50%): R$ 1.944,00
- **Status**: ⏳ Pendente

---

### 6. Alíquotas Efetivas (ISS Fixo)

#### Teste 6.1: Alíquotas PRÉ
- **Entrada**: Receita Bruta = R$ 50.000,00
- **Resultado Esperado**:
  - IRPJ: 4,80%
  - IRPJ ADIC: 3,20%
  - CSLL: 2,88%
  - ISS: 5,00%
  - Total Federais: 14,53%
  - Total Geral: 19,53%
- **Status**: ⏳ Pendente

#### Teste 6.2: Alíquotas PÓS
- **Entrada**: Dados do teste 4.2
- **Resultado Esperado**:
  - IRPJ: 1,56%
  - IRPJ ADIC: 0,94%
  - CSLL: 1,26%
  - ISS: 1,67%
  - Total Federais: 7,41%
  - Total Geral: 9,08%
- **Status**: ⏳ Pendente

#### Teste 6.3: Benefícios
- **Entrada**: Dados dos testes 6.1 e 6.2
- **Resultado Esperado**:
  - Benefício IRPJ: 3,24%
  - Benefício IRPJ ADIC: 2,26%
  - Benefício CSLL: 1,62%
  - Benefício ISS: 3,33%
  - Benefício Total: 10,45%
- **Status**: ⏳ Pendente

---

### 7. Validações

#### Teste 7.1: Campos obrigatórios
- **Ação**: Clicar "Calcular" sem preencher nenhum campo
- **Resultado Esperado**: Alert de validação
- **Status**: ⏳ Pendente

#### Teste 7.2: Formatação CNPJ
- **Entrada**: `12345678000190`
- **Resultado Esperado**: `12.345.678/0001-90`
- **Status**: ⏳ Pendente

#### Teste 7.3: Seleção de Estado
- **Ação**: Selecionar um estado
- **Resultado Esperado**: Lista de municípios carregada
- **Status**: ⏳ Pendente

---

## 🎨 Testes de Interface

### 8. Responsividade

#### Teste 8.1: Desktop (>1024px)
- **Verificar**: Layout em colunas, tabelas completas
- **Status**: ⏳ Pendente

#### Teste 8.2: Tablet (768-1024px)
- **Verificar**: Layout adaptado, campos organizados
- **Status**: ⏳ Pendente

#### Teste 8.3: Mobile (<768px)
- **Verificar**: Layout vertical, scroll suave
- **Status**: ⏳ Pendente

---

### 9. Cores e Temas

#### Teste 9.1: Seção ISS Fixo
- **Verificar**: Fundo laranja (orange-50), borda laranja
- **Status**: ⏳ Pendente

#### Teste 9.2: Seção BTPS
- **Verificar**: Fundo roxo (purple-50), borda roxa
- **Status**: ⏳ Pendente

#### Teste 9.3: Resultados
- **Verificar**: Destaques verdes para economia
- **Status**: ⏳ Pendente

---

## 🐛 Testes de Regressão

### 10. Funcionalidades Antigas

#### Teste 10.1: Geração de PDF
- **Ação**: Gerar PDF após cálculo
- **Resultado Esperado**: Download automático do arquivo
- **Status**: ⏳ Pendente

#### Teste 10.2: API IBGE
- **Ação**: Selecionar estado e carregar municípios
- **Resultado Esperado**: Lista completa de municípios
- **Status**: ⏳ Pendente

#### Teste 10.3: ISS Fixo TOTAL automático
- **Ação**: Alterar Receita Bruta ou Nº Sócios
- **Resultado Esperado**: Campo ISS Fixo TOTAL atualiza automaticamente
- **Status**: ⏳ Pendente

---

## 🔍 Testes de Erro

### 11. Tratamento de Erros

#### Teste 11.1: Valor negativo
- **Entrada**: `-50000` em qualquer campo
- **Resultado Esperado**: Valor convertido para positivo ou mensagem de erro
- **Status**: ⏳ Pendente

#### Teste 11.2: Caracteres inválidos
- **Entrada**: `abc123` em campo numérico
- **Resultado Esperado**: Apenas números e vírgula aceitos
- **Status**: ⏳ Pendente

#### Teste 11.3: API IBGE indisponível
- **Ação**: Simular falha na API
- **Resultado Esperado**: Mensagem de erro amigável
- **Status**: ⏳ Pendente

---

## ⚡ Testes de Performance

### 12. Velocidade

#### Teste 12.1: Cálculo rápido
- **Ação**: Preencher todos os campos e calcular
- **Resultado Esperado**: Resultados exibidos em < 1 segundo
- **Status**: ⏳ Pendente

#### Teste 12.2: Atualização de percentuais
- **Ação**: Digitar valores rapidamente
- **Resultado Esperado**: Sem lag na atualização
- **Status**: ⏳ Pendente

---

## 📊 Checklist Final

Antes de considerar a versão 2.0 completa, verificar:

- [ ] Todos os testes funcionais passam
- [ ] Todas as formatações estão corretas
- [ ] Cálculos conferem com planilha de referência
- [ ] Interface responsiva em todos os tamanhos
- [ ] Sem erros no console do navegador
- [ ] PDF gerado corretamente
- [ ] README.md atualizado
- [ ] EXEMPLO_USO.md criado
- [ ] Código comentado e organizado

---

## 📝 Registro de Bugs

### Bug #1: [Título]
- **Descrição**: 
- **Como Reproduzir**: 
- **Resultado Esperado**: 
- **Resultado Atual**: 
- **Status**: 
- **Prioridade**: 

---

**Última atualização**: 28/10/2025
