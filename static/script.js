document.addEventListener('DOMContentLoaded', () => {
    const predictBtn = document.getElementById('predictBtn');
    const resultSection = document.getElementById('resultSection');
    const predictionValue = document.getElementById('predictionValue');
    const enginesize = document.getElementById('enginesize');
    const horsepower = document.getElementById('horsepower');
    const curbweight = document.getElementById('curbweight');

    predictBtn.addEventListener('click', async () => {
        const es = parseFloat(enginesize.value);
        const hp = parseFloat(horsepower.value);
        const cw = parseFloat(curbweight.value);

        if (isNaN(es) || isNaN(hp) || isNaN(cw)) {
            return;
        }

        predictBtn.classList.add('loading');
        predictBtn.textContent = 'Predicting...';

        try {
            const res = await fetch('/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    enginesize: es,
                    horsepower: hp,
                    curbweight: cw
                })
            });

            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`);
            }

            const data = await res.json();
            const formatted = new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }).format(data.prediction);

            predictionValue.textContent = formatted;
            resultSection.classList.remove('hidden');
        } catch (err) {
            predictionValue.textContent = 'Error';
            resultSection.classList.remove('hidden');
        } finally {
            predictBtn.classList.remove('loading');
            predictBtn.textContent = 'Predict Car Price';
        }
    });
});
