const diameterRange = document.getElementById("diameterRange");
const diameterInput = document.getElementById("diameterInput");
const ringPreview = document.getElementById("ringPreview");

const sizeValue = document.getElementById("sizeValue");
const diameterValue = document.getElementById("diameterValue");
const circumferenceValue = document.getElementById("circumferenceValue");

const MIN_DIAMETER = 13;
const MAX_DIAMETER = 24;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatNumber(value, digits = 1) {
  return value.toFixed(digits).replace(".", ",");
}

function updateFromDiameter(raw) {
  const d = clamp(Number(raw) || MIN_DIAMETER, MIN_DIAMETER, MAX_DIAMETER);

  // UI синхронизация
  diameterRange.value = d;
  diameterInput.value = d.toFixed(1);

  // В РФ/Европе номер кольца ≈ внутренний диаметр в мм
  const size = d;
  const circumference = Math.PI * d;

  // Обновляем текстовые значения
  sizeValue.textContent = formatNumber(size, 1);
  diameterValue.textContent = formatNumber(d, 1);
  circumferenceValue.textContent = formatNumber(circumference, 1);

  // Обновляем визуальный превью-круг.
  // Масштабируем так, чтобы 13–24 мм давали разумный размер на экране
  const minPx = 70;
  const maxPx = 190;
  const k = (d - MIN_DIAMETER) / (MAX_DIAMETER - MIN_DIAMETER);
  const px = minPx + (maxPx - minPx) * k;
  ringPreview.style.width = `${px}px`;
  ringPreview.style.height = `${px}px`;
}

diameterRange.addEventListener("input", (e) => {
  updateFromDiameter(e.target.value);
});

diameterInput.addEventListener("input", (e) => {
  updateFromDiameter(e.target.value);
});

// Инициализация по умолчанию
updateFromDiameter(diameterRange.value || 17);

