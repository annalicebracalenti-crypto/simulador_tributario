// ====== GERAÇÃO DE PDF ======

function gerarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Variáveis de dados coletados
    const empresa = document.getElementById('empresa').value || 'CLIENTE';
    const cnpj = document.getElementById('cnpj').value || '00.000.000/0000-00';
    const uf = document.getElementById('uf').value;
    const municipio = document.getElementById('municipio').value;
    const tributacao = document.getElementById('tributacao').value;
    
    const receitaBruta = converterParaNumero(document.getElementById('receitaBruta').value);
    const servicosHospitalares = converterParaNumero(document.getElementById('servicosHospitalares').value);
    const consultasMedicas = converterParaNumero(document.getElementById('consultasMedicas').value);
    const numSocios = parseInt(document.getElementById('numSocios').value) || 1;
    const aliqIssHomolog = parseFloat(document.getElementById('aliqIssHomolog').value) || 5;
    
    // Cálculos (replicando a lógica da função calcular)
    const baseIrpjPre = 32;
    const baseCsllPre = 32;
    const baseIssPre = 32;
    const baseIrpjPos = 8;
    const baseCsllPos = 12;
    const baseIssPos = 32;
    const aliqIrpj = 15;
    const aliqAdicIrpj = 10;
    const aliqCsll = 9;
    
    const issFixoPorSocio = converterParaNumero(document.getElementById('issFixoPorSocio').value);
    const issFixoTotal = issFixoPorSocio;
    
    // PRÉ-CONSULTORIA
    const baseCalcIrpjPre = receitaBruta * (baseIrpjPre / 100);
    const baseCalcCsllPre = receitaBruta * (baseCsllPre / 100);
    const baseCalcIssUnipCsllPre = receitaBruta * (baseIssPre / 100);
    const irpjPre = baseCalcIrpjPre * (aliqIrpj / 100);
    const adicIrpjPre = baseCalcIrpjPre * (aliqAdicIrpj / 100);
    const irpjTotalPre = irpjPre + adicIrpjPre;
    const csllPre = baseCalcCsllPre * (aliqCsll / 100);
    const issHomologPre = receitaBruta * (aliqIssHomolog / 100);
    const totalPreConsultoria = irpjTotalPre + csllPre + issHomologPre;
    
    // PÓS-CONSULTORIA
    const baseCalcIrpjPos = servicosHospitalares * (baseIrpjPos / 100);
    const baseCalcCsllPos = servicosHospitalares * (baseCsllPos / 100);
    const baseCalcIssUnipCsllPos = consultasMedicas * (baseIssPos / 100);
    const baseSomadaIrpjPos = baseCalcIrpjPos + baseCalcIssUnipCsllPos;
    const irpjPos = baseSomadaIrpjPos * (aliqIrpj / 100);
    const adicIrpjPos = baseSomadaIrpjPos * (aliqCsll / 100);
    const irpjTotalPos = irpjPos + adicIrpjPos;
    const baseSomadaCsllPos = baseCalcCsllPos + baseCalcIssUnipCsllPos;
    const csllPos = baseSomadaCsllPos * (aliqCsll / 100);
    const issUniprofPos = issFixoTotal;
    const totalPosConsultoria = irpjTotalPos + csllPos + issUniprofPos;
    
    // ECONOMIA
    const economiaIss = issHomologPre - issUniprofPos;
    const economiaIssAnual = economiaIss * 12;
    const economiaTotal = totalPreConsultoria - totalPosConsultoria;
    const economiaTotalAnual = economiaTotal * 12;
    
    // ALÍQUOTAS EFETIVAS
    const aliqEfIrpjPre = (irpjPre / receitaBruta) * 100;
    const aliqEfIrpjPos = (irpjPos / receitaBruta) * 100;
    const aliqEfIrpjAdicPre = (adicIrpjPre / receitaBruta) * 100;
    const aliqEfIrpjAdicPos = (adicIrpjPos / receitaBruta) * 100;
    const aliqEfCsllPre = (csllPre / receitaBruta) * 100;
    const aliqEfCsllPos = (csllPos / receitaBruta) * 100;
    const aliqEfIssPre = (issHomologPre / receitaBruta) * 100;
    const aliqEfIssPos = (issUniprofPos / receitaBruta) * 100;
    
    // ====== ESTRUTURA DO PDF ======
    
    let yPos = 20;
    
    // CABEÇALHO
    doc.setFillColor(30, 58, 138); // Azul escuro
    doc.rect(0, 0, 210, 35, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('SIMULADOR TRIBUTÁRIO', 105, 15, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Análise de Viabilidade Econômica - BTPS vs ISS Fixo', 105, 25, { align: 'center' });
    
    yPos = 45;
    
    // DADOS DA EMPRESA
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('DADOS DA EMPRESA', 14, yPos);
    yPos += 7;
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(`Empresa: ${empresa}`, 14, yPos);
    doc.text(`CNPJ: ${cnpj}`, 120, yPos);
    yPos += 5;
    doc.text(`Município: ${municipio} - ${uf}`, 14, yPos);
    doc.text(`Tributação: ${tributacao}`, 120, yPos);
    yPos += 10;
    
    // TABELA PRINCIPAL DE COMPARAÇÃO
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('COMPARATIVO DE TRIBUTOS (VALORES MENSAIS)', 14, yPos);
    yPos += 5;
    
    doc.autoTable({
        startY: yPos,
        head: [['Descrição', '%', 'Pré-Consultoria', '%', 'Pós-Consultoria']],
        body: [
            ['Receita Bruta', '-', formatarMoeda(receitaBruta), '-', formatarMoeda(receitaBruta)],
            ['  Serviços Hospitalares', '-', formatarMoeda(servicosHospitalares), '-', formatarMoeda(servicosHospitalares)],
            ['  Consultas Médicas', '-', formatarMoeda(consultasMedicas), '-', formatarMoeda(consultasMedicas)],
            ['', '', '', '', ''],
            [{ content: 'Base de cálculo IRPJ', styles: { fontStyle: 'bold' } }, 
             `${baseIrpjPre}%`, 
             { content: formatarMoeda(baseCalcIrpjPre), styles: { fontStyle: 'bold' } }, 
             `${baseIrpjPos}%`, 
             { content: formatarMoeda(baseCalcIrpjPos), styles: { fontStyle: 'bold' } }],
            [{ content: 'Base de cálculo CSLL', styles: { fontStyle: 'bold' } }, 
             `${baseCsllPre}%`, 
             { content: formatarMoeda(baseCalcCsllPre), styles: { fontStyle: 'bold' } }, 
             `${baseCsllPos}%`, 
             { content: formatarMoeda(baseCalcCsllPos), styles: { fontStyle: 'bold' } }],
            [{ content: 'Base de cálculo ISS UNIP/CSLL', styles: { fontStyle: 'bold' } }, 
             `${baseIssPre}%`, 
             { content: formatarMoeda(baseCalcIssUnipCsllPre), styles: { fontStyle: 'bold' } }, 
             `${baseIssPos}%`, 
             { content: formatarMoeda(baseCalcIssUnipCsllPos), styles: { fontStyle: 'bold' } }],
            ['', '', '', '', ''],
            ['IRPJ', `${aliqIrpj}%`, formatarMoeda(irpjPre), `${aliqIrpj}%`, formatarMoeda(irpjPos)],
            ['Adic. IRPJ', `${aliqAdicIrpj}%`, formatarMoeda(adicIrpjPre), `${aliqAdicIrpj}%`, formatarMoeda(adicIrpjPos)],
            ['CSLL', `${aliqCsll}%`, formatarMoeda(csllPre), `${aliqCsll}%`, formatarMoeda(csllPos)],
            [{ content: 'ISS Homologação (Variável)', styles: { fontStyle: 'bold', fillColor: [255, 237, 213] } }, 
             { content: `${aliqIssHomolog.toFixed(2)}%`, styles: { fontStyle: 'bold', fillColor: [255, 237, 213] } }, 
             { content: formatarMoeda(issHomologPre), styles: { fontStyle: 'bold', fillColor: [255, 237, 213] } }, 
             '', ''],
            [{ content: 'ISS Uniprofissional (Fixo)', styles: { fontStyle: 'bold', fillColor: [255, 237, 213] } }, 
             { content: `${numSocios} sócios`, styles: { fontStyle: 'bold', fillColor: [255, 237, 213] } }, 
             '', '', 
             { content: formatarMoeda(issUniprofPos), styles: { fontStyle: 'bold', fillColor: [255, 237, 213] } }],
            ['', '', '', '', ''],
            [{ content: 'TOTAL IRPJ, CSLL E ISS', styles: { fontStyle: 'bold', fillColor: [229, 231, 235] } }, 
             '', 
             { content: formatarMoeda(totalPreConsultoria), styles: { fontStyle: 'bold', fontSize: 11, fillColor: [229, 231, 235] } }, 
             '', 
             { content: formatarMoeda(totalPosConsultoria), styles: { fontStyle: 'bold', fontSize: 11, fillColor: [229, 231, 235] } }],
        ],
        theme: 'grid',
        headStyles: { fillColor: [30, 58, 138], textColor: 255, fontStyle: 'bold', halign: 'center' },
        styles: { fontSize: 8, cellPadding: 3 },
        columnStyles: {
            0: { cellWidth: 70 },
            1: { halign: 'center', cellWidth: 20 },
            2: { halign: 'right', cellWidth: 35 },
            3: { halign: 'center', cellWidth: 20 },
            4: { halign: 'right', cellWidth: 35 }
        }
    });
    
    yPos = doc.lastAutoTable.finalY + 10;
    
    // ECONOMIA ANUAL - DESTAQUE
    doc.setFillColor(5, 150, 105);
    doc.roundedRect(14, yPos, 182, 15, 3, 3, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('💰 ECONOMIA ANUAL COM ISS FIXO:', 20, yPos + 6);
    doc.text(formatarMoeda(economiaIssAnual), 180, yPos + 6, { align: 'right' });
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Economia Total Mensal: ${formatarMoeda(economiaTotal)} | Economia Total Anual: ${formatarMoeda(economiaTotalAnual)}`, 105, yPos + 12, { align: 'center' });
    
    yPos += 20;
    
    // NOVA PÁGINA PARA ALÍQUOTAS EFETIVAS
    doc.addPage();
    yPos = 20;
    
    // CABEÇALHO DA SEGUNDA PÁGINA
    doc.setFillColor(30, 58, 138);
    doc.rect(0, 0, 210, 25, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('ALÍQUOTAS EFETIVAS DOS TRIBUTOS', 105, 15, { align: 'center' });
    
    yPos = 35;
    
    // TABELA DE ALÍQUOTAS EFETIVAS
    doc.autoTable({
        startY: yPos,
        head: [['Tributo', '% Pré-Consultoria', '% Pós-Consultoria', 'Benefício']],
        body: [
            ['IRPJ', formatarPercentual(aliqEfIrpjPre), formatarPercentual(aliqEfIrpjPos), formatarPercentual(aliqEfIrpjPre - aliqEfIrpjPos)],
            ['IRPJ ADIC', formatarPercentual(aliqEfIrpjAdicPre), formatarPercentual(aliqEfIrpjAdicPos), formatarPercentual(aliqEfIrpjAdicPre - aliqEfIrpjAdicPos)],
            ['CSLL', formatarPercentual(aliqEfCsllPre), formatarPercentual(aliqEfCsllPos), formatarPercentual(aliqEfCsllPre - aliqEfCsllPos)],
            ['PIS', '0,65%', '0,65%', '0,00%'],
            ['COFINS', '3,00%', '3,00%', '0,00%'],
            [{ content: 'Total % Federais', styles: { fontStyle: 'bold', fillColor: [75, 85, 99], textColor: 255 } },
             { content: formatarPercentual(aliqEfIrpjPre + aliqEfIrpjAdicPre + aliqEfCsllPre + 3.65), styles: { fontStyle: 'bold', fillColor: [75, 85, 99], textColor: 255 } },
             { content: formatarPercentual(aliqEfIrpjPos + aliqEfIrpjAdicPos + aliqEfCsllPos + 3.65), styles: { fontStyle: 'bold', fillColor: [75, 85, 99], textColor: 255 } },
             { content: formatarPercentual((aliqEfIrpjPre + aliqEfIrpjAdicPre + aliqEfCsllPre) - (aliqEfIrpjPos + aliqEfIrpjAdicPos + aliqEfCsllPos)), styles: { fontStyle: 'bold', fillColor: [75, 85, 99], textColor: 255 } }],
            ['ISS - Município', formatarPercentual(aliqEfIssPre), formatarPercentual(aliqEfIssPos), formatarPercentual(aliqEfIssPre - aliqEfIssPos)],
            [{ content: 'TOTAL %', styles: { fontStyle: 'bold', fontSize: 11, fillColor: [30, 58, 138], textColor: 255 } },
             { content: formatarPercentual(aliqEfIrpjPre + aliqEfIrpjAdicPre + aliqEfCsllPre + aliqEfIssPre + 3.65), styles: { fontStyle: 'bold', fontSize: 11, fillColor: [30, 58, 138], textColor: 255 } },
             { content: formatarPercentual(aliqEfIrpjPos + aliqEfIrpjAdicPos + aliqEfCsllPos + aliqEfIssPos + 3.65), styles: { fontStyle: 'bold', fontSize: 11, fillColor: [30, 58, 138], textColor: 255 } },
             { content: formatarPercentual((aliqEfIrpjPre + aliqEfIrpjAdicPre + aliqEfCsllPre + aliqEfIssPre) - (aliqEfIrpjPos + aliqEfIrpjAdicPos + aliqEfCsllPos + aliqEfIssPos)), styles: { fontStyle: 'bold', fontSize: 11, fillColor: [30, 58, 138], textColor: 255 } }],
        ],
        theme: 'grid',
        headStyles: { fillColor: [30, 58, 138], textColor: 255, fontStyle: 'bold', halign: 'center' },
        styles: { fontSize: 9, cellPadding: 4 },
        columnStyles: {
            0: { cellWidth: 60 },
            1: { halign: 'center', cellWidth: 40 },
            2: { halign: 'center', cellWidth: 40 },
            3: { halign: 'center', cellWidth: 40 }
        }
    });
    
    yPos = doc.lastAutoTable.finalY + 15;
    
    // CONCLUSÕES E OBSERVAÇÕES
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('OBSERVAÇÕES:', 14, yPos);
    yPos += 7;
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    const observacoes = [
        `• A economia total mensal estimada é de ${formatarMoeda(economiaTotal)}, representando uma redução de`,
        `  ${((economiaTotal / totalPreConsultoria) * 100).toFixed(2)}% na carga tributária mensal.`,
        ``,
        `• O ISS Fixo Uniprofissional de ${formatarMoeda(issUniprofPos)} (${numSocios} sócio${numSocios > 1 ? 's' : ''}) representa uma`,
        `  economia de ${formatarMoeda(economiaIss)} por mês em relação ao ISS Homologação.`,
        ``,
        `• Bases de cálculo otimizadas: IRPJ (8%), CSLL (12%) vs convencional (32%).`,
        ``,
        `• Consulte sempre um contador qualificado para análise detalhada e planejamento tributário.`
    ];
    
    observacoes.forEach(obs => {
        doc.text(obs, 14, yPos);
        yPos += 5;
    });
    
    // RODAPÉ
    const dataAtual = new Date().toLocaleDateString('pt-BR', { 
        day: '2-digit', 
        month: '2-digit', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text(`Relatório gerado em ${dataAtual}`, 14, 285);
    doc.text('Simulador Tributário - BTPS e ISS Fixo', 196, 285, { align: 'right' });
    
    // SALVAR PDF
    const nomeArquivo = `Simulador_Tributario_${empresa.replace(/\s+/g, '_')}_${new Date().getTime()}.pdf`;
    doc.save(nomeArquivo);
}
