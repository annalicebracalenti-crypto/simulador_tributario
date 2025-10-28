# 💡 Exemplos - Adicional IRPJ com Base R$ 20.000

## 🎯 Como Funciona o Adicional de IRPJ

O **Adicional de IRPJ** é um tributo federal que incide apenas sobre o **lucro presumido que exceder R$ 20.000 por mês**.

### 📐 Fórmula

```javascript
SE (Base Cálculo - 20.000) > 0
  ENTÃO (Base Cálculo - 20.000) × 10%
  SENÃO 0
```

---

## 📊 Exemplo 1: Base MENOR que R$ 20.000

### Dados
- Receita Bruta BTPS: **R$ 50.000**
- Base Cálculo (32%): **R$ 16.000**
- Alíquota Adicional IRPJ: 10%

### Cálculo
```
Base Cálculo - R$ 20.000 = R$ 16.000 - R$ 20.000 = -R$ 4.000

Como -R$ 4.000 < 0:
Adicional IRPJ = R$ 0,00 ❌ (NÃO incide)
```

### Resultado
- **IRPJ**: R$ 16.000 × 15% = **R$ 2.400,00** ✅
- **Adicional IRPJ**: **R$ 0,00** ❌ (base não excede R$ 20.000)
- **IRPJ Total**: R$ 2.400,00

---

## 📊 Exemplo 2: Base IGUAL a R$ 20.000

### Dados
- Receita Bruta BTPS: **R$ 62.500**
- Base Cálculo (32%): **R$ 20.000**
- Alíquota Adicional IRPJ: 10%

### Cálculo
```
Base Cálculo - R$ 20.000 = R$ 20.000 - R$ 20.000 = R$ 0,00

Como R$ 0,00 = 0:
Adicional IRPJ = R$ 0,00 ❌ (NÃO incide)
```

### Resultado
- **IRPJ**: R$ 20.000 × 15% = **R$ 3.000,00** ✅
- **Adicional IRPJ**: **R$ 0,00** ❌ (base exatamente no limite)
- **IRPJ Total**: R$ 3.000,00

---

## 📊 Exemplo 3: Base MAIOR que R$ 20.000

### Dados
- Receita Bruta BTPS: **R$ 100.000**
- Base Cálculo (32%): **R$ 32.000**
- Alíquota Adicional IRPJ: 10%

### Cálculo
```
Base Cálculo - R$ 20.000 = R$ 32.000 - R$ 20.000 = R$ 12.000

Como R$ 12.000 > 0:
Adicional IRPJ = R$ 12.000 × 10% = R$ 1.200,00 ✅ (INCIDE!)
```

### Resultado
- **IRPJ**: R$ 32.000 × 15% = **R$ 4.800,00** ✅
- **Adicional IRPJ**: **R$ 1.200,00** ✅ (incide sobre R$ 12.000)
- **IRPJ Total**: R$ 4.800,00 + R$ 1.200,00 = **R$ 6.000,00**

---

## 📊 Exemplo 4: Base MUITO MAIOR que R$ 20.000

### Dados
- Receita Bruta BTPS: **R$ 200.000**
- Base Cálculo (32%): **R$ 64.000**
- Alíquota Adicional IRPJ: 10%

### Cálculo
```
Base Cálculo - R$ 20.000 = R$ 64.000 - R$ 20.000 = R$ 44.000

Como R$ 44.000 > 0:
Adicional IRPJ = R$ 44.000 × 10% = R$ 4.400,00 ✅ (INCIDE!)
```

### Resultado
- **IRPJ**: R$ 64.000 × 15% = **R$ 9.600,00** ✅
- **Adicional IRPJ**: **R$ 4.400,00** ✅ (incide sobre R$ 44.000)
- **IRPJ Total**: R$ 9.600,00 + R$ 4.400,00 = **R$ 14.000,00**

---

## 📈 Tabela Resumo

