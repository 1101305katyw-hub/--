
// JavaScript Document
$(document).ready(function () {

    /*01. LOAD / 共用導覽列與頁尾*/
    $("nav").load("nav.html");
    $("footer").load("footer.html");

    /*02. MENU / 漢堡選單 */
    $(".menu").click(function () {
        $("nav").stop(true, true).slideToggle();
    });

    /* 03. MENU RWD / 響應式選單*/
    function menuRWD() {
        let windowWidth = $(window).width();

        if (windowWidth >= 768) {
            $("nav").stop(true, true).show();
        } else {
            $("nav").stop(true, true).hide();
        }
    }

    $(window).on("resize", menuRWD);
    menuRWD();

    /* 04. LIST / 第二頁清單切換*/
    $(".list").click(function () {

        $(this)
            .addClass("ch_bg")
            .siblings(".list")
            .removeClass("ch_bg");
        let index = $(this).index();

        $(".content")
            .stop(true, true)
            .hide()
            .eq(index)
            .fadeIn(600);

        // 保留原本的 JSON 功能
        if (typeof getcon === "function") {
            getcon(
                "js/list.json",
                $(this).data("file")
            );
        }
    });

    // 預設顯示第一個清單內容
    if ($(".list").length > 0) {
        $(".list").eq(0).trigger("click");
    }
    

/* 05. WORLD MAP / 互動地圖 */
let regionRequest;
let regionVersion = 0;

$(".map-point").click(function () {
    let region = $(this).data("id");
    let version = ++regionVersion;

    // 地標選取效果
    $(".map-point").removeClass("active");
    $(this).addClass("active");

    // 取消上一次尚未完成的請求
    if (regionRequest) {
        regionRequest.abort();
    }

    // Ajax 讀取 JSON
    regionRequest = $.ajax({
        url: "js/map.json",
        dataType: "json",

        success: function (data) {
            let info = data[region];
            if (!info || version !== regionVersion) return;

            $("#region-info")
                .stop(true, false)
                .fadeOut(200, function () {
                    if (version !== regionVersion) return;

                    // 更新地區資訊
                    $("#region-title").text(info.title);
                    $("#region-img").attr("src", info.image);
                    $("#region-level").text(info.level);
                    $("#region-description").text(info.description);
                    $(this).fadeIn(200);
                });
        },

        error: function (xhr, status) {
            if (status !== "abort" &&
                version === regionVersion) {
                $("#region-info").stop(true, false);
                $("#region-description")
                    .text("Unable to load region.");
                $("#region-info").show();
            }
        }
    });
});
   
/* 06. QUEST BOARD / 任務系統 */
// 記錄已接受的任務
let acceptedQuests = [];
let questRequest;
let questVersion = 0;

// 初始隱藏任務詳細資訊
$(".quest-detail").hide();

// 點擊任務清單
$(".quest-btn").click(function () {

    let quest = $(this).data("id");

    $(".quest-btn").removeClass("active");
    $(this).addClass("active");

    loadQuest(quest);

});

// Ajax 載入任務
function loadQuest(quest) {
    let version = ++questVersion;

    // 取消上一次尚未完成的請求
    if (questRequest) {
        questRequest.abort();
    }

    questRequest = $.ajax({
        url: "js/quests.json",
        dataType: "json",

        success: function (data) {
            let info = data[quest];
            if (!info || version !== questVersion) return;

            $("#quest-content")
                .stop(true, false)
                .fadeOut(200, function () {

                    if (version !== questVersion) return;

                    // 更新 NPC 對話
                    $("#quest-dialog").text(info.dialog);

                    // 更新任務資訊
                    $("#quest-title").text(info.title);
                    $("#quest-rank").text(info.rank);
                    $("#quest-location").text(info.location);
                    $("#quest-objective").text(info.objective);
                    $("#quest-reward").text(info.reward);

                    // 顯示任務資訊
                    $(".quest-detail").show();

                    // 設定目前任務編號
                    $(".accept-btn").attr("data-quest", quest);

                    // 判斷任務是否已經接受
                    if (acceptedQuests.includes(quest)) {
                        $(".accept-btn")
                            .text("QUEST ACCEPTED")
                            .prop("disabled", true);
                    } else {
                        $(".accept-btn")
                            .text("ACCEPT QUEST")
                            .prop("disabled", false);
                    }
                    $(this).fadeIn(300);
                });
        },

        error: function (xhr, status) {
            if (status !== "abort" &&
                version === questVersion) {
                $("#quest-dialog")
                    .text("Unable to load quest.");
                $(".quest-detail").hide();
                $("#quest-content").show();
            }
        }
    });
}


    /*08. ACCEPT QUEST / 接受任務 */
    $(document).on("click", ".accept-btn", function () {
        let quest = $(this).attr("data-quest");
        if (!quest) {
            return;
        }

        // 記錄接受的任務
        if (!acceptedQuests.includes(quest)) {
            acceptedQuests.push(quest);
        }

        // 修改接受任務按鈕
        $(this)
            .text("QUEST ACCEPTED")
            .prop("disabled", true);

        // 在任務清單加入完成標記
        $(".quest-btn").filter(function () {
            return $(this).data("id") === quest;
        }).addClass("accepted");

    });

    /*  09. BACK TO TOP / 回到頂部 */
    $(".totopbt").hide();

    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 300) {
            $(".totopbt").stop(true, true).fadeIn(200);
        } else {
            $(".totopbt").stop(true, true).fadeOut(200);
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

    /*  10. SWIPER / HERO 動態輪播 */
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
