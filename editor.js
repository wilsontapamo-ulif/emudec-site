(function () {
  const key = 'emudec-report-drafts-v1';
  const $ = id => document.getElementById(id);
  let reports;
  try { reports = JSON.parse(localStorage.getItem(key) || 'null') || window.EMUDEC_REPORTS || []; }
  catch { reports = window.EMUDEC_REPORTS || []; }
  const status = message => { $('editorStatus').textContent = message; };
  const save = () => { localStorage.setItem(key,JSON.stringify(reports)); refresh(); };
  function refresh() {
    $('draftYear').replaceChildren();
    [...reports].sort((a,b) => b.year-a.year).forEach(r => $('draftYear').append(new Option(r.year,r.year)));
    $('loadDraft').disabled = !reports.length;
  }
  function field(container, label, value, multiline) {
    const wrapper = document.createElement('label'); wrapper.textContent = label;
    const input = document.createElement(multiline ? 'textarea' : 'input');
    input.value = value || ''; if (multiline) input.rows = 3;
    wrapper.append(input); container.append(wrapper); return input;
  }
  function row(kind, data = {}) {
    const container = document.createElement('div'); container.className = 'editor-row';
    if (kind === 'metric') { field(container,'Libellé',data.label); field(container,'Valeur',data.value); }
    else { field(container,'Titre',data.title); field(container,'Contenu',data.body,true); }
    const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = 'Retirer';
    remove.addEventListener('click',() => container.remove()); container.append(remove);
    $(kind === 'metric' ? 'metricFields' : 'sectionFields').append(container);
  }
  function open(report) {
    $('editYear').value = report?.year || new Date().getFullYear(); $('editSummary').value = report?.summary || '';
    $('metricFields').replaceChildren(); $('sectionFields').replaceChildren();
    (report?.metrics || [{}]).forEach(m => row('metric',m));
    (report?.sections || [{}]).forEach(s => row('section',s));
  }
  $('addMetric').onclick = () => row('metric'); $('addSection').onclick = () => row('section');
  $('loadDraft').onclick = () => { open(reports.find(r => String(r.year) === $('draftYear').value)); status('Rapport ouvert.'); };
  $('editorForm').onsubmit = event => {
    event.preventDefault();
    const rows = id => [...$(id).children].map(row => [...row.querySelectorAll('input,textarea')].map(input => input.value.trim()));
    const report = {year:Number($('editYear').value),summary:$('editSummary').value.trim(),
      metrics:rows('metricFields').filter(([label,value]) => label && value).map(([label,value]) => ({label,value})),
      sections:rows('sectionFields').filter(([title,body]) => title && body).map(([title,body]) => ({title,body}))};
    reports = reports.filter(r => Number(r.year) !== report.year); reports.push(report); save(); status('Brouillon enregistré sur cet appareil.');
  };
  function download(name, content, type) {
    const url = URL.createObjectURL(new Blob([content],{type})); const link = document.createElement('a');
    link.href = url; link.download = name; link.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
  }
  $('exportReports').onclick = () => { download('reports-data.js','window.EMUDEC_REPORTS = '+JSON.stringify(reports,null,2)+';\n','text/javascript'); status('Fichier prêt. Remplacez reports-data.js sur le site par le fichier exporté.'); };
  $('backupReports').onclick = () => download('emudec-rapports.json',JSON.stringify(reports,null,2),'application/json');
  $('importReports').onchange = async event => {
    try {
      const data = JSON.parse(await event.target.files[0].text());
      if (!Array.isArray(data) || !data.every(r => Number.isInteger(r.year) && typeof r.summary === 'string' && Array.isArray(r.metrics) && Array.isArray(r.sections))) throw Error();
      const merged = new Map(reports.map(r => [r.year,r])); data.forEach(r => merged.set(r.year,r)); reports = [...merged.values()]; save(); status('Sauvegarde importée.');
    } catch { status('Fichier invalide. Choisissez une sauvegarde JSON de cet éditeur.'); }
    event.target.value = '';
  };
  refresh(); open();
})();
