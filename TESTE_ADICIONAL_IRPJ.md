# 🧪 Teste - Validação do Adicional IRPJ

## 📋 O Que Foi Corrigido

### ❌ Problema Anterior (ISS Fixo)
O Adicional de IRPJ estava sendo calculado sobre **toda a base**, quando deveria incidir apenas sobre o **excedente de R$ 20.000**.

**Código Antigo (ERRADO):**
```javascript
// PRÉ-Consultoria
adicIrpjPre = baseCalcIrpjPre * (aliqAdicIrpj / 100);

// PÓS-Consultoria  
adicIrpjPos = baseSomadaIrpjPos * (aliqCsll / 100); // Usava alíquota errada!
```

### ✅ Correção Implementada
**Código Novo (CORRETO):**
```javascript
// PRÉ-Consultoria
adicIrpjPre = Math.max(0, (baseCalcIrpjPre - 20000) * (aliqAdicIrpj / 100));

// PÓS-Consultoria
adicIrpjPos = Math.max(0, (baseSomadaIrpjPos - 20000) * (aliqAdicIrpj / 100));
```

**Fórmula:**
```
Adicional IRPJ = SE((Base - 20.000) > 0; (Base - 20.000) × 10%; 0)
```

---

## 🧪 Casos de Teste

### Teste 1: Base Menor que R$ 20.000 (Sem Adicional)

**Cenário:**
- Receita Bruta: R$ 50.000,00
- Base IRPJ (32%): R$ 16.000,00

**Cálculo:**
```
Base IRPJ: R$ 16.000,00
Base - 20.000 = R$ 16.000 - R$ 20.000 = -R$ 4.000 (negativo)
Adicional IRPJ = MAX(0; -R$ 4.000 × 10%) = R$ 0,00
```

**Resultado Esperado:**
- IRPJ (15%): R$ 2.400,00
- **Adicional IRPJ: R$ 0,00** ✅
- Total IRPJ: R$ 2.400,00

---

### Teste 2: Base Exatamente R$ 20.000 (Sem Adicional)

**Cenário:**
- Receita Bruta: R$ 62.500,00
- Base IRPJ (32%): R$ 20.000,00

**Cálculo:**
```
Base IRPJ: R$ 20.000,00
Base - 20.000 = R$ 20.000 - R$ 20.000 = R$ 0,00
Adicional IRPJ = MAX(0; R$ 0 × 10%) = R$ 0,00
```

**Resultado Esperado:**
- IRPJ (15%): R$ 3.000,00
- **Adicional IRPJ: R$ 0,00** ✅
- Total IRPJ: R$ 3.000,00

---

### Teste 3: Base Maior que R$ 20.000 (Com Adicional)

**Cenário:**
- Receita Bruta: R$ 100.000,00
- Base IRPJ (32%): R$ 32.000,00

**Cálculo:**
```
Base IRPJ: R$ 32.000,00
Base - 20.000 = R$ 32.000 - R$ 20.000 = R$ 12.000,00
Adicional IRPJ = MAX(0; R$ 12.000 × 10%) = R$ 1.200,00
```

**Resultado Esperado:**
- IRPJ (15%): R$ 4.800,00
- **Adicional IRPJ: R$ 1.200,00** ✅
- Total IRPJ: R$ 6.000,00

---

### Teste 4: Base Muito Alta (Adicional Significativo)

**Cenário:**
- Receita Bruta: R$ 200.000,00
- Base IRPJ (32%): R$ 64.000,00

**Cálculo:**
```
Base IRPJ: R$ 64.000,00
Base - 20.000 = R$ 64.000 - R$ 20.000 = R$ 44.000,00
Adicional IRPJ = MAX(0; R$ 44.000 × 10%) = R$ 4.400,00
```

**Resultado Esperado:**
- IRPJ (15%): R$ 9.600,00
- **Adicional IRPJ: R$ 4.400,00** ✅
- Total IRPJ: R$ 14.000,00

---

## 🎯 Como Testar no Simulador

### Teste A: ISS Fixo PRÉ-Consultoria

**Passo 1:** Abra `index.html`

**Passo 2:** Preencha apenas o quadro laranja (ISS Fixo):
```
Receita Bruta: 100000
Serviços Hospitalares: 90000
Consultas Médicas: 10000
Alíquota ISS: 5
Número de Sócios: 4
```

**Passo 3:** Clique em "Calcular Viabilidade"

**Passo 4:** Verifique a tabela comparativa:
```
Base de cálculo IRPJ (PRÉ): R$ 32.000,00
IRPJ (PRÉ): R$ 4.800,00
Adicional IRPJ (PRÉ): R$ 1.200,00  ✅ (era R$ 3.200,00 antes)
Total IRPJ (PRÉ): R$ 6.000,00
```

