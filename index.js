setInterval(() => {

    const d = new Date();

    let hr = d.getHours();
    let min = d.getMinutes();
    let sec = d.getSeconds();

    let hrRotation = 30 * hr + min / 2;
    let minRotation = 6 * min;
    let secRotation = 6 * sec;

    hour.style.transform = `rotate(${hrRotation}deg)`;
    minute.style.transform = `rotate(${minRotation}deg)`;
    second.style.transform = `rotate(${secRotation}deg)`;

}, 1000);