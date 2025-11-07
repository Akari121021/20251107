const ball = document.getElementById("ball");
const bounceBtn = document.getElementById("bounce");

bounceBtn.addEventListener("click", () => {
    let pos = 0;
    let speed = 0;
    const gravity = 0.8;
    const ground = 300;
    let bounceCount = 0;

    function fall() {
        speed += gravity;
        pos += speed;

        if (pos > ground) {
            pos = ground;
            speed *= -0.7;
            bounceCount++;
        }

        ball.style.top = pos + "px";

        if (bounceCount < 5) {
            requestAnimationFrame(fall);
        }
    }

    fall();
});