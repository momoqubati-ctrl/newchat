<?php
$content = file_get_contents('public/index.ejs');
$startStr = '<div class="px-4 md:px-5 pb-5 relative z-10">';
$endStr = '<div class="overflow-hidden rounded-2xl bg-white shadow-sm">'; // the next tab container

$startIdx = strpos($content, $startStr);
$endIdx = strpos($content, $endStr, $startIdx);

if ($startIdx !== false && $endIdx !== false) {
    // We want to replace everything from $startIdx up to $endIdx with the new HTML for the stats.
    $newStats = <<<EOD
<div class="px-4 md:px-5 pb-5 relative z-10">
                                            <!-- Avatar & Status -->
                                            <div class="flex items-end justify-between -mt-12 mb-3">
                                                <div class="h-24 w-24 rounded-full border-4 border-white bg-white shadow-sm relative overflow-hidden">
                                                    <img class="fitimg u-pic lazy h-full w-full object-cover" alt="">
                                                </div>
                                                <div class="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 backdrop-blur px-3 py-1.5 shadow-sm mb-1 text-xs font-semibold text-slate-700">
                                                    <i class="stat-s fa fa-circle text-emerald-500"></i>
                                                    <span class="user-st"></span>
                                                </div>
                                            </div>
                                
                                            <!-- Name & Rank -->
                                            <div class="text-right">
                                                <div class="user-name text-xl font-bold text-slate-900"></div>
                                                <div class="mt-1.5 flex flex-wrap items-center gap-2">
                                                    <div class="user-pow upro-membership-badge inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700 border border-indigo-100 shadow-sm">
                                                    </div>
                                                    <div class="rating-box star flex gap-0.5 text-amber-400 text-sm"></div>
                                                </div>
                                            </div>
                                
                                            <!-- Stats: 3 columns -->
                                            <div class="mt-5 grid grid-cols-3 gap-3 text-center">
                                                <div class="rounded-xl border border-slate-100 bg-slate-50 py-2.5">
                                                    <div class="text-[11px] font-semibold text-slate-500">لايكات</div>
                                                    <div class="ulike text-lg font-bold text-slate-800">0</div>
                                                    <div class="upro-likes-value hidden">0</div>
                                                </div>
                                                <div class="rounded-xl border border-slate-100 bg-slate-50 py-2.5">
                                                    <div class="text-[11px] font-semibold text-slate-500">الذهب</div>
                                                    <div class="upro-coins-value text-lg font-bold text-amber-600">0</div>
                                                </div>
                                                <div class="rounded-xl border border-slate-100 bg-slate-50 py-2.5">
                                                    <div class="text-[11px] font-semibold text-slate-500">نقاط</div>
                                                    <div class="upro-points-value text-lg font-bold text-indigo-600">0</div>
                                                </div>
                                            </div>
                                
                                            <!-- Stats: 2 columns -->
                                            <div class="mt-3 grid grid-cols-2 gap-3 text-center">
                                                <div class="rounded-xl border border-slate-100 bg-slate-50 py-2.5">
                                                    <div class="text-[11px] font-semibold text-slate-500">المتابعون</div>
                                                    <div class="upro-followers-count text-lg font-bold text-slate-800">0</div>
                                                </div>
                                                <div class="rounded-xl border border-slate-100 bg-slate-50 py-2.5">
                                                    <div class="text-[11px] font-semibold text-slate-500">يتابع</div>
                                                    <div class="upro-following-count text-lg font-bold text-slate-800">0</div>
                                                </div>
                                            </div>
                                
                                            <!-- Stats: 2 columns -->
                                            <div class="mt-3 grid grid-cols-2 gap-3 text-center">
                                                <div class="rounded-xl border border-slate-100 bg-slate-50 py-2.5">
                                                    <div class="text-[11px] font-semibold text-slate-500">إعجاب المنشورات</div>
                                                    <div class="upro-wall-likes-count text-lg font-bold text-slate-800">0</div>
                                                </div>
                                                <div class="rounded-xl border border-slate-100 bg-slate-50 py-2.5">
                                                    <div class="text-[11px] font-semibold text-slate-500">الهدايا المستلمة</div>
                                                    <div class="upro-gifts-received-count text-lg font-bold text-slate-800">0</div>
                                                </div>
                                            </div>
                                
                                            <!-- Auto Progress -->
                                            <div class="upro-auto-progress hidden mt-3 rounded-xl border border-indigo-100 bg-white p-3 text-right shadow-sm">
                                                <div class="mb-2 flex items-center justify-between gap-3">
                                                    <div>
                                                        <div class="upro-auto-progress-heading text-xs font-bold text-slate-500"></div>
                                                        <div class="upro-auto-progress-title text-sm font-bold text-slate-800"></div>
                                                    </div>
                                                    <div class="upro-auto-progress-percent rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700" dir="ltr">0%</div>
                                                </div>
                                                <div class="h-2.5 overflow-hidden rounded-full bg-slate-100" dir="ltr">
                                                    <div class="upro-auto-progress-fill h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-500 transition-all duration-500" style="width:0%"></div>
                                                </div>
                                                <div class="mt-2 flex items-center justify-between gap-3 text-[11px] font-semibold text-slate-500">
                                                    <span class="upro-auto-progress-current">0</span>
                                                    <span class="upro-auto-progress-remaining">0</span>
                                                </div>
                                            </div>
                                
                                            <!-- Visitors Button -->
                                            <button type="button"
                                                class="upro-visitors-container hidden relative mt-3 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-50"
                                                onclick="openProfileVisitors(); return false;">
                                                <i class="fa fa-eye ml-2 text-slate-400"></i>
                                                <span>مشاهدات البروفايل</span>
                                                <span class="upro-visitors-total mr-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600" dir="ltr">0</span>
                                                <span class="upro-visitors-badge hidden absolute -top-2 -left-2 min-w-[22px] rounded-full bg-rose-500 px-2 py-0.5 text-xs font-bold text-white shadow">0</span>
                                            </button>
                                
                                            <!-- Follow Button -->
                                            <button type="button"
                                                class="upro-follow-btn mt-3 hidden w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                                data-following="false">
                                                <i class="fa fa-user-plus"></i>
                                                <span class="follow-text">متابعة</span>
                                            </button>
                                
                                            <!-- Action Buttons -->
                                            <div class="mt-4 flex items-center justify-center gap-4">
                                                <button class="prf upm flex items-center justify-center">
                                                    <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white text-indigo-600 shadow-md border border-slate-100 transition hover:shadow-lg hover:bg-indigo-50">
                                                        <i class="fa fa-comments text-[18px]"></i>
                                                    </div>
                                                </button>
                                                <button class="prf unot flex items-center justify-center">
                                                    <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-600 shadow-md border border-slate-100 transition hover:shadow-lg hover:bg-slate-50">
                                                        <i class="fa fa-bell-o text-[18px]"></i>
                                                    </div>
                                                </button>
                                                <button class="prf ffff flex items-center justify-center">
                                                    <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white text-rose-500 shadow-md border border-slate-100 transition hover:shadow-lg hover:bg-rose-50">
                                                        <i class="fa fa-heart text-[18px]"></i>
                                                    </div>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
EOD;

    // ensure no overlapping div closures missing
    $content = substr_replace($content, $newStats, $startIdx, $endIdx - $startIdx);
    file_put_contents('public/index.ejs', $content);
    echo "SUCCESS";
} else {
    echo "FAIL: Could not find start or end.";
}
