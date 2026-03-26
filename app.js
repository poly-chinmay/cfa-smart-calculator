document.addEventListener("DOMContentLoaded", () => {
    /* =========================
     * Navigation Logic
     * ========================= */
    const calcView = document.getElementById("view-calculator");
    const historyView = document.getElementById("view-history");
    const btnHistory = document.getElementById("btn-history");
    const appTitle = document.getElementById("app-title");

    let currentView = 'calculator';

    function switchView(viewName) {
        if (viewName === 'calculator') {
            historyView.classList.remove('active');
            setTimeout(() => {
                historyView.style.display = 'none';
                calcView.style.display = 'block';
                setTimeout(() => calcView.classList.add('active'), 10);
            }, 300);
            btnHistory.innerHTML = '<span class="material-symbols-outlined">history</span>';
        } else {
            calcView.classList.remove('active');
            setTimeout(() => {
                calcView.style.display = 'none';
                historyView.style.display = 'block';
                setTimeout(() => historyView.classList.add('active'), 10);
            }, 300);
            btnHistory.innerHTML = '<span class="material-symbols-outlined">calculate</span>';
        }
        currentView = viewName;
    }

    btnHistory.addEventListener("click", () => {
        switchView(currentView === 'calculator' ? 'history' : 'calculator');
    });

    appTitle.addEventListener("click", () => {
        if(currentView !== 'calculator') switchView('calculator');
    });

    /* =========================
     * TVM Calculator Logic
     * ========================= */
    let activeInputId = 'tvm-n'; // default active
    const inputBoxes = document.querySelectorAll('.tvm-input-box');
    const heroResult = document.getElementById('calc-result');
    const heroDecimals = document.getElementById('calc-result-decimals');
    const historyContainer = document.getElementById('history-container');

    // Make inputs clickable to activate them
    inputBoxes.forEach(box => {
        box.addEventListener('click', () => {
            // Remove active from all
            inputBoxes.forEach(b => {
                b.classList.remove('active-tvm');
                b.classList.remove('solve-target');
            });
            box.classList.add('active-tvm');
            activeInputId = box.querySelector('input').id;
        });
        
        // Double click to mark as "Solve target"
        box.addEventListener('dblclick', () => {
            inputBoxes.forEach(b => b.classList.remove('solve-target'));
            box.classList.add('solve-target');
            box.querySelector('input').value = '';
            box.querySelector('input').placeholder = 'Solve';
        });
    });

    // Numpad Logic
    const numpadBtns = document.querySelectorAll('.numpad-btn[data-val]');
    numpadBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-val');
            const targetInput = document.getElementById(activeInputId);
            if(!targetInput) return;

            // Remove formatting for appending
            let currentVal = targetInput.value.replace(/,/g, '');

            if (val === 'neg') {
                if (currentVal.startsWith('-')) {
                    currentVal = currentVal.substring(1);
                } else if (currentVal !== '' && currentVal !== '0') {
                    currentVal = '-' + currentVal;
                }
            } else if (val === '.') {
                if (!currentVal.includes('.')) {
                    currentVal += currentVal === '' ? '0.' : '.';
                }
            } else {
                if (currentVal === '0' || currentVal === 'Solve') {
                    currentVal = val;
                } else {
                    currentVal += val;
                }
            }

            // Simple format with commas for thousands
            targetInput.value = formatNumberStr(currentVal);
        });
    });

    // Operators
    document.querySelectorAll('.op-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const op = btn.getAttribute('data-op');
            const targetInput = document.getElementById(activeInputId);
            
            if (op === 'backspace' && targetInput.value !== '') {
                let currentVal = targetInput.value.replace(/,/g, '');
                currentVal = currentVal.length > 1 ? currentVal.slice(0, -1) : '';
                targetInput.value = formatNumberStr(currentVal);
            } else if (op === 'clear') {
                targetInput.value = '';
            }
        });
    });

    // Format helper
    function formatNumberStr(str) {
        if (!str || str === '-') return str;
        let parts = str.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return parts.join('.');
    }

    // Solve Logic
    document.querySelector('.solve-btn').addEventListener('click', () => {
        const solveTargetBox = document.querySelector('.solve-target');
        if (!solveTargetBox) {
            alert('Double-click an input field to set it as the solve target.');
            return;
        }

        const getVal = (id) => parseFloat(document.getElementById(id).value.replace(/,/g, '')) || 0;
        
        let n = getVal('tvm-n');
        let i = getVal('tvm-iy') / 100;
        let pv = getVal('tvm-pv');
        let pmt = getVal('tvm-pmt');
        let fv = getVal('tvm-fv');

        let targetId = solveTargetBox.querySelector('input').id;
        let result = 0;

        // Basic TVM Math
        if (targetId === 'tvm-fv') {
            // FV = PV * (1 + i)^n + PMT * (((1 + i)^n - 1) / i)
            if (i === 0) {
                result = -(pv + (pmt * n));
            } else {
                let term = Math.pow(1 + i, n);
                result = -(pv * term + pmt * ((term - 1) / i));
            }
        } else if (targetId === 'tvm-pv') {
            // PV = - (FV + PMT * (((1 + i)^n - 1) / i)) / (1 + i)^n
            if (i === 0) {
                result = -(fv + (pmt * n));
            } else {
                let term = Math.pow(1 + i, n);
                result = -(fv + pmt * ((term - 1) / i)) / term;
            }
        }
        // Simplified fallback for PMT, N, I/Y due to lack of iterative solver in basic mockup
        else if (targetId === 'tvm-pmt') {
             if (i === 0) {
                 result = -(fv + pv) / n;
             } else {
                 let term = Math.pow(1 + i, n);
                 result = -(fv + pv * term) / ((term - 1) / i);
             }
        }

        let formattedResult = result.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        solveTargetBox.querySelector('input').value = formattedResult;

        // Update Hero Area
        const parts = formattedResult.split('.');
        heroResult.innerHTML = `${result < 0 ? '-' : ''}$${Math.abs(parseInt(parts[0].replace(/,/g,''))).toLocaleString('en-US')}.`;
        heroDecimals.innerHTML = parts[1] || '00';

        // Add to History
        addToHistory(targetId.replace('tvm-', '').toUpperCase(), formattedResult, { n, i: i*100, pv, pmt });
    });

    function addToHistory(targetName, resultStr, params) {
        const timeStr = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const html = `
            <div class="history-item">
                <div class="history-header">
                    <div>
                        <span class="label-md text-secondary">TVM Calculator</span>
                        <h3 class="headline-sm text-primary">Solved for ${targetName}</h3>
                    </div>
                    <span class="body-sm text-secondary">${timeStr}</span>
                </div>
                <div class="history-params">
                    <div class="param-box">
                        <span class="label-md">N (Periods)</span>
                        <span class="body-md font-bold">${params.n}</span>
                    </div>
                    <div class="param-box">
                        <span class="label-md">I/Y (Rate)</span>
                        <span class="body-md font-bold">${params.i}%</span>
                    </div>
                    <div class="param-box">
                        <span class="label-md">PV (Present)</span>
                        <span class="body-md font-bold">$${params.pv.toLocaleString()}</span>
                    </div>
                </div>
                <div class="history-result text-primary-fixed">
                    <span class="label-md">Result (${targetName})</span>
                    <span class="headline-md font-bold">$${resultStr}</span>
                </div>
            </div>
        `;
        historyContainer.insertAdjacentHTML('afterbegin', html);
    }

    /* =========================
     * Formula Library Search
     * ========================= */
    const searchInput = document.getElementById('formula-search');
    const libraryItems = document.querySelectorAll('.library-item');

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        libraryItems.forEach(item => {
            const text = item.querySelector('span').innerText.toLowerCase();
            if (text.includes(query)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

