function formatWeatherDateTime(date = new Date()) {
    const datePart = date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    });

    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12;

    return `${datePart} | ${hours}:${minutes}${ampm}`;
}

function renderDate() {
    const timeElement = document.getElementById('formatted-date');
    timeElement.textContent = formatWeatherDateTime();
}

renderDate();
setInterval(renderDate, 1000);
