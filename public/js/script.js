
function PlaySound(soundobj) {
    "use strict";
    var thissound = document.getElementById(soundobj);
    thissound.play();
}

function StopSound(soundobj) {
    "use strict";
    var thissound = document.getElementById(soundobj);
    thissound.pause();
    thissound.currentTime = 0;
}

document.getElementById('currentYear').textContent = new Date().getFullYear();