---

### Teste B: ISS Fixo PÓS-Consultoria

**Dados:** (mesmos do Teste A)

**Verificar:**
```
Base Somada IRPJ (PÓS): R$ 5.200,00
IRPJ (PÓS): R$ 780,00
Adicional IRPJ (PÓS): R$ 0,00  ✅ (base < R$ 20.000)
Total IRPJ (PÓS): R$ 780,00
```

---

### Teste C: BTPS Cenário Atual

**Passo 1:** Recarregue a página

**Passo 2:** Preencha apenas o quadro roxo (BTPS):
```
Receita Bruta: 100000
Procedimentos/Exames: 70000
Consultas: 30000
Alíquota ISS: 5
```

**Passo 3:** Clique em "Calcular Viabilidade"

**Passo 4:** Verifique a tabela BTPS Cenário Atual:
```
Base Cálculo IRPJ/CSLL - 32%: R$ 32.000,00
IRPJ 4,8%: R$ 4.800,00
IRPJ Adic. 0,70%: R$ 1.200,00  ✅ (R$ 32.000 - R$ 20.000) × 10%
```

---

### Teste D: BTPS Cenário Após Mudanças

**Dados:** (mesmos do Teste C)

**Verificar:**
```
Total Base Nova: R$ 28.000,00
IRPJ: R$ 4.200,00
IRPJ Adic: R$ 800,00  ✅ (R$ 28.000 - R$ 20.000) × 10%
```

---

## 📊 Comparação Antes vs Depois

### Exemplo: Receita Bruta = R$ 100.000,00

| Cenário | Base IRPJ | Adic. ANTES | Adic. DEPOIS | Diferença |
|---------|-----------|-------------|--------------|-----------|
| **ISS Fixo PRÉ** | R$ 32.000 | R$ 3.200 ❌ | R$ 1.200 ✅ | -R$ 2.000 |
| **ISS Fixo PÓS** | R$ 5.200 | R$ 468 ❌ | R$ 0 ✅ | -R$ 468 |
| **BTPS Atual** | R$ 32.000 | R$ 3.200 ❌ | R$ 1.200 ✅ | -R$ 2.000 |
| **BTPS Novo** | R$ 28.000 | R$ 2.520 ❌ | R$ 800 ✅ | -R$ 1.720 |

**Impacto:** Com a correção, os valores de imposto ficam **menores e mais corretos** conforme a legislação!

---

## ✅ Checklist de Validação

Execute todos os testes acima e marque:

- [ ] **Teste 1:** Base < R$ 20.000 → Adicional = R$ 0,00
- [ ] **Teste 2:** Base = R$ 20.000 → Adicional = R$ 0,00
- [ ] **Teste 3:** Base > R$ 20.000 → Adicional calculado corretamente
- [ ] **Teste A:** ISS Fixo PRÉ com adicional correto
- [ ] **Teste B:** ISS Fixo PÓS com adicional correto (ou zero)
- [ ] **Teste C:** BTPS Atual com adicional correto
- [ ] **Teste D:** BTPS Novo com adicional correto

---

## 🎓 Conceito Tributário

### O Que é o Adicional de IRPJ?

O **Adicional de IRPJ** é um acréscimo de **10%** sobre a parcela do **lucro presumido** que exceder **R$ 20.000,00 por mês** (ou R$ 240.000,00 por ano).

**Base Legal:** Lei nº 9.249/95, Art. 3º, § 1º

### Exemplo Prático:

**Situação 1: Lucro Presumido = R$ 15.000**
```
IRPJ Normal: R$ 15.000 × 15% = R$ 2.250
Adicional: Não há (base < R$ 20.000)
Total IRPJ: R$ 2.250
```

**Situação 2: Lucro Presumido = R$ 30.000**
```
IRPJ Normal: R$ 30.000 × 15% = R$ 4.500
Adicional: (R$ 30.000 - R$ 20.000) × 10% = R$ 1.000
Total IRPJ: R$ 5.500
```

### No Simulador:

O "Lucro Presumido" é calculado aplicando-se uma **base de presunção** sobre a receita bruta:
- 32% para serviços em geral (PRÉ-consultoria)
- 8% para serviços hospitalares (PÓS-consultoria)
- 32% para consultas e gestão (ambos cenários)

---

**Data do Teste:** 28/10/2025
**Versão:** 2.0 (com correção Adicional IRPJ)
**Status:** ✅ CORREÇÃO IMPLEMENTADA
