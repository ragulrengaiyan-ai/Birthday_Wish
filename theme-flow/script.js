const blob1 = document.getElementById('blob1');
const blob2 = document.getElementById('blob2');
const flowBtn = document.getElementById('flow-trigger');

// Blob morphing coordinates
const paths = [
    "M848.5,639.5Q778,779,639.5,849Q501,919,360.5,848Q220,777,149,638.5Q78,500,149,361.5Q220,223,361,148Q502,73,640.5,148Q779,223,849,361.5Q919,500,848.5,639.5Z",
    "M822.5,618Q744,736,622,796Q500,856,368.5,809.5Q237,763,165.5,631.5Q94,500,163,365.5Q232,231,366,162Q500,93,622,180.5Q744,268,822.5,384Q901,500,822.5,618Z",
    "M828,642.5Q762,785,631,811Q500,837,364,818.5Q228,800,172,650Q116,500,172,350Q228,200,364,180.5Q500,161,631,188Q762,215,828,357.5Q894,500,828,642.5Z"
];

let pathIndex = 0;

function animateBlobs() {
    pathIndex = (pathIndex + 1) % paths.length;

    blob1.animate([
        { d: `path("${paths[pathIndex]}")` }
    ], {
        duration: 4000,
        easing: 'ease-in-out',
        fill: 'forwards'
    });

    blob2.animate([
        { d: `path("${paths[(pathIndex + 1) % paths.length]}")` }
    ], {
        duration: 5000,
        easing: 'ease-in-out',
        fill: 'forwards'
    });

    setTimeout(animateBlobs, 4000);
}

animateBlobs();

// Mouse interactivity
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 40;
    const y = (e.clientY / window.innerHeight - 0.5) * 40;

    blob1.style.transform = `translate(${x}px, ${y}px)`;
    blob2.style.transform = `translate(${-x}px, ${-y}px)`;
});

flowBtn.addEventListener('click', () => {
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    document.body.appendChild(ripple);

    // Add temporary burst of speed to blobs
    blob1.animate([
        { transform: 'scale(1.2) rotate(10deg)', filter: 'blur(50px)' },
        { transform: 'scale(1) rotate(0deg)', filter: 'blur(80px)' }
    ], { duration: 1000 });

    flowBtn.innerText = "SO COOL!";
    setTimeout(() => flowBtn.innerText = "TOUCH THE FLOW", 2000);
});
