# 📘 Exemplos de Uso - Simulador Tributário

Este documento apresenta exemplos práticos de como usar o simulador nas diferentes situações.

---

## 🟠 Exemplo 1: Simulação APENAS ISS Fixo

### Quando Usar
Ideal para empresas que desejam avaliar a viabilidade de migrar do ISS por Homologação para ISS Fixo Uniprofissional.

### Dados de Entrada

**Dados Cadastrais:**
- Empresa: Clínica Saúde Total Ltda
- CNPJ: 12.345.678/0001-90
- Município: São Paulo - SP
- Tributação: Lucro Presumido

**Receitas Mensais - ISS Fixo (Quadro Laranja):**
- Receita Bruta: R$ 50.000,00 (100%)
- Serviços Hospitalares: R$ 45.000,00 (90%)
- Consultas Médicas: R$ 5.000,00 (10%)

**Receitas Mensais - BTPS (Quadro Roxo):**
- ❌ Deixar todos os campos em branco

**Alíquotas:**
- ISS Homologação: 5%

**ISS Fixo:**
- Número de Sócios: 4
- ISS Fixo TOTAL: R$ 833,32 (calculado automaticamente)

### Resultado Esperado

O sistema exibirá **APENAS a simulação ISS Fixo**:

✅ **Tabela Comparativa PRÉ vs PÓS Consultoria**
✅ **Economia Anual com ISS Fixo: R$ 20.000,16**
✅ **Tabela de Alíquotas Efetivas**

❌ A seção "Economia BTPS" permanecerá oculta

### Economia Calculada
- **ISS PRÉ**: R$ 2.500,00/mês
- **ISS PÓS**: R$ 833,32/mês
- **Economia Mensal ISS**: R$ 1.666,68
- **Economia Anual**: R$ 20.000,16

---

## 🟣 Exemplo 2: Simulação APENAS BTPS

### Quando Usar
Ideal para empresas que já possuem BTPS e desejam avaliar o impacto de reclassificar procedimentos para otimizar a base de cálculo.

### Dados de Entrada

**Dados Cadastrais:**
- Empresa: Centro Médico Especializado
- CNPJ: 98.765.432/0001-10
- Município: Rio de Janeiro - RJ
- Tributação: Lucro Presumido

**Receitas Mensais - ISS Fixo (Quadro Laranja):**
- ❌ Deixar todos os campos em branco

**Receitas Mensais - BTPS (Quadro Roxo):**
- Receita Bruta: R$ 100.000,00 (100%)
- Procedimentos/Exames: R$ 70.000,00 (70%)
- Consultas: R$ 30.000,00 (30%)

**Alíquotas:**
- ISS Homologação: 5%

### Resultado Esperado

O sistema exibirá **APENAS a simulação BTPS**:

✅ **Tabela BTPS Cenário Atual (PRÉ-Consultoria)**
- Procedimentos/cirurgias: R$ 0,00
- Consultas: R$ 100.000,00 (toda receita)
- Base Cálculo 32%: R$ 32.000,00

✅ **Tabela BTPS Cenário Após Mudanças (PÓS-Consultoria)**
- Procedimentos/exames: R$ 70.000,00
- Consultas: R$ 30.000,00
- Bases otimizadas: 8%/12%/32%
- ISS: R$ 0,00

✅ **Economia Real Mensal e Anual**

❌ A tabela "Comparativa ISS Fixo" permanecerá oculta

### Economia Calculada

**Cenário Atual:**
- Base Cálculo (32%): R$ 32.000,00
- IRPJ 4,8%: R$ 4.800,00
- IRPJ Adic 0,70%: R$ 700,00
- CSLL 2,88%: R$ 2.880,00
- ISS 5%: R$ 5.000,00 (R$ 100.000 × 5%)
- PIS 0,65%: R$ 650,00
- COFINS 3%: R$ 3.000,00
- **Total Atual: R$ 17.030,00**
- **Alíquota Efetiva Atual: 17,03%**

**Cenário Após Mudanças:**
- Base IRPJ (8% × R$ 70.000): R$ 5.600,00
- Base CSLL (12% × R$ 70.000): R$ 8.400,00
- Base ISS (32% × R$ 70.000): R$ 22.400,00
- Total Base Nova (IRPJ + ISS): R$ 28.000,00
- IRPJ: R$ 28.000 × 15% = R$ 4.200,00
- IRPJ Adic: R$ 28.000 × 9% = R$ 2.520,00
- CSLL: (R$ 8.400 + R$ 22.400) × 9% = R$ 2.772,00
- ISS: R$ 100.000 × 5% = R$ 5.000,00 (mesmo valor do Cenário Atual)
- PIS: R$ 650,00
- COFINS: R$ 3.000,00
- **Total Novo: R$ 18.142,00**
- **Alíquota Efetiva Nova: 18,14%**

