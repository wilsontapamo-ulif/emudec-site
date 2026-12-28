(function () {
  const year = document.querySelector('#reportYear');
  const display = document.querySelector('#reportDisplay');
  if (!year || !display) return;
  const reports = [...(window.EMUDEC_REPORTS || [])].sort((a,b) => Number(b.year)-Number(a.year));
  const element = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  function render() {
    display.replaceChildren();
    const report = reports.find(item => String(item.year) === year.value);
    if (!report) {
      display.append(element('h3','Aucun rapport publié pour le moment'), element('p','Les rapports apparaîtront ici dès leur publication par ÉMUDEC.'));
      return;
    }
    display.append(element('h3',`Rapport d’activités ${report.year}`), element('p',report.summary));
    const metrics = element('div','','report-metrics');
    (report.metrics || []).forEach(m => {
      const card = element('div','','report-metric');
      card.append(element('strong',String(m.value)), element('span',m.label));
      metrics.append(card);
    });
    display.append(metrics);
    (report.sections || []).forEach(section => {
      const block = element('article','','report-section');
      block.append(element('h4',section.title),element('p',section.body));
      display.append(block);
    });
    const print = element('button','Imprimer ce rapport','report-print');
    print.type = 'button'; print.addEventListener('click', () => window.print()); display.append(print);
  }
  if (!reports.length) { year.disabled = true; year.append(new Option('Aucun rapport disponible','')); }
  reports.forEach(r => year.append(new Option(String(r.year),String(r.year))));
  year.addEventListener('change',render); render();
})();
