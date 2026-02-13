const playSvg = document.getElementById('play-svg');
const drawBtn = document.getElementById('draw-play-btn');
const messageContainer = document.getElementById('message-container');

const plays = [
    // O's (Defense)
    { type: 'circle', x: 100, y: 150, r: 8 },
    { type: 'circle', x: 100, y: 100, r: 8 },
    { type: 'circle', x: 100, y: 200, r: 8 },
    // X's (Offense)
    { type: 'path', d: 'M180,140 L200,160 M200,140 L180,160' }, // X
    { type: 'path', d: 'M180,90 L200,110 M200,90 L180,110' }, // X
    { type: 'path', d: 'M180,190 L200,210 M200,190 L180,210' }, // X
    // The Play Line
    { type: 'path', d: 'M200,150 Q250,150 300,100 L320,105 M300,100 L295,120', isArrow: true }
];

function drawPlay() {
    playSvg.innerHTML = ''; // Clear board
    messageContainer.classList.remove('visible');
    drawBtn.disabled = true;
    drawBtn.innerText = "DRAWING...";

    plays.forEach((play, index) => {
        setTimeout(() => {
            if (play.type === 'circle') {
                const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                circle.setAttribute("cx", play.x);
                circle.setAttribute("cy", play.y);
                circle.setAttribute("r", play.r);
                circle.setAttribute("fill", "none");
                circle.setAttribute("stroke", "white");
                circle.setAttribute("stroke-width", "2");
                circle.style.strokeDasharray = "100";
                circle.style.strokeDashoffset = "100";
                circle.animate([
                    { strokeDashoffset: "100" },
                    { strokeDashoffset: "0" }
                ], { duration: 500, fill: 'forwards' });
                playSvg.appendChild(circle);
            } else {
                const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
                path.setAttribute("d", play.d);
                path.setAttribute("fill", "none");
                path.setAttribute("stroke", play.isArrow ? "#38bdf8" : "white");
                path.setAttribute("stroke-width", play.isArrow ? "3" : "2");
                const length = 200; // approximation
                path.style.strokeDasharray = length;
                path.style.strokeDashoffset = length;
                path.animate([
                    { strokeDashoffset: length },
                    { strokeDashoffset: "0" }
                ], { duration: play.isArrow ? 1000 : 500, fill: 'forwards' });
                playSvg.appendChild(path);
            }

            if (index === plays.length - 1) {
                setTimeout(() => {
                    messageContainer.classList.add('visible');
                    drawBtn.disabled = false;
                    drawBtn.innerText = "EXECUTE PLAY";
                }, 1200);
            }
        }, index * 400);
    });
}

drawBtn.addEventListener('click', drawPlay);

// Initial draw shortly after load
window.addEventListener('load', () => {
    setTimeout(drawPlay, 1000);
});
