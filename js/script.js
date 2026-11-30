const menuBtn = document.querySelector("#menu-btn");
const nav = document.querySelector("#nav");

const kv = document.querySelector(".kvwrap");
const left = document.querySelector(".kv_l");
const right = document.querySelector(".kv_r");


// header
menuBtn.addEventListener("click", function() {
    nav.classList.toggle("open");
});


// kv
kv.addEventListener("mousemove", function(e) {

    // kvの位置と大きさを取得
    const rect = kv.getBoundingClientRect();

    // kv内でのマウスの位置を取得
    const mouseX = e.clientX - rect.left;
    const centerX = rect.width / 2;

    // 左右の画像を切り替える
    if (mouseX < centerX) {
        left.style.display = "block";
        right.style.display = "none";
    } else {
        left.style.display = "none";
        right.style.display = "block";
    }

    // キャラクターを動かす
    const x = (mouseX - centerX) * 0.02;
    const mouseY = e.clientY - rect.top;
    const y = (mouseY - rect.height / 2) * 0.02;

    kv.style.transform = `translate(${x}px, ${y}px)`;

});