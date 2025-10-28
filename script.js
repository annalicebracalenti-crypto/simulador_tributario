// ====== CARREGAR ESTADOS E MUNICÍPIOS DO IBGE ======

async function carregarEstados() {
    try {
        const response = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome');
        const estados = await response.json();
        
        const selectUf = document.getElementById('uf');
        estados.forEach(estado => {
            const option = document.createElement('option');
            option.value = estado.sigla;
            option.textContent = `${estado.nome} (${estado.sigla})`;
            selectUf.appendChild(option);
        });
    } catch (error) {
        console.error('Erro ao carregar estados:', error);
    }
}

async function carregarMunicipios(uf) {
    const selectMunicipio = document.getElementById('municipio');
    selectMunicipio.innerHTML = '<option value="">Carregando...</option>';
    selectMunicipio.disabled = true;
    
    try {
        const response = await fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios?orderBy=nome`);
        const municipios = await response.json();
        
        selectMunicipio.innerHTML = '<option value="">Selecione</option>';
        municipios.forEach(municipio => {
            const option = document.createElement('option');
            option.value = municipio.nome;
            option.textContent = municipio.nome;
            selectMunicipio.appendChild(option);
        });
        
        selectMunicipio.disabled = false;
    } catch (error) {
        console.error('Erro ao carregar municípios:', error);
        selectMunicipio.innerHTML = '<option value="">Erro ao carregar</option>';
    }
}

// ====== FORMATAÇÃO ======

function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(valor);
}

function formatarPercentual(valor, casasDecimais = 2) {
    return valor.toFixed(casasDecimais) + '%';
}

function converterParaNumero(valor) {
    if (typeof valor === 'number') return valor;
    if (!valor) return 0;
    return parseFloat(valor.toString().replace(/\./g, '').replace(',', '.')) || 0;
}

function formatarInputMoeda(input) {
    // Remove tudo que não for número ou vírgula
    let valor = input.value.replace(/[^\d,]/g, '');
    
    // Se já tem vírgula, trata como valor com decimais
    if (valor.includes(',')) {
        // Remove todos os pontos (milhares)
        valor = valor.replace(/\./g, '');
        // Substitui vírgula por ponto para conversão
        valor = valor.replace(',', '.');
        // Garante apenas 2 casas decimais
        let partes = valor.split('.');
        if (partes.length > 1) {
            partes[1] = partes[1].substring(0, 2);
            valor = partes.join('.');
        }
        valor = parseFloat(valor) || 0;
    } else {
        // Se não tem vírgula, trata como valor inteiro (adiciona ,00 automaticamente)
        valor = parseFloat(valor) || 0;
    }
    
    // Formata para exibição
    input.value = new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(valor);
}

function formatarCNPJ(input) {
    let valor = input.value.replace(/\D/g, '');
    valor = valor.replace(/^(\d{2})(\d)/, '$1.$2');
    valor = valor.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
    valor = valor.replace(/\.(\d{3})(\d)/, '.$1/$2');
    valor = valor.replace(/(\d{4})(\d)/, '$1-$2');
    input.value = valor;
}

// ====== INICIALIZAÇÃO ======

document.addEventListener('DOMContentLoaded', function() {
    carregarEstados();
    
    const selectUf = document.getElementById('uf');
    selectUf.addEventListener('change', function() {
        if (this.value) {
            carregarMunicipios(this.value);
        } else {
            const selectMunicipio = document.getElementById('municipio');
            selectMunicipio.innerHTML = '<option value="">Selecione o Estado</option>';
            selectMunicipio.disabled = true;
        }
    });
    
    // Formatação de campos monetários - ISS Fixo
    const camposMonetariosIssFixo = ['receitaBruta', 'servicosHospitalares', 'consultasMedicas'];
    camposMonetariosIssFixo.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('blur', function() {
                formatarInputMoeda(this);
                calcularIssFixoPorSocio(); // Recalcular ISS Fixo
                calcularPorcentagensReceitasIssFixo(); // Recalcular porcentagens
            });
            input.addEventListener('input', function() {
                calcularPorcentagensReceitasIssFixo(); // Atualizar porcentagens em tempo real
            });
        }
    });
    
    // Formatação de campos monetários - BTPS
    const camposMonetariosBtps = ['receitaBrutaBtps', 'procedimentosExames', 'consultasBtps'];
    camposMonetariosBtps.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('blur', function() {
                formatarInputMoeda(this);
                calcularPorcentagensReceitasBtps(); // Recalcular porcentagens
            });
            input.addEventListener('input', function() {
                calcularPorcentagensReceitasBtps(); // Atualizar porcentagens em tempo real
            });
        }
    });
    
    // Listeners para recalcular ISS Fixo automaticamente (agora depende do nº de sócios)
    document.getElementById('receitaBruta').addEventListener('input', calcularIssFixoPorSocio);
    document.getElementById('aliqIssHomolog').addEventListener('input', calcularIssFixoPorSocio);
    document.getElementById('numSocios').addEventListener('input', calcularIssFixoPorSocio);
    
    // Calcular ISS Fixo inicial
    calcularIssFixoPorSocio();
    
    // Calcular porcentagens iniciais
    calcularPorcentagensReceitasIssFixo();
    calcularPorcentagensReceitasBtps();
    
    // Formatação CNPJ
    const cnpjInput = document.getElementById('cnpj');
    if (cnpjInput) {
        cnpjInput.addEventListener('input', function() {
            formatarCNPJ(this);
        });
    }
});

// ====== CALCULAR PORCENTAGENS DAS RECEITAS - ISS FIXO ======

function calcularPorcentagensReceitasIssFixo() {
    const receitaBruta = converterParaNumero(document.getElementById('receitaBruta').value);
    const servicosHospitalares = converterParaNumero(document.getElementById('servicosHospitalares').value);
    const consultasMedicas = converterParaNumero(document.getElementById('consultasMedicas').value);
    
    if (receitaBruta > 0) {
        const percServicos = (servicosHospitalares / receitaBruta) * 100;
        const percConsultas = (consultasMedicas / receitaBruta) * 100;
        
        document.getElementById('percReceitaBruta').textContent = '100,00% da Receita Bruta';
        document.getElementById('percServicosHospitalares').textContent = `${percServicos.toFixed(2).replace('.', ',')}% da Receita Bruta`;
        document.getElementById('percConsultasMedicas').textContent = `${percConsultas.toFixed(2).replace('.', ',')}% da Receita Bruta`;
    } else {
        document.getElementById('percReceitaBruta').textContent = '100,00% da Receita Bruta';
        document.getElementById('percServicosHospitalares').textContent = '0,00% da Receita Bruta';
        document.getElementById('percConsultasMedicas').textContent = '0,00% da Receita Bruta';
    }
}

// ====== CALCULAR PORCENTAGENS DAS RECEITAS - BTPS ======

function calcularPorcentagensReceitasBtps() {
    const receitaBrutaBtps = converterParaNumero(document.getElementById('receitaBrutaBtps').value);
    const procedimentosExames = converterParaNumero(document.getElementById('procedimentosExames').value);
    const consultasBtps = converterParaNumero(document.getElementById('consultasBtps').value);
    
    if (receitaBrutaBtps > 0) {
        const percProcedimentos = (procedimentosExames / receitaBrutaBtps) * 100;
        const percConsultas = (consultasBtps / receitaBrutaBtps) * 100;
        
        document.getElementById('percReceitaBrutaBtps').textContent = '100,00% da Receita Bruta';
        document.getElementById('percProcedimentosExames').textContent = `${percProcedimentos.toFixed(2).replace('.', ',')}% da Receita Bruta`;
        document.getElementById('percConsultasBtps').textContent = `${percConsultas.toFixed(2).replace('.', ',')}% da Receita Bruta`;
    } else {
        document.getElementById('percReceitaBrutaBtps').textContent = '100,00% da Receita Bruta';
        document.getElementById('percProcedimentosExames').textContent = '0,00% da Receita Bruta';
        document.getElementById('percConsultasBtps').textContent = '0,00% da Receita Bruta';
    }
}

// ====== CALCULAR ISS FIXO POR SÓCIO AUTOMATICAMENTE ======

function calcularIssFixoPorSocio() {
    const receitaBruta = converterParaNumero(document.getElementById('receitaBruta').value);
    const aliqIssHomolog = parseFloat(document.getElementById('aliqIssHomolog').value) || 5;
    const numSocios = parseInt(document.getElementById('numSocios').value) || 1;
    
    if (receitaBruta > 0) {
        // ISS Homologação PRÉ = Receita Bruta × Alíquota ISS
        const issHomologPre = receitaBruta * (aliqIssHomolog / 100);
        
        // ISS Fixo por Sócio (unitário) = ISS Homologação PRÉ ÷ 12 meses
        const issFixoUnitario = issHomologPre / 12;
        
        // ISS Fixo TOTAL = ISS Fixo Unitário × Número de Sócios
        const issFixoTotal = issFixoUnitario * numSocios;
        
        // Atualizar campo mostrando o valor TOTAL (formatado)
        const inputIssFixo = document.getElementById('issFixoPorSocio');
        inputIssFixo.value = new Intl.NumberFormat('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(issFixoTotal);
    }
}

// ====== FUNÇÃO PRINCIPAL DE CÁLCULO ======

function calcular() {
    // Coleta de dados
    const empresa = document.getElementById('empresa').value || 'CLIENTE';
    const cnpj = document.getElementById('cnpj').value || '00.000.000/0000-00';
    const uf = document.getElementById('uf').value;
    const municipio = document.getElementById('municipio').value;
    const tributacao = document.getElementById('tributacao').value;
    
    // Receitas ISS Fixo
    const receitaBruta = converterParaNumero(document.getElementById('receitaBruta').value);
    const servicosHospitalares = converterParaNumero(document.getElementById('servicosHospitalares').value);
    const consultasMedicas = converterParaNumero(document.getElementById('consultasMedicas').value);
    
    // Receitas BTPS
    const receitaBrutaBtps = converterParaNumero(document.getElementById('receitaBrutaBtps').value);
    const procedimentosExames = converterParaNumero(document.getElementById('procedimentosExames').value);
    const consultasBtps = converterParaNumero(document.getElementById('consultasBtps').value);
    
    // Bases PRÉ-CONSULTORIA - FIXAS EM 32%
    const baseIrpjPre = 32;
    const baseCsllPre = 32;
    const baseIssPre = 32;
    
    // Bases PÓS-CONSULTORIA - FIXAS (OTIMIZADAS)
    const baseIrpjPos = 8;   // FIXO
    const baseCsllPos = 12;  // FIXO
    const baseIssPos = 32;   // FIXO
    
    // Alíquotas - FIXAS (exceto ISS Homologação que varia por município)
    const aliqIrpj = 15;        // FIXO
    const aliqAdicIrpj = 10;    // FIXO
    const aliqCsll = 9;         // FIXO
    const aliqIssHomolog = parseFloat(document.getElementById('aliqIssHomolog').value) || 5;
    
    // ISS Fixo
    const numSocios = parseInt(document.getElementById('numSocios').value) || 1;
    const issFixoPorSocio = converterParaNumero(document.getElementById('issFixoPorSocio').value);
    const issFixoTotal = issFixoPorSocio * numSocios;
    
    // Verificar quais simulações executar
    const simularIssFixo = receitaBruta > 0;
    const simularBtps = receitaBrutaBtps > 0;
    
    // Validações
    if (!simularIssFixo && !simularBtps) {
        alert('Por favor, preencha pelo menos um dos quadros de Receitas Mensais:\n- ISS Fixo (Receita Bruta)\n- BTPS (Receita Bruta)');
        return;
    }
    
    // ====== CÁLCULOS ISS FIXO (PRÉ E PÓS CONSULTORIA) ======
    let baseCalcIrpjPre, baseCalcCsllPre, baseCalcIssUnipCsllPre, irpjPre, adicIrpjPre, irpjTotalPre;
    let csllPre, issHomologPre, totalPreConsultoria;
    let baseCalcIrpjPos, baseCalcCsllPos, baseCalcIssUnipCsllPos, baseSomadaIrpjPos;
    let irpjPos, adicIrpjPos, irpjTotalPos, baseSomadaCsllPos, csllPos, issUniprofPos, totalPosConsultoria;
    let economiaIss, economiaIssAnual;
    let aliqEfIrpjPre, aliqEfIrpjPos, benefIrpj;
    let aliqEfIrpjAdicPre, aliqEfIrpjAdicPos, benefIrpjAdic;
    let aliqEfCsllPre, aliqEfCsllPos, benefCsll;
    let aliqEfIssPre, aliqEfIssPos, benefIss;
    let aliqEfTotalPre, aliqEfTotalPos, benefTotal;
    
    if (simularIssFixo) {
        // ====== CÁLCULOS PRÉ-CONSULTORIA ======
        
        // Base de cálculo IRPJ Pré = Base% × Receita Bruta
        baseCalcIrpjPre = receitaBruta * (baseIrpjPre / 100);
        
        // Base de cálculo CSLL Pré = Base% × Receita Bruta
        baseCalcCsllPre = receitaBruta * (baseCsllPre / 100);
        
        // Base de cálculo ISS UNIP/CSLL Pré = Base% × Receita Bruta
        baseCalcIssUnipCsllPre = receitaBruta * (baseIssPre / 100);
        
        // IRPJ = Base IRPJ × Alíquota IRPJ
        irpjPre = baseCalcIrpjPre * (aliqIrpj / 100);
        // Adicional IRPJ: Só incide sobre o que exceder R$ 20.000
        adicIrpjPre = Math.max(0, (baseCalcIrpjPre - 20000) * (aliqAdicIrpj / 100));
        irpjTotalPre = irpjPre + adicIrpjPre;
        
        // CSLL = Base CSLL × Alíquota CSLL
        csllPre = baseCalcCsllPre * (aliqCsll / 100);
    
    // ISS Homologação PRÉ = Receita Bruta × Alíquota ISS
    issHomologPre = receitaBruta * (aliqIssHomolog / 100);
    
    // Total PRÉ
    totalPreConsultoria = irpjTotalPre + csllPre + issHomologPre;
    
    // ====== CÁLCULOS PÓS-CONSULTORIA ======
    
    // Base de cálculo IRPJ Pós = Base% × Serviços Hospitalares
    baseCalcIrpjPos = servicosHospitalares * (baseIrpjPos / 100);
    
    // Base de cálculo CSLL Pós = Base% × Serviços Hospitalares
    baseCalcCsllPos = servicosHospitalares * (baseCsllPos / 100);
    
    // Base de cálculo ISS UNIP/CSLL Pós = Base% × Consultas Médicas
    baseCalcIssUnipCsllPos = consultasMedicas * (baseIssPos / 100);
    
    // IRPJ PÓS = (Base IRPJ + Base ISS UNIP/CSLL) × Alíquota IRPJ
    baseSomadaIrpjPos = baseCalcIrpjPos + baseCalcIssUnipCsllPos;
    irpjPos = baseSomadaIrpjPos * (aliqIrpj / 100);
    
    // Adicional IRPJ PÓS: Só incide sobre o que exceder R$ 20.000
    adicIrpjPos = Math.max(0, (baseSomadaIrpjPos - 20000) * (aliqAdicIrpj / 100));
    
    irpjTotalPos = irpjPos + adicIrpjPos;
    
    // CSLL PÓS = (Base CSLL + Base ISS UNIP/CSLL) × Alíquota CSLL
    baseSomadaCsllPos = baseCalcCsllPos + baseCalcIssUnipCsllPos;
    csllPos = baseSomadaCsllPos * (aliqCsll / 100);
    
    // ISS Fixo (Uniprofissional)
    issUniprofPos = issFixoTotal;
    
        // Total PÓS
        totalPosConsultoria = irpjTotalPos + csllPos + issUniprofPos;
        
        // ====== ECONOMIA ======
        economiaIss = issHomologPre - issUniprofPos;
        economiaIssAnual = economiaIss * 12;
        
        // ====== ALÍQUOTAS EFETIVAS ======
        // IRPJ (sem adicional) - busca o valor da tabela de simulação
        aliqEfIrpjPre = (irpjPre / receitaBruta) * 100;
        aliqEfIrpjPos = (irpjPos / receitaBruta) * 100;
        benefIrpj = aliqEfIrpjPre - aliqEfIrpjPos;
        
        aliqEfIrpjAdicPre = (adicIrpjPre / receitaBruta) * 100;
        aliqEfIrpjAdicPos = (adicIrpjPos / receitaBruta) * 100;
        benefIrpjAdic = aliqEfIrpjAdicPre - aliqEfIrpjAdicPos;
        
        aliqEfCsllPre = (csllPre / receitaBruta) * 100;
        aliqEfCsllPos = (csllPos / receitaBruta) * 100;
        benefCsll = aliqEfCsllPre - aliqEfCsllPos;
        
        aliqEfIssPre = (issHomologPre / receitaBruta) * 100;
        aliqEfIssPos = (issUniprofPos / receitaBruta) * 100;
        benefIss = aliqEfIssPre - aliqEfIssPos;
        
        aliqEfTotalPre = (totalPreConsultoria / receitaBruta) * 100;
        aliqEfTotalPos = (totalPosConsultoria / receitaBruta) * 100;
        benefTotal = aliqEfTotalPre - aliqEfTotalPos;
    }
    
    // ====== ECONOMIA BTPS ======
    let baseCalculoAtual, irpjAtual, adicIrpjAtual, csllAtual, issAtualValor, pisAtual, cofinsAtual;
    let totalImpostosAtual, aliqEfetivaAtual;
    let baseCalculoNovaIrpj, baseCalculoNovaCsll, baseCalculoNovaIss, totalBaseNova;
    let irpjNovo, adicIrpjNovo, csllNovo, issNovoValor, pisNovo, cofinsNovo;
    let totalImpostosNovo, aliqEfetivaNova;
    let economiaRealMensal, economiaRealAnual, economiaTotalAnos, percentualEconomia, honorarios;
    
    if (simularBtps) {
        // Cenário Atual (PRÉ-CONSULTORIA)
        // Base Cálculo = Consultas (Receita Bruta BTPS) × Base ISS/CSLL PRÉ (32%)
        baseCalculoAtual = receitaBrutaBtps * (baseIssPre / 100); // 32%
        irpjAtual = baseCalculoAtual * (aliqIrpj / 100);
        // Adicional IRPJ: Só incide sobre o que exceder R$ 20.000
        const baseAdicionalAtual = baseCalculoAtual - 20000;
        adicIrpjAtual = baseAdicionalAtual > 0 ? baseAdicionalAtual * (aliqAdicIrpj / 100) : 0;
        csllAtual = baseCalculoAtual * (aliqCsll / 100);
        issAtualValor = receitaBrutaBtps * (aliqIssHomolog / 100);
        pisAtual = receitaBrutaBtps * 0.0065; // 0,65%
        cofinsAtual = receitaBrutaBtps * 0.03; // 3%
        totalImpostosAtual = irpjAtual + adicIrpjAtual + csllAtual + issAtualValor + pisAtual + cofinsAtual;
        aliqEfetivaAtual = receitaBrutaBtps > 0 ? (totalImpostosAtual / receitaBrutaBtps) * 100 : 0;
    
    // Cenário Após Mudanças (PÓS-CONSULTORIA - usa bases otimizadas)
        baseCalculoNovaIrpj = procedimentosExames * (baseIrpjPos / 100); // 8%
        baseCalculoNovaCsll = procedimentosExames * (baseCsllPos / 100); // 12%
        baseCalculoNovaIss = consultasBtps * (baseIssPos / 100); // 32% sobre Consultas
        totalBaseNova = baseCalculoNovaIrpj + baseCalculoNovaIss;
    
        irpjNovo = totalBaseNova * (aliqIrpj / 100);
        // Adicional IRPJ: Só incide sobre o que exceder R$ 20.000
        const baseAdicionalNova = totalBaseNova - 20000;
        adicIrpjNovo = baseAdicionalNova > 0 ? baseAdicionalNova * (aliqAdicIrpj / 100) : 0;
        csllNovo = (baseCalculoNovaCsll + baseCalculoNovaIss) * (aliqCsll / 100);
        issNovoValor = receitaBrutaBtps * (aliqIssHomolog / 100); // ISS calculado sobre Receita Bruta
        pisNovo = receitaBrutaBtps * 0.0065; // 0,65%
        cofinsNovo = receitaBrutaBtps * 0.03; // 3%
        totalImpostosNovo = irpjNovo + adicIrpjNovo + csllNovo + issNovoValor + pisNovo + cofinsNovo;
        aliqEfetivaNova = receitaBrutaBtps > 0 ? (totalImpostosNovo / receitaBrutaBtps) * 100 : 0;
    
        // Economia BTPS
        economiaRealMensal = totalImpostosAtual - totalImpostosNovo;
        economiaRealAnual = economiaRealMensal * 12;
        // Valor Futuro com juros compostos 4% a.a. por 10 anos
        // VF = VP × (1 + i)^n + PGTO × [(1 + i)^n - 1] / i
        // Onde VP = economiaRealAnual (primeiro ano que também rende)
        // e PGTO = economiaRealAnual (pagamentos anuais seguintes)
        const taxaJuros = 0.04; // 4% ao ano
        const periodos = 10; // 10 anos
        const fatorComposto = Math.pow(1 + taxaJuros, periodos); // (1,04)^10
        const valorPresenteFuturo = economiaRealAnual * fatorComposto; // VP × (1+i)^n
        const fatorAnuidade = (fatorComposto - 1) / taxaJuros; // [(1+i)^n - 1] / i
        const pagamentosFuturos = economiaRealAnual * fatorAnuidade; // PGTO × fator
        economiaTotalAnos = valorPresenteFuturo + pagamentosFuturos; // VF = VP + PGTO
        percentualEconomia = totalImpostosAtual > 0 ? ((economiaRealMensal / totalImpostosAtual) * 100) : 0;
        honorarios = economiaRealMensal * 0.50;
    }
    
    // ====== EXIBIR RESULTADOS ======
    
    // Cabeçalho (sempre exibe)
    document.getElementById('resEmpresa').textContent = empresa;
    document.getElementById('resCliente').textContent = empresa;
    document.getElementById('resCnpj').textContent = cnpj;
    document.getElementById('resSede').textContent = municipio ? `${municipio} - ${uf}` : '';
    document.getElementById('resTributacao').textContent = tributacao;
    
    // ====== EXIBIR SIMULAÇÃO ISS FIXO ======
    if (simularIssFixo) {
        document.getElementById('simulacaoIssFixo').classList.remove('hidden');
        
        // Tabela Principal
        const tbody = document.getElementById('tabelaResultados');
    tbody.innerHTML = `
        <tr>
            <td class="font-semibold">Receita Bruta</td>
            <td class="text-center">-</td>
            <td class="text-right">${formatarMoeda(receitaBruta)}</td>
            <td class="text-center">-</td>
            <td class="text-right">${formatarMoeda(receitaBruta)}</td>
        </tr>
        <tr>
            <td class="pl-8">Serviços tipicamente hospitalares</td>
            <td class="text-center">-</td>
            <td class="text-right">${formatarMoeda(servicosHospitalares)}</td>
            <td class="text-center">-</td>
            <td class="text-right">${formatarMoeda(servicosHospitalares)}</td>
        </tr>
        <tr>
            <td class="pl-8">Consultas médicas e gestão</td>
            <td class="text-center">-</td>
            <td class="text-right">${formatarMoeda(consultasMedicas)}</td>
            <td class="text-center">-</td>
            <td class="text-right">${formatarMoeda(consultasMedicas)}</td>
        </tr>
        <tr class="bg-gray-50">
            <td class="font-semibold">Base de cálculo IRPJ</td>
            <td class="text-center">${baseIrpjPre}%</td>
            <td class="text-right font-semibold">${formatarMoeda(baseCalcIrpjPre)}</td>
            <td class="text-center">${baseIrpjPos}%</td>
            <td class="text-right font-semibold">${formatarMoeda(baseCalcIrpjPos)}</td>
        </tr>
        <tr class="bg-gray-50">
            <td class="font-semibold">Base de cálculo CSLL</td>
            <td class="text-center">${baseCsllPre}%</td>
            <td class="text-right font-semibold">${formatarMoeda(baseCalcCsllPre)}</td>
            <td class="text-center">${baseCsllPos}%</td>
            <td class="text-right font-semibold">${formatarMoeda(baseCalcCsllPos)}</td>
        </tr>
        <tr class="bg-gray-50">
            <td class="font-semibold">Base de cálculo ISS UNIP/CSLL</td>
            <td class="text-center">${baseIssPre}%</td>
            <td class="text-right font-semibold">${formatarMoeda(baseCalcIssUnipCsllPre)}</td>
            <td class="text-center">${baseIssPos}%</td>
            <td class="text-right font-semibold">${formatarMoeda(baseCalcIssUnipCsllPos)}</td>
        </tr>
        <tr>
            <td class="font-semibold">IRPJ</td>
            <td class="text-center">${aliqIrpj}%</td>
            <td class="text-right">${formatarMoeda(irpjPre)}</td>
            <td class="text-center">${aliqIrpj}%</td>
            <td class="text-right">${formatarMoeda(irpjPos)}</td>
        </tr>
        <tr>
            <td class="font-semibold">Adic. IRPJ</td>
            <td class="text-center">${aliqAdicIrpj}%</td>
            <td class="text-right">${formatarMoeda(adicIrpjPre)}</td>
            <td class="text-center">${aliqAdicIrpj}%</td>
            <td class="text-right">${formatarMoeda(adicIrpjPos)}</td>
        </tr>
        <tr>
            <td class="font-semibold">CSLL</td>
            <td class="text-center">${aliqCsll}%</td>
            <td class="text-right">${formatarMoeda(csllPre)}</td>
            <td class="text-center">${aliqCsll}%</td>
            <td class="text-right">${formatarMoeda(csllPos)}</td>
        </tr>
        <tr class="cell-destaque">
            <td class="font-bold">ISS Homologação ( Variável )</td>
            <td class="text-center font-bold">${formatarPercentual(aliqIssHomolog)}</td>
            <td class="text-right font-bold">${formatarMoeda(issHomologPre)}</td>
            <td class="text-center" colspan="2" rowspan="2"></td>
        </tr>
        <tr class="cell-destaque">
            <td class="font-bold">ISS Uniprofissional ( Fixo )</td>
            <td class="text-center font-bold">nº de sócios</td>
            <td class="text-center font-bold" colspan="3"></td>
        </tr>
        <tr class="cell-destaque">
            <td></td>
            <td class="text-center font-bold">${numSocios}</td>
            <td></td>
            <td class="text-center"></td>
            <td class="text-right font-bold">${formatarMoeda(issUniprofPos)}</td>
        </tr>
        <tr class="cell-total">
            <td class="font-bold">Total IRPJ, CSLL e ISS a pagar</td>
            <td></td>
            <td class="text-right font-bold text-lg">${formatarMoeda(totalPreConsultoria)}</td>
            <td></td>
            <td class="text-right font-bold text-lg">${formatarMoeda(totalPosConsultoria)}</td>
        </tr>
    `;
    
    // Economia Anual
    document.getElementById('economiaAnual').textContent = formatarMoeda(economiaIssAnual);
    
    // Tabela de Alíquotas Efetivas
    const tbodyAliq = document.getElementById('tabelaAliquotas');
    tbodyAliq.innerHTML = `
        <tr class="border-b border-gray-600">
            <td class="p-3 text-left">IRPJ</td>
            <td class="p-3">${formatarPercentual(aliqEfIrpjPre)}</td>
            <td class="p-3">${formatarPercentual(aliqEfIrpjPos)}</td>
            <td class="p-3">${formatarPercentual(benefIrpj)}</td>
        </tr>
        <tr class="border-b border-gray-600">
            <td class="p-3 text-left">IRPJ ADIC</td>
            <td class="p-3">${formatarPercentual(aliqEfIrpjAdicPre)}</td>
            <td class="p-3">${formatarPercentual(aliqEfIrpjAdicPos)}</td>
            <td class="p-3">${formatarPercentual(benefIrpjAdic)}</td>
        </tr>
        <tr class="border-b border-gray-600">
            <td class="p-3 text-left">CSLL</td>
            <td class="p-3">${formatarPercentual(aliqEfCsllPre)}</td>
            <td class="p-3">${formatarPercentual(aliqEfCsllPos)}</td>
            <td class="p-3">${formatarPercentual(benefCsll)}</td>
        </tr>
        <tr class="border-b border-gray-600">
            <td class="p-3 text-left">PIS</td>
            <td class="p-3">0,65%</td>
            <td class="p-3">0,65%</td>
            <td class="p-3">0,00%</td>
        </tr>
        <tr class="border-b border-gray-600">
            <td class="p-3 text-left">COFINS</td>
            <td class="p-3">3,00%</td>
            <td class="p-3">3,00%</td>
            <td class="p-3">0,00%</td>
        </tr>
        <tr class="bg-gray-700 border-b border-gray-600">
            <td class="p-3 text-left font-bold">Total % Federais</td>
            <td class="p-3 font-bold">${formatarPercentual(aliqEfIrpjPre + aliqEfIrpjAdicPre + aliqEfCsllPre + 3.65)}</td>
            <td class="p-3 font-bold">${formatarPercentual(aliqEfIrpjPos + aliqEfIrpjAdicPos + aliqEfCsllPos + 3.65)}</td>
            <td class="p-3 font-bold">${formatarPercentual((aliqEfIrpjPre + aliqEfIrpjAdicPre + aliqEfCsllPre) - (aliqEfIrpjPos + aliqEfIrpjAdicPos + aliqEfCsllPos))}</td>
        </tr>
        <tr class="border-b border-gray-600">
            <td class="p-3 text-left">ISS - Municipio</td>
            <td class="p-3">${formatarPercentual(aliqEfIssPre)}</td>
            <td class="p-3">${formatarPercentual(aliqEfIssPos)}</td>
            <td class="p-3">${formatarPercentual(benefIss)}</td>
        </tr>
        <tr class="bg-gray-700 font-bold text-lg">
            <td class="p-3 text-left">Total %</td>
            <td class="p-3">${formatarPercentual(aliqEfTotalPre + 3.65)}</td>
            <td class="p-3">${formatarPercentual(aliqEfTotalPos + 3.65)}</td>
            <td class="p-3">${formatarPercentual(benefTotal + benefIss)}</td>
        </tr>
    `;
    } else {
        document.getElementById('simulacaoIssFixo').classList.add('hidden');
    }
    
    // ====== EXIBIR SIMULAÇÃO BTPS ======
    if (simularBtps) {
        document.getElementById('economiabtps').classList.remove('hidden');
        
        // Tabela Cenário Atual (PRÉ-CONSULTORIA)
        const tabelaBtpsAtual = document.getElementById('tabelaBtpsAtual');
    tabelaBtpsAtual.innerHTML = `
        <tr class="border-b"><td class="py-2 text-left font-semibold">Procedimentos/cirurgias</td><td class="text-right">${formatarMoeda(0)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">Consultas</td><td class="text-right">${formatarMoeda(receitaBrutaBtps)}</td></tr>
        <tr class="border-b bg-purple-100"><td class="py-2 text-left font-bold">ISS (${formatarPercentual(aliqIssHomolog)})</td><td class="text-right font-bold">${formatarMoeda(issAtualValor)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">Base Cálculo IRPJ/CSLL - ${baseIssPre}%</td><td class="text-right">${formatarMoeda(baseCalculoAtual)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">Pis - 0,65</td><td class="text-right">${formatarMoeda(pisAtual)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">Coffins - 3</td><td class="text-right">${formatarMoeda(cofinsAtual)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">IRPJ 4,8%</td><td class="text-right">${formatarMoeda(irpjAtual)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">IRPJ Adic. 10% (sobre base > R$ 20.000)</td><td class="text-right">${formatarMoeda(adicIrpjAtual)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">CSLL 2,88%</td><td class="text-right">${formatarMoeda(csllAtual)}</td></tr>
        <tr class="bg-red-200"><td class="py-2 text-left font-bold">Total Impostos</td><td class="text-right font-bold">${formatarMoeda(totalImpostosAtual)}</td></tr>
        <tr class="bg-red-300"><td class="py-2 text-left font-bold">Alíquota efetiva atual</td><td class="text-right font-bold">${formatarPercentual(aliqEfetivaAtual)}</td></tr>
    `;
    
    // Tabela Cenário Após Mudanças (PÓS-CONSULTORIA)
    const tabelaBtpsNovo = document.getElementById('tabelaBtpsNovo');
    tabelaBtpsNovo.innerHTML = `
        <tr class="border-b"><td class="py-2 text-left">Procedimentos/exames</td><td class="text-right">${formatarMoeda(procedimentosExames)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">Consultas</td><td class="text-right">${formatarMoeda(consultasBtps)}</td></tr>
        <tr class="border-b bg-green-100"><td class="py-2 text-left font-bold">ISS (${formatarPercentual(aliqIssHomolog)})</td><td class="text-right font-bold">${formatarMoeda(issNovoValor)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">Base Cálculo IRPJ - ${baseIrpjPos}%</td><td class="text-right">${formatarMoeda(baseCalculoNovaIrpj)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">Base Cálculo CSLL - ${baseCsllPos}%</td><td class="text-right">${formatarMoeda(baseCalculoNovaCsll)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">Base Cálculo ISS - ${baseIssPos}%</td><td class="text-right">${formatarMoeda(baseCalculoNovaIss)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">Total Base</td><td class="text-right">${formatarMoeda(totalBaseNova)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">Pis - 0,65</td><td class="text-right">${formatarMoeda(pisNovo)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">Coffins - 3</td><td class="text-right">${formatarMoeda(cofinsNovo)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">IRPJ Adic. 10% (sobre base > R$ 20.000)</td><td class="text-right">${formatarMoeda(adicIrpjNovo)}</td></tr>
        <tr class="border-b"><td class="py-2 text-left">CSLL - 0,97%</td><td class="text-right">${formatarMoeda(csllNovo)}</td></tr>
        <tr class="bg-green-200"><td class="py-2 text-left font-bold">Total Impostos</td><td class="text-right font-bold">${formatarMoeda(totalImpostosNovo)}</td></tr>
        <tr class="bg-green-300"><td class="py-2 text-left font-bold">Alíquota efetiva após consultoria</td><td class="text-right font-bold">${formatarPercentual(aliqEfetivaNova)}</td></tr>
    `;
    
    // Economia Real
    document.getElementById('economiaBtpsMensal').textContent = formatarMoeda(economiaRealMensal);
    document.getElementById('economiaBtpsPerc').textContent = formatarPercentual(percentualEconomia);
    document.getElementById('economiaBtpsAnual').textContent = formatarMoeda(economiaRealAnual);
    document.getElementById('economiaBtps10Anos').textContent = formatarMoeda(economiaTotalAnos);
    
        // Honorários (50% da economia mensal)
        document.getElementById('honorariosTexto').textContent = `${formatarMoeda(honorarios)} (50% da economia mensal)`;
    } else {
        document.getElementById('economiabtps').classList.add('hidden');
    }
    
    // Exibir resultados e botão de PDF
    document.getElementById('resultados').classList.remove('hidden');
    document.getElementById('btnGerarPDF').classList.remove('hidden');
    document.getElementById('resultados').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
