(function () {
function encode(e) {
    return encodeURIComponent(e).split("'").join("%27");
}
function decode(e) {
    return decodeURIComponent(e);
}
function isls() {
    return "undefined" != typeof Storage;
}
function setv(e, t) {
    isls() ? localStorage.setItem(e, t) : setCookie(e, t);
}
function getv(e) {
    if (isls()) {
        var t = localStorage.getItem(e);
        return ("null" == t || null == t) && (t = ""), t;
    }
    return getCookie(e);
}
function setCookie(e, t) {
    var o = new Date();
    o.setTime(o.getTime() + 28771200000);
    var n = "expires=" + o.toUTCString();
    document.cookie = e + "=" + encode(t) + "; " + n;
}
function getCookie(e) {
    for (var t, o = e + "=", n = document.cookie.split(";"), d = 0; d < n.length; d++) {
        for (t = n[d]; " " == t.charAt(0);) {
            t = t.substring(1);
        }
        if (-1 != t.indexOf(o)) {
            return decode(t.substring(o.length, t.length));
        }
    }
    return "";
}
function getCSSRule(ruleName, deleteFlag) {
    ruleName = ruleName.toLowerCase();
    if (document.styleSheets) {
        for (var i = 0; i < document.styleSheets.length; i++) {
            var styleSheet = document.styleSheets[i];
            var ii = 0;
            var cssRule = false;
            do {
                if (styleSheet.cssRules) {
                    cssRule = styleSheet.cssRules[ii];
                } else {
                    cssRule = styleSheet.rules[ii];
                }
                if (cssRule) {
                    if (cssRule.selectorText == ruleName) {
                        if (deleteFlag == "delete") {
                            if (styleSheet.cssRules) {
                                styleSheet.deleteRule(ii);
                            } else {
                                styleSheet.removeRule(ii);
                            }
                            return true;
                        } else {
                            return cssRule;
                        }
                    }
                }
                ii++;
            } while (cssRule);
        }
    }
    return false;
}
function killCSSRule(ruleName) {
    return getCSSRule(ruleName, "delete");
}
function addCSSRule(ruleName) {
    if (document.styleSheets) {
        if (!getCSSRule(ruleName)) {
            if (document.styleSheets[0].addRule) {
                document.styleSheets[0].addRule(ruleName, null, 0);
            } else {
                document.styleSheets[0].insertRule(ruleName + " { }", 0);
            }
        }
    }
    return getCSSRule(ruleName);
}
window.__appRealEncode = encode;
window.__appRealDecode = decode;
window.__appRealIsls = isls;
window.__appRealSetv = setv;
window.__appRealGetv = getv;
window.__appRealSetCookie = setCookie;
window.__appRealGetCookie = getCookie;
window.__appRealGetCSSRule = getCSSRule;
window.__appRealKillCSSRule = killCSSRule;
window.__appRealAddCSSRule = addCSSRule;
window.__appStorageReady = true;
})();
