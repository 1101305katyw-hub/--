
// JavaScript Document
$(document).ready(function () {

    /* 01. LOAD */
    $("nav").load("nav.html");
    $("footer").load("footer.html");

    /* 02. MENU*/
    $(".menu").click(function () {
        $("nav")
            .stop(true, true)
            .slideToggle();
    });

    /*03. MENU RWD */
    function menuRWD() {
        let width = $(window).width();
        if (width >= 768) {
            $("nav").stop(true, true).show();
        } else {
            $("nav").stop(true, true).hide();
        }
    }

    $(window).on("resize", menuRWD);
    menuRWD();

    /* 04. CHARACTER / 角色切換 */
    let characterRequest;
    let characterVersion = 0;

    $(".character .list").click(function () {
        let version = ++characterVersion;

        // 切換選取背景
        $(".character .list")
            .removeClass("active")
            .attr("aria-pressed", "false");
        $(this)
            .addClass("active")
            .attr("aria-pressed", "true");

        // 取得角色名稱
        let file = $(this).data("file");

        // 取消上一次尚未完成的請求
        if (characterRequest) {
            characterRequest.abort();
        }

        /* AJAX / JSON*/
        characterRequest = $.ajax({
            url: "js/list.json",
            dataType: "json",

            success: function (data) {
                if (version !== characterVersion) {
                    return;
                }
            
                let character = data[file];
                if (!character) {
                    $(".character-info")
                        .text("Character not found.");

                    return;
                }

                /* CHARACTER IMAGE */
                $(".character-image")
                    .empty()
                    .append(
                        $("<img>", {
                            src: character.image,
                            alt: character.name
                        })
                    );

                /* CHARACTER INFORMATION */
                $(".character-info")
                    .empty()
                    .append(
                        $("<h2>").text(character.name),
                        $("<h3>").text(character.job),
                        $("<p>").text(character.description)
                    );

                /* CHARACTER ATTRIBUTES */
                $(".character-stats")
                    .empty()
                    .append("<h2>ATTRIBUTES</h2>");

                // 能力值
                let stats = [
                    {
                        name: "HP",
                        value: character.hp,
                        color: "hp"
                    },

                    {
                        name: "ATK",
                        value: character.atk,
                        color: "atk"
                    },

                    {
                        name: "DEF",
                        value: character.def,
                        color: "def"
                    },

                    {
                        name: "SPD",
                        value: character.spd,
                        color: "spd"
                    }
                ];

                // 建立能力條
                $.each(stats, function (index, stat) {
                    let number = Number(stat.value);
                    let value = Number.isFinite(number)
                        ? Math.max(0, Math.min(100, number))
                        : 0;

                    $(".character-stats").append(`
                        <div class="stat-row">
                            <div class="stat-label">
                                <span>${stat.name}</span>
                                <span>${value}</span>
                            </div>

                            <div class="bar">
                                <div
                                    class="fill ${stat.color}"
                                    data-value="${value}">
                                </div>
                            </div>
                        </div>
                    `);
                });

                /* SPECIAL SKILL */
                let skill = $("<div>")
                    .addClass("special-skill")
                    .append(
                        $("<h3>").text("SPECIAL SKILL"),
                        $("<p>").text(character.skill)
                    );
                $(".character-stats").append(skill);

                /* FADE IN */
                $(".character .content")
                    .stop(true, true)
                    .hide()
                    .fadeIn(600);

                /* ATTRIBUTE ANIMATION */
                setTimeout(function () {
                    if (version !== characterVersion) {
                        return;
                    }

                    $(".character-stats .fill")
                        .each(function () {
                            let value = $(this).data("value");
                            $(this).css(
                                "width",
                                value + "%"
                            );
                        });
                }, 100);
            },

            error: function (xhr, status) {
                if (status !== "abort") {
                    $(".character-info")
                        .text("Unable to load character.")
                        .show();
                }
            }
        });
    });

    /*05. DEFAULT CHARACTER */
    // 預設選擇 Mage
    $(".character .list")
        .eq(0)
        .trigger("click");

    /*06. BACK TO TOP */
    $(".totopbt").hide();
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 300) {
            $(".totopbt")
                .stop(true, true)
                .fadeIn(200);
        } else {
            $(".totopbt")
                .stop(true, true)
                .fadeOut(200);
        }
    });
    $(".totopbt a").click(function (e) {
        e.preventDefault();
        $("html, body")
            .stop(true)
            .animate({
                scrollTop: 0
            }, 800);
    });

    /*  07. SWIPER */
    if ($(".mySwiper").length > 0 &&
        typeof Swiper !== "undefined") {
        let swiper = new Swiper(".mySwiper", {
            speed: 3000,
            spaceBetween: 0,
            centeredSlides: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false
            },

            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },

            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev"
            }
        });
    }
});
