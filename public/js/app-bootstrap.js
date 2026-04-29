(function () {
    function loadpro() {
        if (!String.prototype.padStart) {
            String.prototype.padStart = function padStart(targetLength, padString) {
                targetLength = targetLength >> 0;
                padString = String(padString !== undefined ? padString : " ");
                if (this.length >= targetLength) {
                    return String(this);
                } else {
                    targetLength = targetLength - this.length;
                    if (targetLength > padString.length) {
                        padString += padString.repeat(targetLength / padString.length);
                    }
                    return padString.slice(0, targetLength) + String(this);
                }
            };
        }
        jQuery.fn.sort = (function () {
            var sort = [].sort;
            return function (comparator, getSortable) {
                getSortable = getSortable || function () {
                    return this;
                };
                var placements = this.map(function () {
                    var sortElement = getSortable.call(this),
                        parentNode = sortElement.parentNode,
                        nextSibling = parentNode.insertBefore(document.createTextNode(""), sortElement.nextSibling);
                    return function () {
                        if (parentNode === this) {
                            throw new Error("You can't sort elements if any one is a descendant of another.");
                        }
                        parentNode.insertBefore(this, nextSibling);
                        parentNode.removeChild(nextSibling);
                    };
                });
                return sort.call(this, comparator).each(function (i) {
                    placements[i].call(getSortable.call(this));
                });
            };
        })();
        if (!Array.prototype.findall) {
            Array.prototype.findall = function (fun) {
                "use strict";
                if (this === void 0 || this === null) {
                    throw new TypeError();
                }
                var funn = fun;
                var t = Object(this);
                var len = t.length >>> 0;
                if (typeof fun !== "function") {
                    funn = function (i, e) {
                        var k = Object.keys(fun);
                        var isok = 0;
                        k.forEach(function (ee) {
                            if (funn[ee] == e[ee]) {
                                isok += 1;
                            }
                        });
                        return isok == k.length;
                    };
                }
                var arr = [];
                var thisArg = arguments.length >= 2 ? arguments[1] : void 0;
                for (var i = 0; i < len; i++) {
                    if (i in t) {
                        var val = t[i];
                        if (funn.call(thisArg, val, i, t)) {
                            arr.push(val);
                        }
                    }
                }
                return arr;
            };
        }
        if (!Array.prototype.findone) {
            Array.prototype.findone = function (fun) {
                "use strict";
                if (this === void 0 || this === null) {
                    throw new TypeError();
                }
                var funn = fun;
                var t = Object(this);
                var len = t.length >>> 0;
                if (typeof fun !== "function") {
                    funn = function (i, e) {
                        var k = Object.keys(fun);
                        var isok = 0;
                        k.forEach(function (ee) {
                            if (funn[ee] == e[ee]) {
                                isok += 1;
                            }
                        });
                        return isok == k.length;
                    };
                }
                var thisArg = arguments.length >= 2 ? arguments[1] : void 0;
                for (var i = 0; i < len; i++) {
                    if (i in t) {
                        var val = t[i];
                        if (funn.call(thisArg, val, i, t)) {
                            return val;
                        }
                    }
                }
                return null;
            };
        }
        if (!Array.prototype.forEach) {
            Array.prototype.forEach = function (callback, thisArg) {
                var T, k;
                if (this == null) {
                    throw new TypeError(" this is null or not defined");
                }
                var O = Object(this);
                var len = O.length >>> 0;
                if (typeof callback !== "function") {
                    throw new TypeError(callback + " is not a function");
                }
                if (arguments.length > 1) {
                    T = thisArg;
                }
                k = 0;
                while (k < len) {
                    var kValue;
                    if (k in O) {
                        kValue = O[k];
                        callback.call(T, kValue, k, O);
                    }
                    k++;
                }
            };
        }
        Array.prototype.remove = function () {
            var what, a = arguments, L = a.length, ax;
            while (L && this.length) {
                what = a[--L];
                while ((ax = this.indexOf(what)) !== -1) {
                    this.splice(ax, 1);
                }
            }
            return this;
        };
    }
    (function ($) {
        $.fn.popTitle = function (html) {
            var popclose = this.parent().parent().find(".phide").detach();
            this.parent().parent().find(".pophead").html(html).prepend(popclose);
            return this;
        };
        $.fn.pop = function (options) {
            if (this.hasClass("pop")) {
                return this.find(".popbody").children(0).pop(options);
            }
            switch (options) {
                case "show":
                    if (this.parent().hasClass("popbody") == false) {
                        this.pop();
                    }
                    $(".pop").css("z-index", 2000);
                    this.parent().parent().css("z-index", 2001);
                    this.parent().parent().css("display", "");
                    fixSize();
                    return this;
                case "hide":
                    this.parent().parent().css("display", "none");
                    return this;
                case "remove":
                    this.parent().parent().remove();
                    return this;
            }
            var settings = $.extend({
                width: "50%",
                height: "50%",
                top: "5px",
                left: "5px",
                title: "",
                close: "hide",
                bg: $(document.body).css("background-color")
            }, options);
            var popup = $('<div class="pop corner" style="border:1px solid lightgrey;display:none;max-width:95%;position:absolute;z-index:2000;top:' + settings.top + ";left:" + settings.left + '"></div>').css({
                "background-color": settings.bg,
                width: settings.width,
                height: settings.height
            });
            var pophead = $('<div class="pophead dots corner bg-primary" style="padding:2px;width:100%!important;"></div>').first();
            var popbody = $('<div style="margin-top:-5px;" class="popbody"></div>');
            var oldpar = this.parent();
            popbody.append(this);
            pophead.html(settings.title);
            pophead.prepend("<span onclick=\"$(this).pop('" + settings.close + "')\" class=\"phide pull-right clickable border label label-danger\"><i class=\"fa fa-times\"></i></span>");
            popup.on("resize", function () {
                popbody.css("height", popup.height() - pophead.outerHeight(true) + "px");
            });
            popup.append(pophead);
            popup.append(popbody);
            if (oldpar.length == 0) {
                $("#content").append(popup);
            } else {
                oldpar.append(popup);
            }
            return this;
        };
    })(jQuery);
    window.__appRealLoadPro = loadpro;
    window.__appBootstrapReady = true;
})();
