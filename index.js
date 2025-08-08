const degree = 6;
const hr = document.querySelector('#hr');
const min = document.querySelector('#min');
const sec = document.querySelector('#sec');

setInterval(() => {
    const date = new Date();
    const hh = date.getHours() * 30; // 360 / 12 = 30 градусов на час
    const mm = date.getMinutes() * degree; // degree = 6 градусов на минуту
    const ss = date.getSeconds() * degree; // 6 градусов на секунду

    hr.style.transform = `rotateZ(${hh + (mm / 12)}deg)`; // часовая
    min.style.transform = `rotateZ(${mm}deg)`; // минутная
    sec.style.transform = `rotateZ(${ss}deg)`; // секундная
});
