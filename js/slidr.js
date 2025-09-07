    // عرفنا لينكس وربطنا معها الكلاس لينك ايتمس
    // هذه اول سطر لتعريف بالمتغير الفاريبل
    var $links = $(".itemLinks");
    // عند الضغط على أي عنصر من .itemLinks، نفذ الكود الذي بداخل هذه الدالة.
    $links.click(function (e){
    // احذف الكلاس active من جميع التبويبات.
     $links.removeClass("active");
    //  e.target هو العنصر الذي ضغط عليه المستخدم.
     var clickedLink = e.target;
    //  ثم نحوله إلى كائن jQuery لنستخدم وظائف jQuery
     clickedLink = $(clickedLink);
    //  نأخذ قيمة الخاصية data-pos من العنصر الذي ضغطنا عليه
    var position = clickedLink.attr("data-pos");
    // نحسب التحريك الأفقي بناءً على موضع العنصر
     var translateValue = "translateX("+ position * 25 + "%)";
    // كل تبويب يحرّك #wrapper بـ 25%.
    // يعرض المحتوى المناسب حسب التبويب المضغوط.
     $("#wrapper").css({
        // نُحرّك المحتوى بناءً على data-pos
         transform: translateValue
     });
    //  نُفعّل التبويب الذي تم الضغط عليه بإضافة active.
     clickedLink.addClass('active');
     });

            $($links[0]).addClass('active');

// var $links = $(".itemlinks");

// $links.click(function (e) {
//     $links.removeClass("active");

//     var clickedLink = $(e.currentTarget); // ✅ التصحيح هنا
//     var position = clickedLink.attr("data-pos");
//     var translateValue = "translateX(" + position * 25 + "%)";

//     $("#wrapper").css({
//         transform: translateValue
//     });

//     clickedLink.addClass('active');
// });

// $($links[0]).addClass('active');
