
$(document).ready(function () {

    // 1. Time-based greeting using JavaScript

    var currentHour = new Date().getHours();

    var greeting;

    if (currentHour < 12) {
        greeting = "Good morning!";
    }
    else if (currentHour < 17) {
        greeting = "Good afternoon!";
    }
    else {
        greeting = "Good evening!";
    }

    $("#greeting").text(
        greeting + " Thank you for visiting my personal website."
    );


    // 2. Animate technical skill bars using jQuery

    $(".bar i").each(function () {

        var skillWidth = $(this).attr("data-w");

        $(this).animate({
            width: skillWidth + "%"
        }, 1200);

    });


    // 3. Expand and collapse academic projects

    $("#projBody").hide();

    $("#projHead").on("click", function () {

        $("#projBody").slideToggle(350);

        var icon = $(this).find("span");

        if (icon.text() === "＋") {
            icon.text("−");
        }
        else {
            icon.text("＋");
        }

    });


    // 4. Show and hide contact details

    $("#showContact").on("click", function () {

        $("#contact").fadeToggle(300);

        if ($("#contact").is(":visible")) {
            $(this).text("Hide Contact Details");
        }
        else {
            $(this).text("Show Contact Details");
        }

    });


    // 5. Print or save resume as PDF

    $("#printBtn").on("click", function () {

        window.print();

    });


    // 6. Smooth scrolling for internal links

    $("a[href^='#']").on("click", function (event) {

        var target = $(this).attr("href");

        if ($(target).length) {

            event.preventDefault();

            $("html, body").animate({
                scrollTop: $(target).offset().top
            }, 600);

        }

    });

});

