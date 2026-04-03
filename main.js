
   window.addEventListener("load", function () {
      setTimeout(() => {
         document.getElementById("loaderWrapper").style.opacity = "0";

         setTimeout(() => {
            document.getElementById("loaderWrapper").style.display = "none";
        }, 500); // وقت اختفاء الـ opacity
    }, 200); // مدة التأخير
});





      const titleText = "الحضاره المصريه القديمه";
      const descText = "الحضاره المصريه القديمه تعد اعظم واقدم الحضارات عرفها التاريخ الانساني، حيث نشات علي ضفاف نهر النيل قبل الاف السنين وشكلت نموذجا فريدا للتقدم في مختلف مجالات الحياه";

      let i = 0;
      let j = 0;

      function typeTitle() {
      if (i < titleText.length) {
         document.getElementById("title").innerHTML += titleText.charAt(i);
         i++;
         setTimeout(typeTitle, 80);
      } else {
         typeDesc();
      }
}

      function typeDesc() {
      if (j < descText.length) {
         document.getElementById("desc").innerHTML += descText.charAt(j);
         j++;
         setTimeout(typeDesc, 30);
      }
      }

      window.onload = typeTitle;






      const button = document.querySelector(".button");
      const desc = document.getElementById("desc");

      const texts = [
         "الأهرامات من أعظم إنجازات الحضارة المصرية القديمة",
         "بُنيت لتكون مقابر للفراعنة وتعكس قوة الدولة",
         "هرم خوفو هو الأكبر والأشهر بين الأهرامات",
         "تُعد من عجائب الدنيا السبع حتى الآن"
      ];

      let index = 0;

      function typeText(text) {
        desc.textContent = ""; // يمسح القديم
         let i = 0;

         let typing = setInterval(() => {
            desc.textContent += text.charAt(i);
            i++;

            if (i >= text.length) {
                  clearInterval(typing);
            }
        }, 50); // سرعة الكتابة (كل ما تقل الرقم تبقى أسرع)
      }

      button.addEventListener("click", function () {
         typeText(texts[index]);
         index = (index + 1) % texts.length;
      });








   function toggleMenu() {
   document.getElementById("navLinks").classList.toggle("active");
      }

      const video = document.getElementById("bgVideo");

    // تشغيل الفيديو تلقائيًا مع محاولة تفعيل الصوت
      window.addEventListener("load", () => {
      video.muted = false;
      const playPromise = video.play();

      if (playPromise !== undefined) {
         playPromise.catch(() => {
          // لو المتصفح منع الصوت
            video.muted = true;
            video.play();
         });
      }
      });

    // تبديل الصوت عند الضغط على الفيديو
      video.addEventListener("click", () => {
      video.muted = !video.muted;
      if (video.muted) {
         console.log("🔇 الصوت تم إيقافه");
      } else {
         console.log("🔊 الصوت تم تشغيله");
      }
   });


   window.addEventListener("scroll", function () {
   const box = document.querySelector(".show-on-scroll");

  if (window.scrollY > 100) {   // يتحرك بعد 100px - تقدر تغير الرقم
      box.classList.add("active");
   } else {
      box.classList.remove("active");
   }
});








      function revealOnScroll() {
      let reveals = document.querySelectorAll(".reveal");

      reveals.forEach((element) => {
      let elementTop = element.getBoundingClientRect().top;
      let windowHeight = window.innerHeight - 100;

      if (elementTop < windowHeight) {
         element.classList.add("active");
      }
      });
   }

   window.addEventListener("scroll", revealOnScroll);
   window.addEventListener("load", revealOnScroll);


      const btn = document.getElementById("toggleBtn");
      const popup = document.getElementById("popupBox");