| Receita Bruta | Base 32% | Excedente | Adic. IRPJ 10% | IRPJ 15% | IRPJ Total |
|---------------|----------|-----------|----------------|----------|------------|
| R$ 50.000     | R$ 16.000 | R$ 0 ❌   | R$ 0,00        | R$ 2.400 | R$ 2.400   |
| R$ 62.500     | R$ 20.000 | R$ 0 ❌   | R$ 0,00        | R$ 3.000 | R$ 3.000   |
| R$ 75.000     | R$ 24.000 | R$ 4.000 ✅ | R$ 400,00    | R$ 3.600 | R$ 4.000   |
| R$ 100.000    | R$ 32.000 | R$ 12.000 ✅ | R$ 1.200,00  | R$ 4.800 | R$ 6.000   |
| R$ 150.000    | R$ 48.000 | R$ 28.000 ✅ | R$ 2.800,00  | R$ 7.200 | R$ 10.000  |
| R$ 200.000    | R$ 64.000 | R$ 44.000 ✅ | R$ 4.400,00  | R$ 9.600 | R$ 14.000  |

---

## 🎯 Ponto de Incidência

### Receita Bruta Limite
```
Base Cálculo = R$ 20.000
Base Cálculo = Receita Bruta × 32%
R$ 20.000 = Receita Bruta × 0,32
Receita Bruta = R$ 20.000 ÷ 0,32
Receita Bruta = R$ 62.500
```

**Conclusão**: O Adicional IRPJ só incide se a **Receita Bruta for maior que R$ 62.500/mês**

---

## 💡 Observações Importantes

### 1. Base de Cálculo
O adicional incide sobre a **base de cálculo (lucro presumido)**, não sobre a receita bruta:
- ✅ Base = Receita Bruta × 32%
- ❌ Não é direto sobre receita bruta

### 2. Limite Mensal
O limite de R$ 20.000 é **mensal**:
- Cada mês é avaliado independentemente
- Se um mês não exceder, não paga
- Se outro mês exceder, paga apenas naquele mês

### 3. Cálculo Automático
No simulador, o cálculo é feito automaticamente:
```javascript
const baseAdicional = baseCalculo - 20000;
adicionalIrpj = baseAdicional > 0 ? baseAdicional * 0.10 : 0;
```

### 4. Cenário Atual vs Após Mudanças
A mesma lógica se aplica aos dois cenários:
- **Cenário Atual**: Base = Receita Bruta × 32%
- **Cenário Após Mudanças**: Base = (Base IRPJ + Base ISS)

Em ambos, se a base exceder R$ 20.000, incide adicional de 10%

---

## 📊 Impacto na Economia BTPS

Com a correção da fórmula do Adicional IRPJ:

### Exemplo Comparativo

**Receita Bruta**: R$ 100.000

**Cenário Atual:**
- Base: R$ 32.000
- Excede R$ 20.000 em: R$ 12.000
- Adicional IRPJ: R$ 1.200,00 ✅

**Cenário Após Mudanças** (70% procedimentos):
- Base IRPJ: R$ 5.600
- Base ISS: R$ 22.400
- Total Base: R$ 28.000
- Excede R$ 20.000 em: R$ 8.000
- Adicional IRPJ: R$ 800,00 ✅

**Economia no Adicional**: R$ 1.200 - R$ 800 = **R$ 400,00/mês**

---

## ✅ Checklist de Verificação

Para confirmar que o cálculo está correto:

- [ ] Se Receita Bruta < R$ 62.500 → Adicional = R$ 0,00
- [ ] Se Receita Bruta = R$ 62.500 → Adicional = R$ 0,00
- [ ] Se Receita Bruta = R$ 100.000 → Adicional ≈ R$ 1.200,00
- [ ] Se Receita Bruta = R$ 200.000 → Adicional ≈ R$ 4.400,00

---

**Data**: 28/10/2025
**Versão**: 2.0 (com correção Adicional IRPJ)
**Fórmula**: SE (Base - 20.000) > 0 ENTÃO (Base - 20.000) × 10% SENÃO 0