**Economia:**
- **Economia Mensal**: R$ 17.030,00 - R$ 18.142,00 = -R$ 1.112,00 (PREJUÍZO)
- **Observação**: Neste exemplo, o cenário após mudanças não gera economia porque o ISS permanece igual e as outras bases não compensam. É necessário analisar caso a caso.

---

## 🟠🟣 Exemplo 3: Simulação COMPLETA (Ambas)

### Quando Usar
Para empresas que desejam avaliar **ambas as estratégias** simultaneamente e escolher a mais vantajosa, ou implementar as duas.

### Dados de Entrada

**Dados Cadastrais:**
- Empresa: Hospital e Clínica Integrada
- CNPJ: 11.222.333/0001-44
- Município: Belo Horizonte - MG
- Tributação: Lucro Presumido

**Receitas Mensais - ISS Fixo (Quadro Laranja):**
- Receita Bruta: R$ 80.000,00
- Serviços Hospitalares: R$ 70.000,00
- Consultas Médicas: R$ 10.000,00

**Receitas Mensais - BTPS (Quadro Roxo):**
- Receita Bruta: R$ 120.000,00
- Procedimentos/Exames: R$ 90.000,00
- Consultas: R$ 30.000,00

**Alíquotas:**
- ISS Homologação: 5%
- Número de Sócios: 5

### Resultado Esperado

O sistema exibirá **AMBAS as simulações completas**:

✅ **Simulação ISS Fixo (Seção 1)**
- Tabela Comparativa PRÉ vs PÓS
- Economia Anual ISS Fixo
- Alíquotas Efetivas

✅ **Simulação BTPS (Seção 2)**
- Cenário Atual vs Após Mudanças
- Economia Real Mensal/Anual
- Percentual de economia e honorários

### Análise Comparativa

**ISS Fixo:**
- Economia Anual: ~R$ 32.000,00
- Redução ISS: R$ 4.000 → R$ 1.041,65

**BTPS:**
- Economia Anual: ~R$ 56.000,00
- Redução Alíquota Efetiva: 17,03% → 13,14%

**Conclusão**: Neste cenário, ambas as estratégias são vantajosas. A empresa pode:
1. Implementar ISS Fixo para reduzir ISS
2. Otimizar BTPS para reduzir IRPJ/CSLL
3. Combinar ambas estratégias para máxima economia

---

## 💡 Dicas de Uso

### ✅ Boas Práticas

1. **Formatação de Valores**
   - Digite `50000` → Sistema formata para `50.000,00`
   - Digite `50000,50` → Sistema formata para `50.000,50`
   - Não precisa digitar pontos ou vírgulas!

2. **Percentuais Automáticos**
   - Os percentuais são calculados em tempo real
   - Verifique se os percentuais fazem sentido antes de calcular

3. **Validação de Dados**
   - Preencha pelo menos um dos quadros (Laranja ou Roxo)
   - O sistema alertará se ambos estiverem vazios

4. **Interpretação de Resultados**
   - Compare as duas simulações quando ambas estiverem preenchidas
   - Considere não apenas economia, mas também viabilidade operacional
   - Consulte sempre um contador para decisões tributárias

### ❌ Erros Comuns

1. **Deixar ambos os quadros vazios**
   - ❌ Erro: "Por favor, preencha pelo menos um dos quadros..."
   - ✅ Solução: Preencha ao menos a Receita Bruta de um dos quadros

2. **Valores inconsistentes**
   - ❌ Serviços + Consultas ≠ Receita Bruta
   - ✅ A soma deve bater com a Receita Bruta

3. **Confundir os quadros**
   - 🟠 ISS Fixo = Laranja = Simula ISS Homologação vs Fixo
   - 🟣 BTPS = Roxo = Simula otimização de bases de cálculo

---

## 📊 Casos de Uso Reais

### Caso 1: Clínica com Poucos Sócios
- **Perfil**: 2-3 sócios, faturamento médio
- **Recomendação**: Simular ISS Fixo
- **Expectativa**: Economia significativa no ISS

### Caso 2: Hospital com Muitos Procedimentos
- **Perfil**: Alto volume de cirurgias/exames
- **Recomendação**: Simular BTPS
- **Expectativa**: Redução bases IRPJ/CSLL

### Caso 3: Centro Médico Completo
- **Perfil**: Múltiplos serviços e profissionais
- **Recomendação**: Simular ambos
- **Expectativa**: Economia em múltiplas frentes

---

## 🎓 Glossário

**ISS Fixo Uniprofissional**: ISS calculado por profissional habilitado, não sobre faturamento

**BTPS**: Base Total de Prestação de Serviços - forma de cálculo do ISS

**Base de Cálculo**: Percentual da receita sobre o qual incide o tributo

**Alíquota Efetiva**: Percentual real pago em relação ao faturamento total

**PRÉ-Consultoria**: Cenário atual, antes da otimização tributária

**PÓS-Consultoria**: Cenário otimizado, após implementar as mudanças

---

**📞 Dúvidas? Consulte sempre um contador qualificado!**
