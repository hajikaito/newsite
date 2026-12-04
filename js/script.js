
$(function () {

    // アルバム情報をメイン表示に反映する
    function changeAlbum(album) {
        const number = $(album).data("number");
        const title = $(album).data("title");
        const img = $(album).data("img");
        const target = $(album).data("target");

        $("#main-album-number").text("ナユタン星人 " + number + " アルバム");
        $("#main-album-title").text(title);
        $("#main-album-img").attr("src", img);
        $("#main-album-img").attr("alt", title);

        // メイン画像に、対応する詳細のクラス名を設定
        $("#main-album-img").attr("data-target", target);
    }

    // アルバムを元の順番で取得
    const albumItems = $(".albums").toArray();

    // 最初はXをメインに表示
    changeAlbum(albumItems[0]);

    // スライダーが切り替わったとき
    $(".album").on("afterChange", function (event, slick, currentSlide) {

        // スライダーの1つ前のアルバムをメインにする
        const mainIndex = (currentSlide - 1 + albumItems.length) % albumItems.length;

        changeAlbum(albumItems[mainIndex]);
    });

    // Slickの設定
    $(".album").slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
        initialSlide: 1,

        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            }
        ]
    });


    // ハンバーガーメニュー
    const menuBtn = document.querySelector("#menu-btn");
    const nav = document.querySelector("#nav");

    menuBtn.addEventListener("click", function () {
        nav.classList.toggle("open");
    });


    // KVのマウス追従
    const kv = document.querySelector(".kvwrap");
    const left = document.querySelector(".kv_l");
    const right = document.querySelector(".kv_r");

    kv.addEventListener("mousemove", function (e) {

        const rect = kv.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const centerX = rect.width / 2;

        if (mouseX < centerX) {
            left.style.display = "block";
            right.style.display = "none";
        } else {
            left.style.display = "none";
            right.style.display = "block";
        }

        const x = (mouseX - centerX) * 0.02;
        const mouseY = e.clientY - rect.top;
        const y = (mouseY - rect.height / 2) * 0.02;

        kv.style.transform = `translate(${x}px, ${y}px)`;
    });


    // メインアルバム画像をクリックしたとき
    $("#main-album-img").on("click", function () {

        const target = $(this).attr("data-target");
        const $target = $(".detail ." + target);

        if (!target || !$target.length) return;

        const isOpen = $target.is(":visible");

        // ほかのアルバム詳細を閉じる
        $(".detail > div").not($target).stop(true, true).slideUp();

        if (isOpen) {
            // すでに開いていたら閉じる
            $target.stop(true, true).slideUp(function () {
                if ($(".detail > div:visible").length === 0) {
                    $(".detail").removeClass("show");
                }
            });
        } else {
            // 選択したアルバムの詳細を開く
            $(".detail").addClass("show");
            $target.stop(true, true).slideDown();
        }
    });
});
