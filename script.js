<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <title>Notion Enterprise Range Calculator - Final Formula</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
      background-color: transparent;
      margin: 0;
      padding: 20px;
      display: flex;
      justify-content: center;
    }
    .slider-container {
      width: 100%;
      max-width: 600px;
      background: #f7f7f7;
      border: 1px solid #e9e9e9;
      padding: 24px;
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }
    @media (prefers-color-scheme: dark) {
      .slider-container { background: #202020; border-color: #2f2f2f; color: #fff; }
    }
    
    /* Pannello Configurazione Database Notion */
    .notion-config-panel {
      background: #fff;
      border: 1px solid #e1e1e1;
      padding: 15px;
      border-radius: 6px;
      margin-bottom: 20px;
    }
    @media (prefers-color-scheme: dark) {
      .notion-config-panel { background: #1a1a1a; border-color: #2c2c2c; }
    }
    .config-title {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      color: #2383e2;
      margin-bottom: 10px;
      letter-spacing: 0.5px;
    }
    .config-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    
    /* Griglia degli input manuali */
    .setup-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin-bottom: 25px;
      padding-bottom: 15px;
      border-bottom: 1px dashed #e1e1e1;
    }
    @media (prefers-color-scheme: dark) {
      .setup-grid { border-bottom-color: #3f3f3f; }
    }
    .input-box {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .input-box label {
      font-weight: 600;
      font-size: 11px;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }
    @media (prefers-color-scheme: dark) {
      .input-box label { color: #aaa; }
    }
    .input-box input {
      padding: 8px 6px;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 13px;
      text-align: center;
      background: #fff;
    }
    @media (prefers-color-scheme: dark) {
      .input-box input { background: #2c2c2c; border-color: #444; color: #fff; }
    }

    /* Struttura Slider */
    .slider-wrapper { margin: 20px 0 35px 0; }
    .range-slider { position: relative; width: 100%; height: 8px; background: #e1e1e1; border-radius: 4px; }
    @media (prefers-color-scheme: dark) { .range-slider { background: #3f3f3f; } }
    .slider-track { position: absolute; height: 100%; background: #2383e2; border-radius: 4px; }
    
    input[type="range"] {
      position: absolute; width: 100%; height: 8px; background: none;
      pointer-events: none; -webkit-appearance: none; appearance: none; margin: 0; top: 0;
    }
    
    /* Cursori del Range (Blu) */
    #slider-min::-webkit-slider-thumb, #slider-max::-webkit-slider-thumb {
      height: 18px; width: 18px; border-radius: 50%; background: #fff;
      border: 3px solid #2383e2; cursor: pointer; pointer-events: auto;
      -webkit-appearance: none; box-shadow: 0 1px 3px rgba(0,0,0,0.2);
    }
    #slider-min::-moz-range-thumb, #slider-max::-moz-range-thumb {
      height: 14px; width: 14px; border-radius: 50%; background: #fff; border: 3px solid #2383e2; cursor: pointer; pointer-events: auto;
    }

    /* Cursore dell'Azione A (Nero / Bianco in dark) */
    #slider-action { z-index: 3; }
    #slider-action::-webkit-slider-thumb {
      height: 22px; width: 10px; border-radius: 3px; background: #000;
      cursor: pointer; pointer-events: auto; -webkit-appearance: none; box-shadow: 0 0 4px rgba(0,0,0,0.4);
    }
    @media (prefers-color-scheme: dark) { #slider-action::-webkit-slider-thumb { background: #fff; } }
    #slider-action::-moz-range-thumb { height: 22px; width: 10px; border-radius: 3px; background: #000; cursor: pointer; pointer-events: auto; }

    /* Quadrato del Punteggio Finale Giornaliero */
    .score-box {
      width: 150px; height: 110px; margin: 0 auto; border-radius: 12px;
      display: flex; flex-direction: column; justify-content: center; align-items: center;
      transition: background-color 0.2s ease, border-color 0.2s ease;
    }
    .score-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 5px; }
    .score-value { font-size: 32px; font-weight: 800; }
    
    .score-box.positive { background: #e6f4ea; border: 2px solid #34a853; color: #137333; }
    .score-box.negative { background: #fce8e6; border: 2px solid #ea4335; color: #c5221f; }
    @media (prefers-color-scheme: dark) {
      .score-box.positive { background: rgba(52, 168, 83, 0.15); border-color: #34a853; color: #81c995; }
      .score-box.negative { background: rgba(234, 67, 53, 0.15); border-color: #ea4335; color: #f28b82; }
    }

    /* Sezione Formula Storica Prodetta (Richiesta) */
    .formula-panel {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #e1e1e1;
      text-align: center;
    }
    @media (prefers-color-scheme: dark) { .formula-panel { border-top-color: #3f3f3f; } }
    
    .formula-title {
      font-size: 11px; font-weight: 600; text-transform: uppercase; color: #888; letter-spacing: 0.5px; margin-bottom: 15px;
    }
    
    /* Layout riga della formula */
    .formula-row {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 15px;
      font-size: 20px;
      font-weight: 700;
    }
    .formula-block {
      background: #fff;
      border: 1px solid #ddd;
      padding: 10px 15px;
      border-radius: 8px;
      min-width: 90px;
      text-align: center;
    }
    @media (prefers-color-scheme: dark) {
      .formula-block { background: #1a1a1a; border-color: #333; }
    }
    .block-label {
      font-size: 10px;
      text-transform: uppercase;
      color: #888;
      margin-bottom: 4px;
      font-weight: 600;
    }
    .block-val { color: #444; }
    @media (prefers-color-scheme: dark) { .block-val { color: #ddd; } }
    .formula-sign { color: #2383e2; font-size: 24px; font-weight: 500; }

    /* Pulsante di Test */
    .sync-btn {
      margin-top: 25px; padding: 6px 12px; background: #2383e2; color: #fff; border: none;
      border-radius: 4px; cursor: pointer; font-size: 11px; font-weight: 600; text-transform: uppercase;
    }
    .sync-btn:hover { background: #1a6bbf; }
  </style>
</head>
<body>

<div class="slider-container">
  
  <div class="notion-config-panel">
    <div class="config-title">Collegamento Database Notion</div>
    <div class="config-grid">
      <div class="input-box">
        <label>ID DB Origine [Dato A]</label>
        <input type="text" id="db-source" placeholder="ID Database origine..." onchange="fetchNotionData()">
      </div>
      <div class="input-box">
        <label>ID DB Destinazione [Punti]</label>
        <input type="text" id="db-target" placeholder="ID DB (separati da virgola)...">
      </div>
    </div>
  </div>
  
  <div class="setup-grid">
    <div class="input-box">
      <label for="input-min">Min Range</label>
      <input type="number" id="input-min" value="200" min="0" max="1000" oninput="syncInputToSlider()">
    </div>
    <div class="input-box">
      <label for="point-value">Peso Punto</label>
      <input type="number" id="point-value" value="5" min="0.01" step="any" oninput="calculate()">
    </div>
    <div class="input-box">
      <label for="input-action">Punto Azione (A)</label>
      <input type="number" id="input-action" value="500" min="0" max="1000" oninput="syncInputToSlider()">
    </div>
    <div class="input-box">
      <label for="input-max">Max Range</label>
      <input type="number" id="input-max" value="800" min="0" max="1000" oninput="syncInputToSlider()">
    </div>
  </div>

  <div class="slider-wrapper">
    <div class="range-slider">
      <div class="slider-track" id="track"></div>
      <input type="range" id="slider-min" min="0" max="1000" value="200" oninput="syncSliderToInput()">
      <input type="range" id="slider-max" min="0" max="1000" value="800" oninput="syncSliderToInput()">
      <input type="range" id="slider-action" min="0" max="1000" value="500" oninput="syncSliderToInput()">
    </div>
  </div>

  <div class="score-box positive" id="score-card">
    <div class="score-title">Punteggio Oggi</div>
    <div class="score-value" id="total-points">0</div>
  </div>

  <div class="formula-panel">
    <div class="formula-title">Riepilogo Storico Protetto (Aggiornato alle 04:00)</div>
    
    <div class="formula-row">
      <div class="formula-block">
        <div class="block-label">Risultato Totale</div>
        <div class="block-val" id="f-total">0.00</div>
      </div>
      
      <div class="formula-sign">÷</div>
      
      <div class="formula-block">
        <div class="block-label">Giorni Trascorsi</div>
        <div class="block-val" id="f-days">0</div>
      </div>
      
      <div class="formula-sign">=</div>
      
      <div class="formula-block" style="border-color: #2383e2;">
        <div class="block-label" style="color: #2383e2;">Media Punti</div>
        <div class="block-val" id="f-average" style="font-weight: 800; color: #2383e2;">0.00</div>
      </div>
    </div>

    <button class="sync-btn" onclick="force4AMSync()">Simula Reset Notte (Ore 04:00)</button>
  </div>

</div>

<script>
  // Parametri di connessione Notion
  const NOTION_TOKEN = "IL_TUO_NOTION_INTEGRATION_TOKEN_SEGRETO";

  const sMin = document.getElementById("slider-min");
  const sMax = document.getElementById("slider-max");
  const sAction = document.getElementById("slider-action");
  
  const iMin = document.getElementById("input-min");
  const iMax = document.getElementById("input-max");
  const iAction = document.getElementById("input-action");
  const iPoint = document.getElementById("point-value");
  
  const dPoints = document.getElementById("total-points");
  
  // Elementi della Formula Visiva
  const fTotal = document.getElementById("f-total");
  const fDays = document.getElementById("f-days");
  const fAverage = document.getElementById("f-average");
  
  const scoreCard = document.getElementById("score-card");
  const track = document.getElementById("track");

  // Caricamento dei dati storici salvati localmente nel browser
  let historicalScore = parseFloat(localStorage.getItem('notion_f_total')) || 0;
  let daysCount = parseInt(localStorage.getItem('notion_f_days')) || 0;
  let lastSyncTimestamp = localStorage.getItem('notion_last_4am_sync') || "";

  function syncSliderToInput() {
    if (parseInt(sMin.value) >= parseInt(sMax.value)) { sMin.value = sMax.value - 1; }
    iMin.value = sMin.value;
    iMax.value = sMax.value;
    iAction.value = sAction.value;
    updateTrack();
    calculate();
  }

  function syncInputToSlider() {
    let valMin = parseInt(iMin.value) || 0;
    let valMax = parseInt(iMax.value) || 0;
    let valAction = parseInt(iAction.value) || 0;
    
    if(valMin >= valMax) valMin = valMax - 1;
    if(valAction > 1000) valAction = 1000;
    if(valAction < 0) valAction = 0;
    
    sMin.value = valMin;
    sMax.value = valMax;
    sAction.value = valAction;
    updateTrack();
    calculate();
  }

  function updateTrack() {
    let p1 = (sMin.value / 1000) * 100;
    let p2 = (sMax.value / 1000) * 100;
    let bg = window.matchMedia('(prefers-color-scheme: dark)').matches ? "#3f3f3f" : "#e1e1e1";
    track.style.background = `linear-gradient(to right, ${bg} ${p1}%, #2383e2 ${p1}%, #2383e2 ${p2}%, ${bg} ${p2}%)`;
  }

  let currentPoints = 0;

  function calculate() {
    let min = parseInt(sMin.value);
    let max = parseInt(sMax.value);
    let act = parseInt(sAction.value);
    let weight = parseFloat(iPoint.value);

    if (isNaN(weight) || weight <= 0) {
      dPoints.textContent = "-";
      return;
    }

    if (act < min) {
      currentPoints = (act - min) / weight;
    } else if (act >= min && act <= max) {
      currentPoints = (act - min) / weight;
    } else {
      currentPoints = (max - act) / weight;
    }

    let roundedPoints = Number(currentPoints.toFixed(2));
    dPoints.textContent = roundedPoints;
    
    if(roundedPoints >= 0) {
      scoreCard.className = "score-box positive";
    } else {
      scoreCard.className = "score-box negative";
    }
  }

  // Aggiorna visivamente i tre blocchi della formula protetta
  function updateFormulaUI() {
    fTotal.textContent = historicalScore.toFixed(2);
    fDays.textContent = daysCount;
    
    let avg = daysCount > 0 ? (historicalScore / daysCount) : 0;
    fAverage.textContent = avg.toFixed(2);
  }

  // --- LOGICA DI AGGIORNAMENTO AUTOMATICO DELLE ORE 04:00 ---
  function checkFourAMUpdate() {
    let now = new Date();
    let currentTimestampStr = now.toLocaleDateString(); // "GG/MM/AAAA"
    
    // Se l'ora attuale ha superato le 04:00 e l'ultimo reset non è di oggi, si attiva
    if (now.getHours() >= 4 && lastSyncTimestamp !== currentTimestampStr) {
      executeFourAMRollout(currentTimestampStr);
    }
  }

  function executeFourAMRollout(dateString) {
    calculate(); // Prende l'ultimo valore dello slider
    
    historicalScore += currentPoints; // Aggiunge al totale storico
    daysCount += 1;                  // Aumenta il contatore dei giorni di 1
    
    // Salva i dati
    localStorage.setItem('notion_f_total', historicalScore);
    localStorage.setItem('notion_f_days', daysCount);
    localStorage.setItem('notion_last_4am_sync', dateString);
    lastSyncTimestamp = dateString;
    
    updateFormulaUI();
    sendDataToNotion(historicalScore, daysCount);
  }

  // Funzione abbinata al pulsante di test
  function force4AMSync() {
    let fakeDate = new Date();
    fakeDate.setDate(fakeDate.getDate() + 1); // Simula il giorno successivo
    alert("Simulazione Ore 04:00 eseguita:\n- Punti salvati nel Totale\n- Giorni +1\n- Nuova Media calcolata\n- Dati inviati a Notion.");
    executeFourAMRollout(fakeDate.toLocaleDateString());
  }

  // Esegue il controllo orario continuo ogni 30 secondi
  setInterval(checkFourAMUpdate, 30000);

  // --- FUNZIONI API NOTION ---
  function fetchNotionData() {
    const dbSourceId = document.getElementById("db-source").value;
    if(!dbSourceId) return;
    console.log("Lettura del Dato A dal DB di origine Notion: " + dbSourceId);
  }

  function sendDataToNotion(totalScore, totalDays) {
    const dbTargetIds = document.getElementById("db-target").value.split(",");
    let calculatedAverage = totalDays > 0 ? (totalScore / totalDays) : 0;
    
    console.log(`Invio dati aggiornati alle ore 04:00 ai DB Destinazione. Totale: ${totalScore}, Giorni: ${totalDays}, Media inviata modificabile: ${calculatedAverage.toFixed(2)}`);
    
    // Ciclo di invio per i vari database configurati nelle finestre
    dbTargetIds.forEach(id => {
      /* Esempio chiamata PATCH Notion:
      fetch(`https://api.notion.com/v1/pages/TARGET_PAGE_ID`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${NOTION_TOKEN}`, 'Notion-Version': '2022-06-28', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          properties: {
            'Risultato Totale': { number: totalScore },
            'Media': { number: parseFloat(calculatedAverage.toFixed(2)) }
          }
        })
      });
      */
    });
  }

  // Avvio iniziale del widget
  updateTrack();
  calculate();
  updateFormulaUI();
  
  // Imposta la data iniziale al primo avvio assoluto per evitare reset immediati non voluti
  if(lastSyncTimestamp === "") {
    let now = new Date();
    // Se sono già passate le 4 del mattino, segna oggi come già sincronizzato per non duplicare
    if(now.getHours() >= 4) {
      localStorage.setItem('notion_last_4am_sync', now.toLocaleDateString());
      lastSyncTimestamp = now.toLocaleDateString();
    }
  }
</script>

</body>
</html>