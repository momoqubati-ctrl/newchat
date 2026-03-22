(function () {
    function pageInitTrace(step, details) {
        return;
    }
    function tryStartApp() {
        pageInitTrace("tryStartApp:begin", "booted=" + !!window.__appBooted + " loadType=" + typeof window.load);
        if (window.__appBooted) {
            return;
        }
        if (typeof window.load !== "function") {
            pageInitTrace("tryStartApp:skip", "window.load is not ready");
            return;
        }
        window.__appBooted = true;
        pageInitTrace("tryStartApp:invoke", "calling window.load()");
        window.load();
    }

    function requestDeferredFixSize() {
        if (typeof window.fixSize !== "function") {
            return;
        }
        clearTimeout(window.__pageInitFixSizeTimer);
        window.__pageInitFixSizeTimer = setTimeout(function () {
            var run = function () {
                window.fixSize();
            };
            if (window.requestAnimationFrame) {
                window.requestAnimationFrame(run);
            } else {
                run();
            }
        }, 80);
    }

    function normalizeMobileViewportPosition() {
        if (!window.__pageInitMobileQuery) {
            window.__pageInitMobileQuery = window.matchMedia("(max-width: 980px)");
        }
        if (!window.__pageInitMobileQuery.matches) {
            return;
        }
        try {
            window.scrollTo(0, 0);
        } catch (e) {}
        try {
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
        } catch (e) {}
    }

    function setKeyboardState() {
        if (!window.__pageInitMobileQuery) {
            window.__pageInitMobileQuery = window.matchMedia("(max-width: 980px)");
        }
        var mobileQuery = window.__pageInitMobileQuery;
        var keyboardThreshold = 140;
        var previousKeyboardOpen = window.__pageInitKeyboardOpen === true;
        var previousViewportHeight = window.__pageInitLastViewportHeight || 0;

        if (!mobileQuery.matches) {
            document.body.classList.remove("keyboard-open");
            window.__pageInitBaselineHeight = 0;
            window.__pageInitKeyboardOpen = false;
            window.__pageInitLastViewportHeight = 0;
            if (previousKeyboardOpen || previousViewportHeight) {
                requestDeferredFixSize();
            }
            return;
        }

        var vv = window.visualViewport;
        var currentHeight = vv ? vv.height : window.innerHeight;
        var roundedHeight = Math.round(currentHeight);

        if (!window.__pageInitBaselineHeight || currentHeight > window.__pageInitBaselineHeight) {
            window.__pageInitBaselineHeight = currentHeight;
        }

        var isKeyboardOpen = (window.__pageInitBaselineHeight - currentHeight) > keyboardThreshold;
        window.__pageInitKeyboardOpen = isKeyboardOpen;
        window.__pageInitLastViewportHeight = roundedHeight;
        if (previousKeyboardOpen === isKeyboardOpen && previousViewportHeight && Math.abs(previousViewportHeight - roundedHeight) < 12) {
            return;
        }
        document.body.classList.toggle("keyboard-open", isKeyboardOpen);
        if (isKeyboardOpen) {
            normalizeMobileViewportPosition();
        }
        requestDeferredFixSize();
    }

    function initHuebeeInputs() {
        if (typeof window.Huebee !== "function") {
            return;
        }
        var colorInput = document.querySelector(".color-input");
        if (!colorInput) {
            return;
        }
        if (colorInput.__huebeeBound) {
            return;
        }
        colorInput.__huebeeBound = true;
        new window.Huebee(colorInput, {
            setBGColor: true,
            saturations: 2
        });
    }

    function injectHeaderMarquee() {
        if (typeof window.jQuery !== "function") {
            return;
        }
        if (document.getElementById("des0")) {
            return;
        }
        window.jQuery('<div><marquee direction="right" width="100%" id="des0" onmouseover="this.stop()" onmouseout="this.start()" scrolldelay="2" scrollamount="4"> اهلا وسهلا بكم في شات <font color="#357524" class="des2"> ارجوان  </font>افضل حضور الاسبوع<font class="des2" color="#800000">قريبا </font>مبدع الشات <font class="des2" color="#223366"> قريبا </font>افضل روم لهذا الاسبوع<font class="des2" color="#ff00ff"> قريبا   </font>افضل سوبر هذا الآسبوع  <font class="des2" color="#5CAD9A">قريبا </font>مبدع الحائط لهذا الاسبوع<font class="des2" color="#800000"> َقريبا  </font>مع تمنياتنا للجميع باطيب الاوقات </marquee></div>').insertBefore('.lonline.light.break');
    }

    function syncEntrySplitState() {
        var isLoggedIn = typeof window.myid !== "undefined" && !!window.myid;
        var hasLoginBox = !!document.getElementById("Hchat");
        document.body.classList.toggle("entry-split", !isLoggedIn && hasLoginBox);
    }

    function initEntrySplitSlider() {
        var host = document.getElementById("entrySplitStage");
        if (!host || host.__sliderReady) {
            return;
        }
        var slides = host.querySelectorAll("li");
        if (!slides || slides.length < 2) {
            return;
        }
        host.__sliderReady = true;
        var index = 0;
        setInterval(function () {
            slides[index].classList.remove("active");
            index = (index + 1) % slides.length;
            slides[index].classList.add("active");
        }, 5500);
    }

    window.openCity = function (evt, cityName) {
        var i;
        var tabcontent = document.getElementsByClassName("tabcontent");
        var city = document.getElementsByClassName("city");
        var tablinks = document.getElementsByClassName("tablinks");
        var w3tablinks = document.getElementsByClassName("tablink");

        for (i = 0; i < tabcontent.length; i++) {
            tabcontent[i].style.display = "none";
        }
        for (i = 0; i < city.length; i++) {
            city[i].style.display = "none";
        }
        for (i = 0; i < tablinks.length; i++) {
            tablinks[i].className = tablinks[i].className.replace(" active", "");
        }
        for (i = 0; i < w3tablinks.length; i++) {
            w3tablinks[i].className = w3tablinks[i].className.replace(" w3-red", "");
        }

        var target = document.getElementById(cityName);
        if (target) {
            target.style.display = "block";
        }
        if (evt && evt.currentTarget) {
            if (evt.currentTarget.className.indexOf("tablink") !== -1) {
                evt.currentTarget.className += " w3-red";
            } else {
                evt.currentTarget.className += " active";
            }
        }
    };

    window.vis = function () {
        if (typeof window.jQuery === "function") {
            window.jQuery(".storiesWrapper2").css("display", "block");
        }
    };

    function initPageEnhancements() {
        pageInitTrace("initPageEnhancements", document.readyState);
        tryStartApp();
        setKeyboardState();
        initHuebeeInputs();
        injectHeaderMarquee();
        syncEntrySplitState();
        initEntrySplitSlider();
    }

    window.addEventListener("resize", setKeyboardState, { passive: true });
    if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", setKeyboardState, { passive: true });
        window.visualViewport.addEventListener("scroll", setKeyboardState, { passive: true });
    }
    document.addEventListener("focusin", function (event) {
        var target = event && event.target;
        var isTextEntry = target && /^(TEXTAREA|INPUT)$/i.test(target.tagName || "");
        setTimeout(function () {
            if (isTextEntry) {
                normalizeMobileViewportPosition();
            }
            setKeyboardState();
        }, 50);
        if (isTextEntry) {
            setTimeout(normalizeMobileViewportPosition, 180);
            setTimeout(requestDeferredFixSize, 220);
            setTimeout(function () {
                normalizeMobileViewportPosition();
                requestDeferredFixSize();
            }, 380);
        }
    });
    document.addEventListener("focusout", function () {
        setTimeout(setKeyboardState, 150);
        setTimeout(normalizeMobileViewportPosition, 180);
    });
    window.addEventListener("orientationchange", function () {
        window.__pageInitBaselineHeight = 0;
        setTimeout(setKeyboardState, 250);
    });

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initPageEnhancements);
    } else {
        initPageEnhancements();
    }

    window.addEventListener("load", function () {
        pageInitTrace("window.load", "fired");
        setTimeout(tryStartApp, 0);
    });
    document.addEventListener("app:auth-state-changed", syncEntrySplitState);
})();
