    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'system-ui', 'sans-serif'],
          },
          colors: {
            navy: {
              900: '#0f172a',
              800: '#1e293b',
              700: '#334155',
            }
          }
        }
      }
    }

    // 1. CONSOLIDATED RECALIBRATED DATASET (2026) — Direct EUR gross/year bands (NO flat -23% multiplier)
    const countriesData = [
      {
        id: 'es',
        name: 'España',
        flag: '🇪🇸',
        hubs: 'Madrid / Barcelona',
        isEU: true,
        salaries: { junior: 25000, mid: 36500, senior: 52500 },
        rawSalaries: { junior: 33500, mid: 50500, senior: 72000 },
        salaryLabel: { junior: '22–28k €', mid: '32–41k €', senior: '46–59k €' },
        rent: 1250,
        basicMonthly: 720,
        effNet: 0.73,
        taxNote: '~27% retención/SS aprox. (neto ×0.73)',
        epiScore: 539,
        epiLabel: '539 (Moderado)',
        epiCategory: 'moderado',
        note: 'Mercado local competitivo en remoto; brecha marcada frente a hubs del norte.',
        pros: [
          'Excelente clima, calidad de vida y coste moderado fuera del centro.',
          'Fácil acceso a equipos remotos y sin barrera idiomática para hispanohablantes.',
          'Buen encaje para perfiles que priorizan entorno social y estabilidad.'
        ],
        cons: [
          'Bandas locales contenidas frente a Suiza, Irlanda o Reino Unido.',
          'El alquiler en Madrid/Barcelona sigue pesando en perfiles Junior/Mid.',
          'Menor presencia de compensación en equity en pymes locales.'
        ],
        sources: 'Recalibración 2026 (Randstad Research 2027 contrastado con ofertas locales .NET) · EPA T3 2026.'
      },
      {
        id: 'ch',
        name: 'Suiza',
        flag: '🇨🇭',
        hubs: 'Zúrich / Berna',
        isEU: false,
        salaries: { junior: 82000, mid: 98000, senior: 118000 },
        rawSalaries: { junior: 90000, mid: 115000, senior: 150000 },
        salaryLabel: { junior: '75–89k €', mid: '90–106k €', senior: '108–128k €' },
        rent: 2500,
        basicMonthly: 1150,
        effNet: 0.78,
        taxNote: '~22% impuesto efectivo aprox. (neto ×0.78)',
        epiScore: 557,
        epiLabel: '557 (Alto)',
        epiCategory: 'alto',
        note: 'Líder en ahorro neto absoluto incluso tras calibrar TC inflados.',
        pros: [
          'Mayor capacidad de ahorro anual en todos los tramos de experiencia.',
          'Fiscalidad muy favorable y estabilidad institucional.',
          'Alta demanda en banca, seguros y plataformas críticas .NET.'
        ],
        cons: [
          'Alquiler y servicios muy elevados; vivienda pet-friendly exige filtro estricto.',
          'Fuera de la UE (permiso de trabajo/residencia requerido).',
          'Idioma local (alemán/francés) ventajoso fuera de hubs internacionales.'
        ],
        sources: 'Recalibración 2026 (Levels.fyi base/TC ajustado a bandas reales CHF→EUR).'
      },
      {
        id: 'de',
        name: 'Alemania',
        flag: '🇩🇪',
        hubs: 'Berlín',
        isEU: true,
        salaries: { junior: 43000, mid: 62000, senior: 82000 },
        rawSalaries: { junior: 56000, mid: 74100, senior: 88000 },
        salaryLabel: { junior: '39–47k €', mid: '56–68k €', senior: '74–90k €' },
        rent: 1150,
        basicMonthly: 900,
        effNet: 0.62,
        taxNote: '~38% impuesto/SS aprox. (neto ×0.62)',
        epiScore: 611,
        epiLabel: '611 (Muy alto, #4)',
        epiCategory: 'muy-alto',
        note: 'Equilibrio sólido entre alquiler contenido y tejido industrial/enterprise.',
        pros: [
          'Alquiler de referencia (1.150 €/mes) mucho más manejable que Dublín o Londres.',
          'Ecosistema amplio en automoción, SaaS B2B y arquitectura .NET.',
          'Buen nivel de inglés en Berlín y marcos de movilidad UE.'
        ],
        cons: [
          'Cuña fiscal y cotizaciones altas para solteros (neto ~62%).',
          'Procesos de contratación y trámites administrativos lentos.',
          'Mayor competencia en alemán para puestos fuera de startups.'
        ],
        sources: 'Recalibración 2026 (Ravio P3 / mercado Berlín .NET) · EF EPI 2026.'
      },
      {
        id: 'ie',
        name: 'Irlanda',
        flag: '🇮🇪',
        hubs: 'Dublín',
        isEU: true,
        salaries: { junior: 48000, mid: 65000, senior: 86000 },
        rawSalaries: { junior: 52000, mid: 65000, senior: 83500 },
        salaryLabel: { junior: '44–52k €', mid: '58–72k €', senior: '77–95k €' },
        rent: 2150,
        basicMonthly: 1000,
        effNet: 0.67,
        taxNote: '~33% impuesto/USC/PRSI aprox. (neto ×0.67)',
        epiScore: 680,
        epiLabel: 'Idioma nativo',
        epiCategory: 'nativo',
        note: 'Inglés nativo y multinacionales, pero vivienda muy tensionada.',
        pros: [
          'Sin barrera de idioma y fuerte presencia de sedes EMEA.',
          'Bandas estables en servicios financieros y cloud .NET.',
          'Acceso directo dentro de la UE.'
        ],
        cons: [
          'Alquiler alto (2.150 €/mes) que reduce el margen de ahorro.',
          'Oferta limitada y competitiva para alquiler con mascotas.',
          'Clima húmedo y variable.'
        ],
        sources: 'Recalibración 2026 (Morgan McKinley Dublín .NET contrastado con mercado).'
      },
      {
        id: 'nl',
        name: 'Países Bajos',
        flag: '🇳🇱',
        hubs: 'Ámsterdam',
        isEU: true,
        salaries: { junior: 46000, mid: 65000, senior: 85000 },
        rawSalaries: { junior: 54000, mid: 73200, senior: 97500 },
        salaryLabel: { junior: '42–50k €', mid: '59–71k €', senior: '77–93k €' },
        rent: 2250,
        basicMonthly: 960,
        effNet: 0.66,
        taxNote: '~34% impuesto/SS aprox. (neto ×0.66)',
        epiScore: 609,
        epiLabel: '609 (Muy alto, #5)',
        epiCategory: 'muy-alto',
        note: 'Cultura internacional y conciliación; vivienda como principal cuello de botella.',
        pros: [
          'Inglés excelente y entorno laboral muy internacional.',
          'Fuerte demanda en fintech, logística y comercio electrónico.',
          'Buena conectividad ferroviaria y ciclista.'
        ],
        cons: [
          'Alquiler elevado (2.250 €/mes) que comprime el ahorro neto.',
          'Cambios regulatorios en incentivos fiscales para expatriados.',
          'Difícil acceso a vivienda en Ámsterdam.'
        ],
        sources: 'Recalibración 2026 (Ravio P3 / mercado Ámsterdam .NET) · EF EPI 2026.'
      },
      {
        id: 'at',
        name: 'Austria',
        flag: '🇦🇹',
        hubs: 'Viena',
        isEU: true,
        salaries: { junior: 40000, mid: 58000, senior: 76000 },
        rawSalaries: { junior: 48000, mid: 64000, senior: 74000 },
        salaryLabel: { junior: '36–44k €', mid: '52–64k €', senior: '69–83k €' },
        rent: 1100,
        basicMonthly: 820,
        effNet: 0.64,
        taxNote: '~36% impuesto/SS aprox. (neto ×0.64)',
        epiScore: 613,
        epiLabel: '613 (Muy alto, #2)',
        epiCategory: 'muy-alto',
        note: 'Coste de vivienda contenido y gran calidad urbana en Viena.',
        pros: [
          'Alquiler de 1.100 €/mes con excelente transporte y parques.',
          'Nivel de inglés muy alto y estabilidad social.',
          'Buena relación ahorro/bienestar para perfiles Mid y Senior.'
        ],
        cons: [
          'Volumen de vacantes .NET menor que en Alemania o Reino Unido.',
          'Fiscalidad progresiva exigente en tramos superiores.',
          'Alemán útil para sectores públicos o tradicionales.'
        ],
        sources: 'Recalibración 2026 (mercado Viena .NET) · EF EPI 2026.'
      },
      {
        id: 'uk',
        name: 'Reino Unido',
        flag: '🇬🇧',
        hubs: 'Londres',
        isEU: false,
        salaries: { junior: 46000, mid: 68000, senior: 92000 },
        rawSalaries: { junior: 58000, mid: 83000, senior: 114000 },
        salaryLabel: { junior: '42–50k €', mid: '61–75k €', senior: '83–101k €' },
        rent: 2550,
        basicMonthly: 1020,
        effNet: 0.69,
        taxNote: '~31% impuesto/NI aprox. (neto ×0.69)',
        epiScore: 680,
        epiLabel: 'Idioma nativo',
        epiCategory: 'nativo',
        note: 'Profundidad de mercado .NET altísima, pero vivienda y visado penalizan.',
        pros: [
          'Mayor profundidad de ofertas .NET en banca, seguros y consultoría.',
          'Inglés nativo y techos salariales altos en Senior.',
          'Ecosistema de producto muy maduro.'
        ],
        cons: [
          'Alquiler muy alto (2.550 €/mes) en Londres.',
          'Fuera de la UE: requisitos de patrocinio/visado.',
          'Coste de desplazamientos diarios elevado.'
        ],
        sources: 'Recalibración 2026 (Ravio P3 / mercado Londres GBP→EUR).'
      },
      {
        id: 'pl',
        name: 'Polonia',
        flag: '🇵🇱',
        hubs: 'Varsovia',
        isEU: true,
        salaries: { junior: 21000, mid: 36000, senior: 52000 },
        rawSalaries: { junior: 34000, mid: 52000, senior: 64500 },
        salaryLabel: { junior: '18–24k €', mid: '32–40k €', senior: '46–58k €' },
        rent: 845,
        basicMonthly: 640,
        effNet: 0.68,
        taxNote: '~32% ref. mixta / B2B variable (neto ×0.68)',
        epiScore: 587,
        epiLabel: '587 (Alto)',
        epiCategory: 'alto',
        note: 'Alquiler más bajo del panel; fuerte arbitraje en modelos remotos/B2B.',
        pros: [
          'Alquiler más bajo (845 €/mes) y gastos básicos contenidos.',
          'Gran cantera de ingeniería y centros de servicios compartidos.',
          'Buen potencial de ahorro si se captura compensación internacional.'
        ],
        cons: [
          'Salarios locales moderados en tramos Junior y Mid.',
          'Diferencias notables entre contrato laboral y B2B.',
          'Clima invernal severo.'
        ],
        sources: 'Recalibración 2026 (mercado Varsovia .NET PLN→EUR) · EF EPI 2026.'
      }
    ];

    // 2. STATE
    let currentExp = 'mid';         // 'junior' | 'mid' | 'senior'
    let currentHousing = 'moderate'; // 'moderate' | 'solo'
    let showRawRef = false;         // auditability toggle
    let sortKey = 'saving';
    let sortAsc = false;

    let salaryChartInstance = null;
    let scatterChartInstance = null;

    // 3. HELPERS
    const fmtEur = (n) => new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(n);

    function computeMetrics(country) {
      const gross = country.salaries[currentExp];
      const rawGross = country.rawSalaries[currentExp];
      const net = Math.round(gross * country.effNet);
      const rawNet = Math.round(rawGross * country.effNet);
      const rentFactor = currentHousing === 'solo' ? 1.0 : 0.72;
      const basicFactor = currentHousing === 'solo' ? 1.0 : 0.82;
      const annualRent = Math.round(country.rent * rentFactor * 12);
      const annualBasic = Math.round(country.basicMonthly * basicFactor * 12);
      const saving = net - annualRent - annualBasic;
      const rawSaving = rawNet - annualRent - annualBasic;
      return {
        ...country,
        gross,
        rawGross,
        tax: Math.round((1 - country.effNet) * 100),
        net,
        rawNet,
        annualRent,
        annualBasic,
        saving,
        rawSaving,
        displayRent: Math.round(country.rent * rentFactor)
      };
    }

    function getEpiColor(category) {
      switch (category) {
        case 'nativo': return 'rgba(16, 185, 129, 0.85)';
        case 'muy-alto': return 'rgba(2, 132, 199, 0.85)';
        case 'alto': return 'rgba(245, 158, 11, 0.85)';
        default: return 'rgba(148, 163, 184, 0.85)';
      }
    }

    function getEpiBadgeClasses(category) {
      switch (category) {
        case 'nativo': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
        case 'muy-alto': return 'bg-sky-50 text-sky-700 border-sky-200';
        case 'alto': return 'bg-amber-50 text-amber-700 border-amber-200';
        default: return 'bg-slate-100 text-slate-600 border-slate-200';
      }
    }

    // 4. RENDER FUNCTIONS
    function updateAll() {
      const enriched = countriesData.map(computeMetrics);
      const sortedBySaving = [...enriched].sort((a, b) => b.saving - a.saving);

      const expText = currentExp === 'junior' ? 'Junior' : currentExp === 'mid' ? 'Mid' : 'Senior';
      const housingText = currentHousing === 'solo' ? '1 hab centro' : 'Ahorro moderado / pet-friendly';
      document.getElementById('heroActiveProfile').textContent = `${expText} · ${housingText}`;
      document.getElementById('heroTopSaving').textContent = fmtEur(sortedBySaving[0].saving);

      const avgGross = Math.round(enriched.reduce((s, c) => s + c.gross, 0) / enriched.length);
      document.getElementById('kpiAvgGross').textContent = fmtEur(avgGross);

      const topNet = [...enriched].sort((a, b) => b.net - a.net)[0];
      document.getElementById('kpiTopNet').textContent = fmtEur(topNet.net);
      document.getElementById('kpiTopNetCountry').textContent = `${topNet.flag} ${topNet.name} (${topNet.hubs})`;

      document.getElementById('kpiTopSaving').textContent = fmtEur(sortedBySaving[0].saving);
      document.getElementById('kpiTopSavingCountry').textContent = `${sortedBySaving[0].flag} ${sortedBySaving[0].name} (${sortedBySaving[0].hubs})`;

      document.getElementById('housingFormulaHint').textContent =
        currentHousing === 'solo'
          ? 'Cálculo: Neto − (Alquiler 100% × 12) − Gastos básicos'
          : 'Cálculo: Neto − (Alquiler 72% × 12 · pet-friendly) − Gastos reducidos (82%)';

      renderSalaryChart(sortedBySaving);
      renderScatterChart(enriched);
      renderCards(sortedBySaving);
      renderTable(enriched);
    }

    function renderSalaryChart(data) {
      const ctx = document.getElementById('salaryChart').getContext('2d');
      const labels = data.map(c => `${c.flag} ${c.name}`);
      const grossVals = data.map(c => c.gross);
      const netVals = data.map(c => c.net);
      const savingVals = data.map(c => c.saving);

      if (salaryChartInstance) {
        salaryChartInstance.destroy();
      }

      salaryChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
          labels,
          datasets: [
            {
              label: 'Salario Bruto',
              data: grossVals,
              backgroundColor: '#334155',
              borderRadius: 4,
              barPercentage: 0.85,
              categoryPercentage: 0.72
            },
            {
              label: 'Neto Estimado',
              data: netVals,
              backgroundColor: '#10b981',
              borderRadius: 4,
              barPercentage: 0.85,
              categoryPercentage: 0.72
            },
            {
              label: 'Ahorro Anual Est.',
              data: savingVals,
              backgroundColor: '#f59e0b',
              borderRadius: 4,
              barPercentage: 0.85,
              categoryPercentage: 0.72
            }
          ]
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', axis: 'y', intersect: false },
          plugins: {
            legend: {
              position: 'top',
              labels: { boxWidth: 12, font: { family: 'Inter', size: 12, weight: '600' }, color: '#334155' }
            },
            tooltip: {
              backgroundColor: '#0f172a',
              titleFont: { family: 'Inter', size: 13, weight: '700' },
              bodyFont: { family: 'Inter', size: 12 },
              padding: 12,
              callbacks: {
                label: (ctx) => ` ${ctx.dataset.label}: ${fmtEur(ctx.parsed.x)}`
              }
            }
          },
          scales: {
            x: {
              grid: { color: '#e2e8f0' },
              ticks: {
                color: '#64748b',
                font: { family: 'Inter', size: 11 },
                callback: (v) => `${Math.round(v / 1000)}k €`
              }
            },
            y: {
              grid: { display: false },
              ticks: {
                color: '#0f172a',
                font: { family: 'Inter', size: 12, weight: '600' }
              }
            }
          }
        }
      });
    }

    function renderScatterChart(data) {
      const ctx = document.getElementById('scatterChart').getContext('2d');
      const points = data.map(c => ({
        x: c.rent,
        y: c.net,
        r: Math.max(9, Math.round((c.epiScore - 480) / 11)),
        country: c
      }));

      if (scatterChartInstance) {
        scatterChartInstance.destroy();
      }

      scatterChartInstance = new Chart(ctx, {
        type: 'bubble',
        data: {
          datasets: [{
            label: 'Mercados Europeos',
            data: points,
            backgroundColor: points.map(p => getEpiColor(p.country.epiCategory)),
            borderColor: '#ffffff',
            borderWidth: 2,
            hoverBorderColor: '#0f172a',
            hoverBorderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          onClick: (evt, els) => {
            if (els.length > 0) {
              const idx = els[0].index;
              openModal(points[idx].country.id);
            }
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#0f172a',
              padding: 12,
              callbacks: {
                title: (items) => {
                  const c = items[0].raw.country;
                  return `${c.flag} ${c.name} (${c.hubs})`;
                },
                label: (item) => {
                  const c = item.raw.country;
                  return [
                    ` Neto est.: ${fmtEur(c.net)}/año`,
                    ` Alquiler 1h centro: ${fmtEur(c.rent)}/mes`,
                    ` Inglés (EF EPI): ${c.epiLabel}`,
                    ` Ahorro est.: ${fmtEur(c.saving)}/año`
                  ];
                }
              }
            }
          },
          scales: {
            x: {
              title: {
                display: true,
                text: 'Alquiler 1 hab centro (€/mes)',
                color: '#475569',
                font: { family: 'Inter', size: 11, weight: '600' }
              },
              min: 1000,
              max: 3400,
              grid: { color: '#e2e8f0' },
              ticks: {
                color: '#64748b',
                callback: (v) => `${v} €`
              }
            },
            y: {
              title: {
                display: true,
                text: 'Salario Neto Est. (€/año)',
                color: '#475569',
                font: { family: 'Inter', size: 11, weight: '600' }
              },
              grid: { color: '#e2e8f0' },
              ticks: {
                color: '#64748b',
                callback: (v) => `${Math.round(v / 1000)}k €`
              }
            }
          }
        }
      });
    }

    function renderCards(data) {
      const grid = document.getElementById('countryCardsGrid');
      grid.innerHTML = data.map((c, idx) => {
        const savingColor = c.saving >= 18000 ? 'text-emerald-600' : c.saving >= 6000 ? 'text-amber-600' : 'text-rose-600';
        const statusBadge = `<span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Recalibrada 2026</span>`;
        const rankBadge = idx === 0
          ? `<span class="px-2 py-0.5 text-[11px] font-bold rounded-full bg-amber-100 text-amber-800 border border-amber-200">#1 Ahorro</span>`
          : `<span class="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-slate-100 text-slate-500">#${idx + 1}</span>`;

        return `
          <article
            onclick="openModal('${c.id}')"
            class="card-hover cursor-pointer bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between shadow-sm"
          >
            <div>
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="text-xl">${c.flag}</span>
                    <h3 class="font-bold text-slate-900 text-base">${c.name}</h3>
                  </div>
                  <p class="text-xs text-slate-500 mt-0.5">${c.hubs}</p>
                </div>
                ${rankBadge}
              </div>
              <div class="mt-2">${statusBadge}</div>

              <div class="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                <div class="flex justify-between">
                  <span class="text-slate-500">Salario bruto</span>
                  <span class="font-semibold text-slate-800">${fmtEur(c.gross)}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-500">Neto (${c.tax}% imp.)</span>
                  <span class="font-semibold text-slate-800">${fmtEur(c.net)}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-slate-500">Alquiler est.</span>
                  <span class="font-semibold text-slate-800">${fmtEur(c.displayRent)}/mes</span>
                </div>
              </div>
            </div>

            <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <div>
                <div class="text-[10px] uppercase tracking-wider font-semibold text-slate-400">Ahorro anual</div>
                <div class="text-lg font-extrabold ${savingColor}">${fmtEur(c.saving)}</div>
              </div>
              <span class="px-2 py-1 text-[11px] font-medium rounded-lg border ${getEpiBadgeClasses(c.epiCategory)}">
                ${c.epiCategory === 'nativo' ? 'Nativo' : c.epiScore}
              </span>
            </div>
          </article>
        `;
      }).join('');
    }

    function renderTable(data) {
      const search = document.getElementById('searchInput').value.trim().toLowerCase();
      const euFilter = document.getElementById('euFilter').value;
      const langFilter = document.getElementById('langFilter').value;

      let filtered = data.filter(c => {
        const matchesSearch = !search ||
          c.name.toLowerCase().includes(search) ||
          c.hubs.toLowerCase().includes(search);
        const matchesEU = euFilter === 'all' ||
          (euFilter === 'ue' && c.isEU) ||
          (euFilter === 'no-ue' && !c.isEU);
        const matchesLang = langFilter === 'all' || c.epiCategory === langFilter;
        return matchesSearch && matchesEU && matchesLang;
      });

      filtered.sort((a, b) => {
        const valA = a[sortKey];
        const valB = b[sortKey];
        if (typeof valA === 'string') {
          return sortAsc ? valA.localeCompare(valB, 'es') : valB.localeCompare(valA, 'es');
        }
        return sortAsc ? valA - valB : valB - valA;
      });

      // Update header sort arrows
      document.querySelectorAll('th[data-sort]').forEach(th => {
        const ind = th.querySelector('.sort-ind');
        if (th.dataset.sort === sortKey) {
          ind.textContent = sortAsc ? '▲' : '▼';
          ind.classList.add('text-emerald-600');
        } else {
          ind.textContent = '';
          ind.classList.remove('text-emerald-600');
        }
      });

      const tbody = document.getElementById('tableBody');
      if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="py-8 text-center text-slate-500 text-sm">No hay mercados que coincidan con los filtros seleccionados.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(c => {
        const savingColor = c.saving >= 18000 ? 'text-emerald-600' : c.saving >= 6000 ? 'text-amber-600' : 'text-rose-600';
        const statusChip = `<span class="inline-flex mt-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Recalibrada 2026</span>`;
        const grossRefSub = c.recalibrated
          ? `<div class="text-[11px] text-slate-500">${c.salaryLabel[currentExp]}</div>`
          : `<div class="text-[11px] text-slate-400 ${showRawRef ? '' : 'line-through'}">Ref: ${fmtEur(c.rawGross)}</div>`;
        return `
          <tr onclick="openModal('${c.id}')" class="hover:bg-slate-50 cursor-pointer transition-colors">
            <td class="py-3.5 px-4">
              <div class="flex items-center gap-2.5">
                <span class="text-lg">${c.flag}</span>
                <div>
                  <div class="font-semibold text-slate-900">${c.name}</div>
                  <div class="text-xs text-slate-500">${c.hubs}</div>
                  ${statusChip}
                </div>
              </div>
            </td>
            <td class="py-3.5 px-4 text-right font-medium text-slate-800">
              <div>${fmtEur(c.gross)}</div>
              ${showRawRef ? `<div class="text-[11px] text-slate-400 line-through">Ref: ${fmtEur(c.rawGross)}</div>` : ''}
            </td>
            <td class="py-3.5 px-4 text-right text-slate-600">${c.tax}%</td>
            <td class="py-3.5 px-4 text-right font-semibold text-slate-900">${fmtEur(c.net)}</td>
            <td class="py-3.5 px-4 text-right text-slate-700">${fmtEur(c.rent)}/mes</td>
            <td class="py-3.5 px-4 text-center">
              <span class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border ${getEpiBadgeClasses(c.epiCategory)}">
                ${c.epiLabel}
              </span>
            </td>
            <td class="py-3.5 px-4 text-right font-bold ${savingColor}">${fmtEur(c.saving)}</td>
            <td class="py-3.5 px-4 text-center">
              <span class="inline-flex px-2 py-0.5 rounded-md text-xs font-semibold ${c.isEU ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-600'}">
                ${c.isEU ? 'UE' : 'No-UE'}
              </span>
            </td>
          </tr>
        `;
      }).join('');
    }

    // 5. MODAL DETAIL
    function openModal(countryId) {
      const base = countriesData.find(c => c.id === countryId);
      if (!base) return;
      const c = computeMetrics(base);

      document.getElementById('modalFlag').textContent = c.flag;
      document.getElementById('modalTitle').textContent = c.name;
      document.getElementById('modalHub').textContent = `${c.hubs} · ${c.isEU ? 'Unión Europea' : 'Fuera de la UE'} · EF EPI 2026: ${c.epiLabel}`;

      const savingColor = c.saving >= 18000 ? 'text-emerald-600' : c.saving >= 6000 ? 'text-amber-600' : 'text-rose-600';

      document.getElementById('modalBody').innerHTML = `
        <div class="grid grid-cols-2 gap-3">
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
            <div class="text-xs text-slate-500">Salario Bruto Recalibrado (${currentExp.toUpperCase()})</div>
            <div class="text-lg font-bold text-slate-900 mt-0.5">${fmtEur(c.gross)}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">Banda: ${c.salaryLabel[currentExp]}</div>
          </div>
          <div class="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5">
            <div class="text-xs text-emerald-700">Ahorro Anual Est.</div>
            <div class="text-lg font-extrabold ${savingColor} mt-0.5">${fmtEur(c.saving)}</div>
            <div class="text-[11px] text-emerald-700/80 mt-0.5">${currentHousing === 'solo' ? '1 hab centro' : 'Ahorro moderado / pet-friendly'}</div>
          </div>
        </div>

        ${showRawRef ? `
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs">
          <div class="font-bold text-slate-800 text-sm mb-1">Auditoría: referencia previa sin calibrar</div>
          <div class="flex justify-between py-1 border-b border-slate-200/70">
            <span class="text-slate-500">Bruto previo (TC/agregadores)</span>
            <span class="font-semibold text-slate-700 line-through">${fmtEur(c.rawGross)}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-slate-200/70">
            <span class="text-slate-500">Neto previo estimado</span>
            <span class="font-semibold text-slate-700 line-through">${fmtEur(c.rawNet)}</span>
          </div>
          <div class="flex justify-between py-1">
            <span class="text-slate-500">Ahorro previo estimado</span>
            <span class="font-semibold text-slate-700 line-through">${fmtEur(c.rawSaving)}</span>
          </div>
        </div>
        ` : ''}
            <span class="font-bold ${savingColor}">${fmtEur(c.saving)}</span>
          </div>
        </div>

        <div class="bg-amber-50/60 border border-amber-200 rounded-xl p-4 space-y-2 text-xs">
          <div class="font-bold text-amber-900 text-sm mb-1">Comparativa Antes / Después (-23% · ×0.77)</div>
          <div class="flex justify-between py-1 border-b border-amber-200/60">
            <span class="text-amber-800">Bruto anual (referencia → calibrado)</span>
            <span class="font-semibold text-amber-950">${fmtEur(c.rawGross)} → ${fmtEur(c.gross)}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-amber-200/60">
            <span class="text-amber-800">Neto anual estimado (referencia → calibrado)</span>
            <span class="font-semibold text-amber-950">${fmtEur(c.rawNet)} → ${fmtEur(c.net)}</span>
          </div>
          <div class="flex justify-between py-1">
            <span class="text-amber-800">Ahorro anual estimado (referencia → calibrado)</span>
            <span class="font-bold ${savingColor}">${fmtEur(c.rawSaving)} → ${fmtEur(c.saving)}</span>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
          <div class="font-bold text-slate-900 text-sm mb-1">Desglose anual estimado</div>
          <div class="flex justify-between py-1 border-b border-slate-100">
            <span class="text-slate-500">Salario neto tras impuestos (${c.taxNote})</span>
            <span class="font-semibold text-slate-900">${fmtEur(c.net)}</span>
          </div>
          <div class="flex justify-between py-1 border-b border-slate-100">
            <span class="text-slate-500">Alquiler anual (${fmtEur(c.displayRent)}/mes × 12)</span>
            <span class="font-semibold text-rose-600">−${fmtEur(c.annualRent)}</span>
          </div>
          <div class="flex justify-between py-1">
            <span class="text-slate-500">Gastos básicos anuales estimados</span>
            <span class="font-semibold text-rose-600">−${fmtEur(c.annualBasic)}</span>
          </div>
        </div>

        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">Nota clave del mercado .NET</div>
          <p class="text-sm text-slate-700 leading-relaxed">${c.note}</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">Pros principales</h4>
            <ul class="space-y-2 text-xs text-slate-700 leading-relaxed">
              ${c.pros.map(p => `<li class="flex items-start gap-2"><span class="text-emerald-500 font-bold">✓</span><span>${p}</span></li>`).join('')}
            </ul>
          </div>
          <div>
            <h4 class="text-xs font-bold uppercase tracking-wider text-amber-700 mb-2">Contras / retos</h4>
            <ul class="space-y-2 text-xs text-slate-700 leading-relaxed">
              ${c.cons.map(con => `<li class="flex items-start gap-2"><span class="text-amber-500 font-bold">!</span><span>${con}</span></li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="pt-4 border-t border-slate-200 text-xs text-slate-500">
          <strong class="text-slate-700">Fuentes:</strong> ${c.sources}
        </div>
      `;

      document.getElementById('detailModal').classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      document.getElementById('detailModal').classList.remove('open');
      document.body.style.overflow = '';
    }

    window.addEventListener('DOMContentLoaded', () => {
      document.querySelectorAll('.exp-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.exp-btn').forEach(b => b.classList.remove('pill-active'));
          btn.classList.add('pill-active');
          currentExp = btn.dataset.exp;
          updateAll();
        });
      });

      document.querySelectorAll('.housing-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.housing-btn').forEach(b => b.classList.remove('pill-active'));
          btn.classList.add('pill-active');
          currentHousing = btn.dataset.housing;
          updateAll();
        });
      });

      document.getElementById('rawRefToggle').addEventListener('change', (e) => {
        showRawRef = e.target.checked;
        updateAll();
      });

      document.querySelectorAll('th[data-sort]').forEach(th => {
        th.addEventListener('click', () => {
          const key = th.dataset.sort;
          if (sortKey === key) {
            sortAsc = !sortAsc;
          } else {
            sortKey = key;
            sortAsc = key === 'name';
          }
          renderTable(countriesData.map(computeMetrics));
        });
      });

      document.getElementById('searchInput').addEventListener('input', () => renderTable(countriesData.map(computeMetrics)));
      document.getElementById('euFilter').addEventListener('change', () => renderTable(countriesData.map(computeMetrics)));
      document.getElementById('langFilter').addEventListener('change', () => renderTable(countriesData.map(computeMetrics)));

      document.getElementById('closeModalBtn').addEventListener('click', closeModal);
      document.getElementById('modalBackdrop').addEventListener('click', closeModal);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
      });
      updateAll();
    });
