function startfunc() {
    let interval = setInterval(() => {
        let boxes = document.querySelectorAll('.box');
        let allMaxed = true;

        boxes.forEach(box => {
            let style = box.getAttribute('style');
            let percentMatch = style.match(/--i:(\d+)%/);
            if (!percentMatch) return;
            let percent = parseInt(percentMatch[1]);

            if (percent < 100) {
                allMaxed = false;

                percent = Math.min(percent + 1, 100);

                let newStyle = style.replace(/--i:\d+%;/, `--i:${percent}%;`);
                box.setAttribute('style', newStyle);

                let h2 = box.querySelector('h2');
                if (h2) h2.innerHTML = percent + "<small>%</small>";
            }
        });

        if (allMaxed) {
            clearInterval(interval);
        }
    }, 50);
}
