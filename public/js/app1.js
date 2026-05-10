		if (typeof window.moment !== 'function') {
			window.moment = function(value){
				var date = value ? new Date(value) : new Date();
				function pad(num){ return String(num).padStart(2, '0'); }
				return {
					format: function(pattern){
						if (Number.isNaN(date.getTime())) {
							return '';
						}
						var map = {
							YYYY: String(date.getFullYear()),
							MM: pad(date.getMonth() + 1),
							DD: pad(date.getDate()),
							HH: pad(date.getHours()),
							mm: pad(date.getMinutes())
						};
						return String(pattern || 'YYYY-MM-DD')
							.replace(/YYYY|MM|DD|HH|mm/g, function(token){ return map[token] || token; });
					}
				};
			};
		}

		function parseCpJsonResponse(payload){
			if (payload && typeof payload === 'object') {
				return payload;
			}
			if (typeof payload === 'string') {
				return JSON.parse(payload);
			}
			return {};
		}

		function addbot(){
		const nameb = $('#nameb').val() || '';
		const rankbot = $('#rankbot').val() || '';
		const countrybot = $('#countrybot').val() || '';
		const statsbots = $('#statsbots').val() || 0;
		const urlpic = $('.spicbot').attr("src") || 'pic.png';
		const rommbot = $('#rommbot').val() || '';
		const msgbot = $('#msgbot').val() || '';
		if(nameb.trim() && rommbot && countrybot){
		const isbot = {
		nameb:nameb,
		rankbot:rankbot,
		statsbots:statsbots,
		countrybot:countrybot,
		urlpic:urlpic,
		rommbot:rommbot,
		msgbot:msgbot,
		}
			  $.get('cp.nd?db='+JSON.stringify(isbot)+'&cmd=addbots&token='+token,function(d){
							var data = JSON.parse(d)
							if(data.err == true ){
							alert(data.msg);
							}else{
							alert(data.msg);
							bots();
							};
						});
						}else{
						alert('الرجاء التحقق من البيانات')
						};
		};

		function remDefUser(d){
			var it = confirm('هل انت متاكد من رغبتك في حذف العضويات التي لم تسجل دخولها للموقع خلال '+d+' يوم الماضية')
			if(it){
				$.get('cp.nd?d='+d+'&cmd=delloginDay&token='+token,function(d){
					var data = JSON.parse(d)
					if(data.err == true ){
					alert(data.msg);
					}else{
					alert(data.msg);
					logins();
					};
				});
			}
		}

		
		var browsers = {}
		var browser = $('#browser').is(":checked");
		$('#browser9').click(function(){
			if($(this).is(":checked"))$('#browser input.fa').prop('checked',false);
			else $('#browser1, #browser2').prop('checked',true);
		});
		$('#browser input.fa').click(function(){
			var ech = false;
			$('#browser input.fa').each(function(e,x){
				if($(x).is(":checked"))ech = true
			})
			$('#browser9').prop('checked',ech?false:true);
		});
		function getBrowsers(){
			$('#browser input').each(function(e,x){
				var idThis = $(this).attr('id');
				browsers[idThis] = $(this).is(":checked")
			});
			return browsers;
		}
		$('#btnbrowser').click(function(){
			var idBrowser = $('#browser').attr('name')
			$.get('cp.nd?type='+ encodeURI(JSON.stringify(getBrowsers()))+'&cmd=ban&token='+token,function(data){
				var e=JSON.parse(data);
				if(e){
					if(idBrowser)unban(idBrowser);
					bans();
				}
				//																					console.log(idBrowser)
			})
		})


var systems = {}
var system = $('#system').is(":checked");
$('#system7').click(function(){
	if($(this).is(":checked"))$('#system input.fa').prop('checked',false);
	else $('#system1, #system2').prop('checked',true);
});
$('#system input.fa').click(function(){
	var ech = false;
	$('#system input.fa').each(function(e,x){
		if($(x).is(":checked"))ech = true
	})
	$('#system7').prop('checked',ech?false:true);
});
function getSystems(){
	$('#system input').each(function(e,x){
		var idThis = $(this).attr('id');
		systems[idThis] = $(this).is(":checked")
	});
	return systems;
}
$('#btnSystem').click(function(){
	var idStstem = $('#system').attr('name');
	$.get('cp.nd?type='+ encodeURI(JSON.stringify(getSystems()))+'&cmd=ban&token='+token,function(data){
		var e=JSON.parse(data);
		if(e){
			if(idStstem)unban(idStstem);
			bans();
		}
	})
})

		var lpop = '',
						powersarr = [],
						loginsarr = [];
		var roomslist = [];
		var roomBadgesCache = [];
		var siteBadgesCache = [];

		/*var token = getUrlParameter('token');
		function getUrlParameter(sParam){
			var sPageURL = window.location.search.substring(1);
			var sURLVariables = sPageURL.split('');
			for (var i = 0; i < sURLVariables.length; i++){
				var sParameterName = sURLVariables[i].split('=');
				if (sParameterName[0] == sParam){
					return sParameterName[1];
				}
			}
		}*/
		var token = window.location.pathname.slice(10);
		function showCpAccessDenied(target){
			var box = $(target);
			if(!box.length){
				return;
			}
			box.html('لا تملك صلاحيات');
		}
		function isCpAccessDeniedPayload(payload){
			if(!(payload && payload.err === true && typeof payload.msg === 'string')){
				return false;
			}
			return payload.msg.indexOf('لا تملك') !== -1 || payload.msg.indexOf('لا تمتلك') !== -1;
		}
		var hostingSectionNavConfig = [
			{ key: 'hostcleanup', nav: '#hostcleanupnav', pane: '#hostcleanup', load: 'hostCleanupTab' },
			{ key: 'hostcontrols', nav: '#hostcontrolsnav', pane: '#hostcontrols', load: 'hostControlsTab' },
			{ key: 'hostsettings', nav: '#hostsettingsnav', pane: '#hostsettings', load: 'hostSettingsTab' },
			{ key: 'hostdomains', nav: '#hostdomainsnav', pane: '#hostdomains', load: 'hostDomainsTab' }
		];
		var hostingSectionsAccess = {
			hostcleanup: false,
			hostcontrols: false,
			hostsettings: false,
			hostdomains: false
		};
		function applyHostingSectionsNav(access){
			var hasAny = false;
			hostingSectionsAccess = $.extend({}, hostingSectionsAccess, access || {});
			$.each(hostingSectionNavConfig, function(_, section){
				var enabled = !!hostingSectionsAccess[section.key];
				$(section.nav).css('display', enabled ? 'block' : 'none');
				hasAny = hasAny || enabled;
			});
			$('#host').css('display', hasAny ? 'block' : 'none');
			$('#botp').css('display', hasAny ? 'block' : 'none');
		}
		function bindCpProfileMenu(){
			$(document).off('click.cpProfile').on('click.cpProfile', function(ev){
				if(!$(ev.target).closest('.cp-topbar-user').length){
					$('#cpProfileMenu').removeClass('open');
					$('#cpProfileToggle').removeClass('open');
				}
			});
			$('#cpProfileToggle').off('click.cpProfile').on('click.cpProfile', function(ev){
				ev.preventDefault();
				ev.stopPropagation();
				$('#cpProfileMenu').toggleClass('open');
				$('#cpProfileToggle').toggleClass('open');
			});
		}
		function loadCpProfile(){
			$.get('cp.nd?cmd=cpme&token='+token+'&rnd='+Date.now(), function(d){
				var jq = JSON.parse(d || '{}');
				if(jq.err || !jq.data){
					return;
				}
				var me = jq.data || {};
				var pic = String(me.pic || 'pic.png');
				if(pic.indexOf('/') !== 0){
					pic = '/' + pic.replace(/^\/+/, '');
				}
				$('#cpProfileAvatar,#cpProfileMenuAvatar').attr('src', pic);
				$('#cpProfileName,#cpProfileMenuName').text(me.topic || me.username || 'العضو');
				$('#cpProfilePower').text(me.power || '-');
				$('#cpProfileMenuTopic').text(me.username || '-');
			});
		}
		function logoutCpSession(){
			$.get('cp.nd?cmd=cplogout&token='+token+'&rnd='+Date.now(), function(){
				window.location.href = '/';
			}).fail(function(){
				window.location.href = '/';
			});
		}
		function updateDashboardStatsView(stats){
			var guests = Number((stats || {}).guests || 0);
			var users = Number((stats || {}).users || 0);
			var visitors = Number((stats || {}).visitors || 0);
			$('#gust').text(guests);
			$('#users').text(users);
			$('#vistor').text(visitors);
		}
		function ensureDashboardStyle(){
			if($('#dashboard-style').length){
				return;
			}
			$('head').append(
				"<style id='dashboard-style'>"+
				".cp-topbar{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:18px;padding:18px 22px;border-radius:28px;background:linear-gradient(180deg,rgba(255,255,255,.94),rgba(243,247,255,.9));box-shadow:0 18px 42px rgba(15,23,42,.12);}"+
				".cp-topbar-main{min-width:0;}"+
				".cp-topbar-user{position:relative;display:flex;justify-content:flex-end;}"+
				".cp-profile-toggle{display:inline-flex;align-items:center;gap:12px;padding:10px 14px;border:1px solid rgba(148,163,184,.18);border-radius:20px;background:#fff;color:#163252;box-shadow:0 10px 24px rgba(15,23,42,.08);}"+
				".cp-profile-toggle img{width:44px;height:44px;border-radius:14px;object-fit:cover;background:#eef4ff;}"+
				".cp-profile-meta{display:flex;flex-direction:column;align-items:flex-start;line-height:1.5;}"+
				".cp-profile-meta strong{font-size:15px;font-weight:900;color:#163252;}"+
				".cp-profile-meta small{font-size:12px;color:#6f84a0;}"+
				".cp-profile-toggle i{font-size:16px;color:#6f84a0;transition:transform .2s ease;}"+
				".cp-profile-toggle.open i{transform:rotate(180deg);}"+
				".cp-profile-menu{position:absolute;top:calc(100% + 10px);left:0;min-width:260px;padding:14px;border-radius:22px;background:linear-gradient(180deg,#ffffff,#eef5ff);box-shadow:0 18px 40px rgba(15,23,42,.16);border:1px solid rgba(148,163,184,.16);opacity:0;visibility:hidden;transform:translateY(-8px);transition:all .2s ease;z-index:50;}"+
				".cp-profile-menu.open{opacity:1;visibility:visible;transform:translateY(0);}"+
				".cp-profile-card{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:18px;background:#f6f9ff;}"+
				".cp-profile-card img{width:52px;height:52px;border-radius:16px;object-fit:cover;background:#e8f0ff;}"+
				".cp-profile-card strong{display:block;font-size:16px;color:#163252;font-weight:900;}"+
				".cp-profile-card small{display:block;font-size:12px;color:#6f84a0;margin-top:4px;}"+
				".cp-profile-logout{width:100%;margin-top:12px;display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:12px 14px;border:none;border-radius:16px;background:linear-gradient(135deg,#ef4444,#dc2626);color:#fff;font-weight:800;box-shadow:0 12px 24px rgba(220,38,38,.22);}"+
				"#dashboard{padding:0;background:transparent !important;}"+
				"#dashboard .dashboard-shell{display:flex;flex-direction:column;gap:22px;}"+
				"#dashboard .dashboard-hero{position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(320px,.7fr);gap:20px;padding:28px;border-radius:34px;background:radial-gradient(circle at top left,rgba(255,255,255,.24),transparent 34%),linear-gradient(135deg,#0f172a 0%,#102844 38%,#14496a 100%);box-shadow:0 24px 70px rgba(15,23,42,.28);}"+
				"#dashboard .dashboard-hero:before{content:'';position:absolute;inset:auto -120px -120px auto;width:280px;height:280px;border-radius:50%;background:radial-gradient(circle,rgba(92,225,230,.32),transparent 70%);}"+
				"#dashboard .dashboard-hero-copy,#dashboard .dashboard-hero-side{position:relative;z-index:1;}"+
				"#dashboard .dashboard-eyebrow{display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,.12);color:#b8d8f1;font-size:12px;letter-spacing:.12em;text-transform:uppercase;}"+
				"#dashboard .dashboard-title{margin:18px 0 10px;font-size:42px;line-height:1.15;font-weight:900;color:#fff;}"+
				"#dashboard .dashboard-lead{margin:0;max-width:760px;color:#d7e9f5;font-size:16px;line-height:2;}"+
				"#dashboard .dashboard-chip-row{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px;}"+
				"#dashboard .dashboard-chip{display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.12);color:#eef9ff;}"+
				"#dashboard .dashboard-hero-side{display:flex;align-items:stretch;justify-content:flex-end;}"+
				"#dashboard .dashboard-spotlight-card{width:100%;padding:18px;border-radius:28px;background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.06));border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 rgba(255,255,255,.08);}"+
				"#dashboard .dashboard-spotlight-head{font-size:14px;color:#d2e9f8;margin-bottom:12px;}"+
				"#dashboard .dashboard-spotlight-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;}"+
				"#dashboard .dashboard-spotlight-item{padding:14px;border-radius:20px;background:rgba(6,19,34,.36);border:1px solid rgba(255,255,255,.08);}"+
				"#dashboard .dashboard-spotlight-item span{display:block;color:#8fb4cb;font-size:12px;margin-bottom:8px;}"+
				"#dashboard .dashboard-spotlight-item strong{display:block;color:#fff;font-size:18px;font-weight:800;line-height:1.5;}"+
				"#dashboard .dashboard-spotlight-item small{display:block;color:#c7dcea;font-size:12px;margin-top:4px;}"+
				"#dashboard .dashboard-metrics-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;}"+
				"#dashboard .dashboard-metric-card{position:relative;overflow:hidden;padding:24px;border-radius:28px;min-height:180px;box-shadow:0 18px 42px rgba(15,23,42,.16);}"+
				"#dashboard .dashboard-metric-card:before{content:'';position:absolute;inset:auto -40px -40px auto;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.16);}"+
				"#dashboard .dashboard-metric-primary{background:linear-gradient(135deg,#f97316,#fb7185);}"+
				"#dashboard .dashboard-metric-secondary{background:linear-gradient(135deg,#0891b2,#2563eb);}"+
				"#dashboard .dashboard-metric-accent{background:linear-gradient(135deg,#10b981,#0f766e);}"+
				"#dashboard .dashboard-metric-head{position:relative;z-index:1;color:rgba(255,255,255,.86);font-size:15px;}"+
				"#dashboard .dashboard-metric-value{position:relative;z-index:1;margin-top:22px;color:#fff;font-size:56px;font-weight:900;line-height:1;}"+
				"#dashboard .dashboard-metric-foot{position:relative;z-index:1;margin-top:20px;color:rgba(255,255,255,.82);font-size:14px;line-height:1.9;}"+
				"#dashboard .dashboard-main-grid{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(360px,.88fr);gap:20px;}"+
				"#dashboard .dashboard-panel{padding:22px;border-radius:30px;background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(240,246,255,.9));box-shadow:0 20px 50px rgba(15,23,42,.12);}"+
				"#dashboard .dashboard-panel-head{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:16px;}"+
				"#dashboard .dashboard-panel-head h3{margin:0;color:#163252;font-size:24px;font-weight:900;}"+
				"#dashboard .dashboard-panel-head p{margin:0;color:#7287a1;font-size:13px;}"+
				"#dashboard .dashboard-status-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;}"+
				"#dashboard .dashboard-mini-card{padding:18px 20px;border-radius:24px;background:linear-gradient(180deg,#ffffff,#eef5ff);box-shadow:0 10px 26px rgba(15,23,42,.08);border:1px solid rgba(148,163,184,.14);}"+
				"#dashboard .dashboard-mini-card strong{display:block;font-size:18px;color:#173255;margin-bottom:10px;font-weight:900;}"+
				"#dashboard .dashboard-mini-card span{display:block;color:#697f9c;line-height:2;font-size:14px;}"+
				"#dashboard .dashboard-status-on{color:#14823b;font-weight:800;}"+
				"#dashboard .dashboard-status-off{color:#c62828;font-weight:800;}"+
				"#dashboard .dashboard-status-warn{color:#b36b00;font-weight:800;}"+
				"#dashboard .dashboard-activity-list{position:relative;padding-inline-start:18px;}"+
				"#dashboard .dashboard-activity-list:before{content:'';position:absolute;top:6px;bottom:6px;right:6px;width:2px;background:linear-gradient(180deg,#c7dbf3,#e7eef8);}"+
				"#dashboard .dashboard-activity-row{position:relative;padding:16px 18px 16px 16px;border-radius:22px;background:rgba(244,248,255,.96);box-shadow:0 10px 26px rgba(15,23,42,.08);margin-bottom:12px;margin-right:14px;}"+
				"#dashboard .dashboard-activity-row:before{content:'';position:absolute;right:-18px;top:22px;width:12px;height:12px;border-radius:50%;background:linear-gradient(135deg,#0ea5e9,#22c55e);box-shadow:0 0 0 4px #f4f8ff;}"+
				"#dashboard .dashboard-activity-row strong{display:block;color:#173255;font-size:16px;margin-bottom:6px;font-weight:900;}"+
				"#dashboard .dashboard-activity-row span{display:block;color:#6e819c;font-size:13px;line-height:1.9;}"+
				"@media (max-width: 1100px){#dashboard .dashboard-hero{grid-template-columns:1fr;}#dashboard .dashboard-main-grid{grid-template-columns:1fr;}#dashboard .dashboard-metrics-grid{grid-template-columns:repeat(2,minmax(0,1fr));}}"+
				"@media (max-width: 720px){.cp-topbar{flex-direction:column;align-items:stretch;}.cp-topbar-user{justify-content:stretch;}.cp-profile-toggle{width:100%;justify-content:space-between;}.cp-profile-menu{left:auto;right:0;width:100%;min-width:0;}#dashboard .dashboard-title{font-size:30px;}#dashboard .dashboard-spotlight-grid,#dashboard .dashboard-status-grid,#dashboard .dashboard-metrics-grid{grid-template-columns:1fr;}#dashboard .dashboard-metric-value{font-size:42px;}#dashboard .dashboard-panel,#dashboard .dashboard-hero{padding:18px;border-radius:24px;}}"+
				"</style>"
			);
		}
		function dashboardStateText(stateValue, onText, offText){
			return stateValue ? '<span class=\"dashboard-status-on\">' + onText + '</span>' : '<span class=\"dashboard-status-off\">' + offText + '</span>';
		}
		function dashboardFinishState(status){
			if(status.finishWarning === 'expired'){
				return '<span class="dashboard-status-off">منتهي</span>';
			}
			if(status.finishWarning === 'soon'){
				return '<span class="dashboard-status-warn">قريب الانتهاء خلال ' + Math.max(0, Number(status.finishDays || 0)) + ' يوم</span>';
			}
			return '<span class="dashboard-status-on">ساري</span>';
		}
		function dashboardFormatStateLabel(status){
			if(status.finishWarning === 'expired'){
				return 'منتهي';
			}
			if(status.finishWarning === 'soon'){
				return 'قريب الانتهاء';
			}
			return 'ساري';
		}
		function renderDashboardStatusCards(data){
			var box = $('#dashboardStatusGrid');
			if(!box.length){
				return;
			}
			var stats = data.stats || {};
			var status = data.status || {};
			var cards = [
				{ title: 'حالة النظام', text: 'الحائط: ' + dashboardStateText(status.wallFixed, 'مثبت', 'غير مثبت') + '<br>العضويات: ' + dashboardStateText(status.usersFixed, 'مثبتة', 'غير مثبتة') },
				{ title: 'ميزات الواجهة', text: 'إعادة الاتصال: ' + dashboardStateText(status.reconnect, 'مفعلة', 'غير مفعلة') + '<br>تعليقات الجدار: ' + dashboardStateText(status.comments, 'مفعلة', 'غير مفعلة') + '<br>البنر: ' + dashboardStateText(status.banner, 'مفعل', 'غير مفعل') },
				{ title: 'إعدادات عامة', text: 'عدد الغرف: <b>' + Number(stats.rooms || 0) + '</b><br>عدد الدومينات: <b>' + Number(stats.hosts || 0) + '</b><br>حد التكرار: <b>' + Number(status.maxRep || 0) + '</b>' },
				{ title: 'المحتوى والإدارة', text: 'المحظورون: <b>' + Number(stats.bans || 0) + '</b><br>الهدايا: <b>' + Number(stats.gifts || 0) + '</b><br>رسائل الترحيب: <b>' + Number(stats.welcomeMsgs || 0) + '</b><br>الرسائل اليومية: <b>' + Number(stats.dailyMsgs || 0) + '</b>' },
				{ title: 'الراديو والاشتراك', text: 'الراديو: <b>' + (status.radio || 'غير محدد') + '</b><br>انتهاء الاشتراك: <b>' + (status.finish ? moment(status.finish).format('YYYY-MM-DD') : '-') + '</b><br>الحالة: ' + dashboardFinishState(status) },
				{ title: 'النسخ الاحتياطي', text: 'الحالة: ' + dashboardStateText(status.backupExists, 'موجودة', 'غير موجودة') + '<br>آخر تحديث: <b>' + (status.backupUpdatedAt ? moment(Number(status.backupUpdatedAt)).format('YYYY-MM-DD HH:mm') : '-') + '</b>' },
				{ title: 'الكاش الداخلي', text: 'Render Cache: <b>' + Number(status.cacheRenderItems || 0) + '</b><br>HTML Cache: <b>' + Number(status.cacheHtmlItems || 0) + '</b><br>آخر بناء: <b>' + (status.cacheLastWarmupAt ? moment(Number(status.cacheLastWarmupAt)).format('YYYY-MM-DD HH:mm') : '-') + '</b><br>آخر مسح: <b>' + (status.cacheLastPurgeAt ? moment(Number(status.cacheLastPurgeAt)).format('YYYY-MM-DD HH:mm') : '-') + '</b>' }
			];
			box.empty();
			$.each(cards, function(_, card){
				var item = $('<div class="dashboard-mini-card"></div>');
				item.append('<strong>' + card.title + '</strong>');
				item.append('<span>' + card.text + '</span>');
				box.append(item);
			});
			$('#dashboardFinishStateText').text(dashboardFormatStateLabel(status));
			$('#dashboardFinishDate').text(status.finish ? moment(status.finish).format('YYYY-MM-DD') : '-');
			$('#dashboardBackupState').text(status.backupExists ? 'موجودة' : 'غير موجودة');
			$('#dashboardBackupTime').text(status.backupUpdatedAt ? moment(Number(status.backupUpdatedAt)).format('YYYY-MM-DD HH:mm') : '-');
			$('#dashboardCacheWarmupTime').text(status.cacheLastWarmupAt ? moment(Number(status.cacheLastWarmupAt)).format('HH:mm') : '-');
			$('#dashboardCachePurgeTime').text(status.cacheLastPurgeAt ? moment(Number(status.cacheLastPurgeAt)).format('HH:mm') : '-');
		}
		function renderDashboardActivity(actions){
			var box = $('#dashboardActivityList');
			if(!box.length){
				return;
			}
			box.empty();
			if(!$.isArray(actions) || !actions.length){
				box.html('<div class="dashboard-activity-row"><strong>لا توجد نشاطات بعد</strong><span>سيظهر هنا آخر ما تم تنفيذه داخل لوحة التحكم.</span></div>');
				return;
			}
			$.each(actions, function(_, item){
				var row = $('<div class="dashboard-activity-row"></div>');
				var title = String(item.state || 'نشاط إداري');
				var metaParts = [];
				if(item.topic){
					metaParts.push('بواسطة: ' + item.topic);
				}
				if(item.topic1 && item.topic1 !== item.topic){
					metaParts.push('تفصيل: ' + item.topic1);
				}
				if(item.room){
					metaParts.push('القسم: ' + item.room);
				}
				if(item.time){
					metaParts.push('الوقت: ' + moment(Number(item.time)).format('YYYY-MM-DD HH:mm'));
				}
				row.append('<strong>' + title + '</strong>');
				row.append('<span>' + metaParts.join(' | ') + '</span>');
				box.append(row);
			});
		}
		function dashboardTab(){
			ensureDashboardStyle();
			bindCpProfileMenu();
			loadCpProfile();
			$.get('cp.nd?cmd=dashboardfull&token='+token+'&rnd='+Date.now(), function(d){
				var jq = JSON.parse(d || '{}');
				if(jq.err){
					showCpAccessDenied('#dashboard');
					return;
				}
				updateDashboardStatsView(jq.stats || jq);
				renderDashboardStatusCards(jq);
				renderDashboardActivity(jq.recentActions || []);
			}).fail(function(){
				showCpAccessDenied('#dashboard');
			});
		}
		
			function SatrtCP(e){
			dashboardTab();
			$.get('cp.nd?cmd=IsStart&token='+token,function(d){
				var jq = JSON.parse(d);
				applyHostingSectionsNav(jq.sections || {});
				if(!(jq && jq.msg)){
					$('#host').css('display','none');
					$('#botp').css('display','none');
				}
			});
			
				$.get('cp.nd?cmd=IsStarta&token='+token,function(d){
				var jq = JSON.parse(d);
				if(jq.msg){
				$('#siteweb').css('display','block');
				}else{
				$('#siteweb').css('display','none');				
				};
			});		
			
			$.get('cp.nd?cmd=IsStartap&token='+token,function(d){
				var jq = JSON.parse(d);
				if(jq.msg){
				$('#sitepow').css('display','block');
				}else{
				$('#sitepow').css('display','none');				
				};
			});
			$.get('cp.nd?cmd=IsStartEvaluationPoints&token='+token,function(d){
				var jq = JSON.parse(d);
				$('#evaluationpointsnav').css('display', jq && jq.msg ? 'block' : 'none');
			});
		}
		
		SatrtCP();
		
		function createTable(headers,options){
			var h=$('<table class="tablesorter cp-datatable"></table>');
			h.append('<thead><tr></tr></thead>');
			h.append('<tbody></tbody>');
			$.each(headers,function(i,e){
				h.find('thead').find('tr').append("<th class=' border corner'  >"+e+"</th>");
			});
			h.tablesorter();
			h.data('cpDtOptions',options || {});

			return h;
		}
		function resetAdminTables(scope){
			var root = $(scope || document);
			root.find('.cp-dt-wrap').each(function(){
				var wrap = $(this);
				var table = wrap.find('table').first();
				if(table.length){
					wrap.before(table);
				}
				wrap.remove();
			});
			root.find('table').each(function(){
				$(this).removeData('cpDtState');
			});
		}
		function initAdminDataTable(table,options){
			var t = $(table);
			if(!t.length || t.closest('.cp-dt-wrap').length || t.closest('td').length){
				return t;
			}
			var cfg = $.extend({
				pageSize: 25,
				searchInput: null,
				placeholder: 'بحث داخل الجدول'
			}, t.data('cpDtOptions') || {}, options || {});
			var wrap = $('<div class="cp-dt-wrap"></div>');
			var toolbar = $('<div class="cp-dt-toolbar"></div>');
			var tools = $('<div class="cp-dt-tools"></div>');
			var searchBox = $('<div class="cp-dt-search-box"></div>');
			var tableScroll = $('<div class="cp-dt-table-scroll"></div>');
			var footer = $('<div class="cp-dt-footer"></div>');
			var info = $('<div class="cp-dt-info"></div>');
			var pager = $('<div class="cp-dt-pager"></div>');
			var lengthBox = $('<label class="cp-dt-length"><span>عدد الصفوف</span><select><option value="10">10</option><option value="25">25</option><option value="50">50</option><option value="100">100</option></select></label>');
			var searchInput = cfg.searchInput ? $(cfg.searchInput) : $('<input type="text" class="cp-dt-search" placeholder="'+cfg.placeholder+'">');
			var searchIcon = $('<span class="cp-dt-search-icon fa fa-search"></span>');
			var prevBtn = $('<button type="button" class="btn btn-default cp-dt-btn">السابق</button>');
			var pageLabel = $('<span class="cp-dt-page-label"></span>');
			var nextBtn = $('<button type="button" class="btn btn-default cp-dt-btn">التالي</button>');
			t.before(wrap);
			wrap.append(toolbar).append(tableScroll).append(footer);
			tableScroll.append(t);
			toolbar.append(tools);
			searchInput.detach().addClass('cp-dt-search');
			searchBox.append(searchIcon).append(searchInput);
			tools.append(searchBox);
			tools.append(lengthBox);
			footer.append(info).append(pager);
			pager.append(prevBtn).append(pageLabel).append(nextBtn);
			lengthBox.find('select').val(String(cfg.pageSize));
			var state = {
				page: 1,
				pageSize: parseInt(lengthBox.find('select').val(),10) || 25,
				wrap: wrap,
				info: info,
				prevBtn: prevBtn,
				nextBtn: nextBtn,
				pageLabel: pageLabel,
				searchInput: searchInput,
				lengthSelect: lengthBox.find('select')
			};
			t.data('cpDtState',state);
			searchInput.off('.cpdt').on('input.cpdt change.cpdt',function(){
				state.page = 1;
				renderAdminDataTable(t);
			});
			state.lengthSelect.off('.cpdt').on('change.cpdt',function(){
				state.pageSize = parseInt($(this).val(),10) || 25;
				state.page = 1;
				renderAdminDataTable(t);
			});
			prevBtn.off('.cpdt').on('click.cpdt',function(){
				if(state.page > 1){
					state.page -= 1;
					renderAdminDataTable(t);
				}
			});
			nextBtn.off('.cpdt').on('click.cpdt',function(){
				state.page += 1;
				renderAdminDataTable(t);
			});
			t.find('thead th').off('.cpdt').on('click.cpdt',function(){
				setTimeout(function(){
					renderAdminDataTable(t);
				},20);
			});
			return t;
		}
		function renderAdminDataTable(table){
			var t = $(table);
			var state = t.data('cpDtState');
			if(!state){
				return;
			}
			var rows = t.find('tbody').first().children('tr');
			var query = $.trim((state.searchInput && state.searchInput.val ? state.searchInput.val() : '') || '').toLowerCase();
			var matched = [];
			rows.each(function(){
				var row = $(this);
				var text = row.text().replace(/\s+/g,' ').toLowerCase();
				if(!query || text.indexOf(query) !== -1){
					matched.push(this);
				}
			});
			var total = matched.length;
			var totalPages = total ? Math.ceil(total / state.pageSize) : 1;
			if(state.page > totalPages){
				state.page = totalPages;
			}
			if(state.page < 1){
				state.page = 1;
			}
			var start = (state.page - 1) * state.pageSize;
			var end = start + state.pageSize;
			rows.hide();
			$(matched.slice(start,end)).show();
			state.info.text('إجمالي ' + total + ' | الصفحة ' + state.page + ' من ' + totalPages);
			state.pageLabel.text(state.page + ' / ' + totalPages);
			state.prevBtn.prop('disabled', state.page <= 1);
			state.nextBtn.prop('disabled', state.page >= totalPages || total === 0);
		}
		function refreshAdminDataTable(table,options){
			var t = $(table);
			if(!t.length){
				return t;
			}
			var state = t.data('cpDtState');
			if(!state){
				initAdminDataTable(t,options);
			}else if(options){
				$.extend(state,options);
			}
			setTimeout(function(){
				renderAdminDataTable(t);
			},20);
			return t;
		}
		function initStaticAdminTables(scope){
			$(scope || document).find('table').each(function(){
				var table = $(this);
				if(table.closest('td').length || table.hasClass('tablesorter') || table.closest('.cp-dt-wrap').length){
					return;
				}
				if(!table.find('thead').length){
					var firstRow = table.find('tr').first();
					if(firstRow.length){
						table.prepend($('<thead></thead>').append(firstRow));
					}
				}
				if(!table.find('tbody').length){
					var bodyRows = table.children('tr');
					if(bodyRows.length){
						table.append($('<tbody></tbody>').append(bodyRows));
					}
				}
				table.addClass('cp-static-datatable');
				if($.fn.tablesorter){
					table.tablesorter();
				}
				refreshAdminDataTable(table,{pageSize:10});
			});
		}
		function tableAdd(table,values,id,vsf){
			var t=$(table);
			var tr=$('<tr id="'+(id||``)+'"></tr>');
			$.each(values,function(i,e){
				if(i==values.length-1){

					tr.append("<td>"+(e+'') +"</td>");
					vsf?tr.append("<td>"+(vsf+'') +"</td>"):'';
				}else{
					tr.append("<td>"+(e+'').split("<").join("&#x3C;")+"</td>");
				}
			})
			t.find('tbody').not('.rrrr').append(tr);

		}		
		
		function tableAddhtm(table,values,id,vsf){
			var t=$(table);
			var tr=$('<tr id="'+(id||``)+'"></tr>');
			$.each(values,function(i,e){
				if(i==values.length-1){

					tr.append("<td>"+(e+'') +"</td>");
					vsf?tr.append("<td>"+(vsf+'') +"</td>"):'';
				}else{
					tr.append("<td>"+(e+'')+"</td>");
				}
			})
			t.find('tbody').not('.rrrr').append(tr);

		}
		Number.prototype.time=function(){
			var t=this; 
			var d=0;
			var h=0;
			var m=0;
			var s=0;
			var ret='' 
			d= parseInt(t/(1000*60*60*24));
			t=t-parseInt((1000*60*60*24)*d);
			h= parseInt(t/(1000*60*60));
			t=t-parseInt((1000*60*60)*h);
			m= parseInt(t/(1000*60)); 
			t=t-parseInt((1000*60)*m);
			s=parseInt(t/1000);
			if(d>9){ret += d+':';}else{ret+='0'+d+':';}
			if(h>9){ret += h+':';}else{ret+='0'+h+':';}
			if(m>9){ret += m+':';}else{ret+='0'+m+':';} 
			if(s>9){ret += s;}else{ret+='0'+s;} 
			return ret; 
		}
		if (!Array.prototype.findone) {
			Array.prototype.findone = function(fun/*, thisArg*/) {
				'use strict';

				if (this === void 0 || this === null) {
					throw new TypeError();
				}
				var funn=fun;
				var t = Object(this);
				var len = t.length >>> 0;
				if (typeof fun !== 'function') {
					funn=function(i,e){
						var k=   Object.keys(fun);
						var isok=0;
						k.forEach(function(ee,ii){
							if(funn[ee]==e[ee]){isok+=1;}
						}); return isok==k.length;
					} 
				}
				var thisArg = arguments.length >= 2 ? arguments[1] : void 0;
				for (var i = 0; i < len; i++) {
					if (i in t) {
						var val = t[i];
						if (funn.call(thisArg, val, i, t))return val ;
					}
				}
				return null;
			};
		}
		(function ($) {
			$.fn.popTitle = function (html) {
				var popclose = this.parent().parent().find('.phide').detach();
				this.parent().parent().find('.pophead').html(html).prepend(popclose);
				return this;
			}
			$.fn.pop = function (options) { 
				// This is the easiest way to have default options.

				if (this.hasClass('pop')) { ; return this.find('.popbody').children(0).pop(options) }

				switch (options) {
					case 'show':
						if (this.parent().hasClass('popbody') == false) { this.pop(); }
						$('.pop').css('z-index', 2000);
						$('.pop-overlay').css('z-index', 1999).hide();
						this.parent().parent().css('z-index', 2001)
						this.parent().parent().siblings('.pop-overlay').show();
						this.parent().parent().css('display', '');
						$(window).trigger('resize');

						return this;
						break;
					case 'hide':
						this.parent().parent().css('display', 'none');
						this.parent().parent().siblings('.pop-overlay').hide();
						return this;
						break;
						return this;
					case 'remove':
						this.parent().parent().siblings('.pop-overlay').remove();
						this.parent().parent().remove();
						return this;
						break;
				}
				var settings = $.extend({
					// These are the defaults.
					width: '50%', height: '50%', top: '50%', left: '50%',
					title: "",
					close: 'hide',
					bg: $(document.body).css('background-color'),
					center: true,
					position: 'fixed'
				}, options);

				var overlay = $('<div class="pop-overlay" style="display:none;"></div>');
				var popup = $('<div class="pop corner" style="border:1px solid lightgrey;display:none;max-width:95%;z-index:2000;"></div>')
				.css({
					"background-color": settings.bg,
					"width": settings.width,
					"height": settings.height,
					"position": settings.position,
					"top": settings.top,
					"left": settings.left,
					"transform": settings.center ? 'translate(-50%, -50%)' : 'none'
				});
				var pophead = $('<div class="pophead dots corner bg-primary" style="padding:2px;width:100%!important;"></div>').first();
				var popbody = $('<div style="margin-top:-5px;" class="popbody"></div>');
				popbody.append(this);
				pophead.html(settings.title);
				pophead.prepend('<span onclick="$(this).pop(\'' + settings.close + '\')" class="phide pull-right clickable border label label-danger"><i class="fa fa-times"></i></span>')
				popup.on('resize', function () { popbody.css('height', popup.height() - pophead.outerHeight(true) + 'px'); });
				overlay.on('click', function(){
					if(settings.close === 'remove'){
						popbody.children(0).pop('remove');
					}else{
						popbody.children(0).pop('hide');
					}
				});
				popup.append(pophead);
				popup.append(popbody);
				$(document.body).append(overlay).append(popup);
				// Greenify the collection based on the settings variable.
				return this;
			};}( jQuery ));
		function loginpop(id,rep,docu,lGe){
			var lg=loginsarr.findone(function(e){return e.idreg==id;})
			if(lg!=null){
				if(lpop==''){lpop=$('#lpop').html();$('#lpop').remove();}
				var ht=$(lpop) ;
				$('.isnametopoc').html(lg.topic);
				ht.find('.del').off().click(function(){
					$.get('cp.nd?id='+id+'&cmd=dellogin&token='+token,function(d){
						var data = JSON.parse(d)
							alert(data.msg);
							logins();
					});
				});
				ht.find('.usersetpower').off().click(function(){
					set_power(lg.idreg,ht.find('.powerbox').val(),ht.find('.powerdays').val());
				});
				ht.find('.powerbox option[value="'+lg.power+'"]').prop('selected',true);
				ht.find('.userlikes').val(rep);
				ht.find('.usersetlikes').off().click(function(){
					$.get('cp.nd?id='+id+'&cmd=likes&token='+token + '&rep='+ht.find('.userlikes').val(),function(d){
						var data = JSON.parse(d) 
						alert(data.msg)
					});
				});
				if(docu){
					ht.find('.documentationc').attr('checked',true);
					ht.find('span.s1').html('عضوية موثقة<input class="documentationc" type="checkbox" checked>').css('color','green');
				}
				if(lGe != false){
					ht.find('.loginG').attr('checked',true);
					ht.find('span.s2').css('color','green');
				}
				ht.find('.usersetpwd').off().click(function(){
					$.get('cp.nd?id='+id+'&cmd=pwd&token='+token + '&pwd='+ht.find('.userpwd').val(),
											function(d){
						var data = JSON.parse(d) 
						alert(data.msg)
					});
				});
				ht.find('.documentation').off().click(function(){
					var aaaa = 'cp.nd?id='+id+'&cmd=documentation&token='+token +'&documentation='+JSON.stringify({documentation:ht.find('.documentationc').is(":checked"),loginG:ht.find('.loginG').is(":checked")});
					$.get(aaaa,
											function(d){
						var data = JSON.parse(d) 
						alert(data.msg)
					});
				});
				ht.pop({width:'360px',height:'80%',close:'remove',title:lg.t,center:true} ).pop('show');
			}
		}
		function powerchange(){
			var k=$('.selbox').val();
			var power=null;
			for(var i=0;i<powersarr.length;i++){
				if(powersarr[i].name==k){
					power=powersarr[i];
					break;
				}
			}
			if(power!=null){
				var names=
								[
									['rank','الترتيب'],
									['name','إسم المجموعه'],
									['ico','الإيقونه'],
									['auto_enabled','تمنح للترقية الآلية'],
									['auto_points','نقاط الترقية الآلية'],
									['kick','الطرد'],
									['delbc','حذف الحائط'],
									['alert','التنبيهات'],
									['mynick','تغير النك'],
									['unick','تغير النكات'],
									['ban','الباند'],
									['publicmsg','الإعلانات'],
									['forcepm','فتح الخاص'],
									['loveu','نقل من الغرفة'], 
									['roomowner','إداره الغرف'],
									['createroom','انشاء الغرف'],
									['rooms','اقصى حد للغرف الثابته'],
									['edituser','إداره العضويات'],
									['meiut','إسكات العضو'], 
									['ulike','تعديل لايكات العضو'], 
									['flter','الفلتر'], 
									['subs','الاشتراكات'], 
									['shrt','الاختصارات'], 
									['msgs','رسائل الدردشة'],
									['bootedit','فلتر المراقبة'],
									['brbbot','إدارة البوتات'],
									['micprovideredit','تحديد مزود المايكات'],
									['hostcleanup','صيانة الإضافات'],
									['hostcontrols','مفاتيح الإضافات'],
									['hostsettings','روابط ونسخ الإضافات'],
									['hostdomains','دومينات وقواعد البيانات'],
									['evaluationpoints','احتساب النقاط'],
									['setpower','تعديل الصلاحيات'], 
									['upgrades','الهدايا'],
									['history','كشف النكات'],
									['cp','لوحه التحكم'],
									['grupes','الغرف الممتلئة و المغلقة'],
									['delpic','حذف صورة العضو'],
									['delmsg','حذف الرسائل العامة'],
									['stealth','مخفي'],
									['owner','إداره الموقع'],
									['uploadgif','رفع صور متحركة (GIF)'],
									['gradientname','اسم متدرج لامع'],
									['custombg','تغيير الخلفية الشخصية'],
									['chattem','ثيم فقاعات الدردشة'],
									['frame','استخدام إطار للصورة'],
									['banner','استخدام بنر للبروفايل'],
									['gifticon','إهداء أيقونات'],
									['profile_viewers','معرفة من زار الملف الشخصي']
								];
				var ht=$("<div class='json' style='width:260px;'></div>");
				ht.append(jsonhtml(power,names,powers_save))
				$('#powers .json').remove();
				$('#powers').append(ht);  
				$('#powers .delp').off().click(function(){powers_delete(power);});
			}
		}
		function jsonhtml(j,names,onsave){
			j = {
				"rank":j.rank,
				"name":j.name,
				"ico":j.ico,
				"auto_enabled":Boolean(j.auto_enabled || j.auto_promote),
				"auto_points":parseInt(j.auto_points,10) || 0,
				"kick":j.kick,
				"publicmsg":j.publicmsg,
				"rooms":j.rooms,
				"upgrades":j.upgrades,
				"delbc":Boolean(j.delbc),
				"alert":Boolean(j.alert),
				"mynick":Boolean(j.mynick),
				"unick":Boolean(j.unick),
				"ban":Boolean(j.ban),
				"forcepm":Boolean(j.forcepm),
				"roomowner":Boolean(j.roomowner),
				"createroom":Boolean(j.createroom),
				"edituser":Boolean(j.edituser),
				"setpower":Boolean(j.setpower),
				"history":Boolean(j.history),
				"cp":Boolean(j.cp),
				"stealth":Boolean(j.stealth),
				"owner":Boolean(j.owner),
				"msgs":Boolean(j.msgs),
				"bootedit":Boolean(j.bootedit),
				"brbbot":Boolean(j.brbbot),
				"micprovideredit":Boolean(j.micprovideredit),
				"hostcleanup":Boolean(j.hostcleanup),
				"hostcontrols":Boolean(j.hostcontrols),
				"hostsettings":Boolean(j.hostsettings),
				"hostdomains":Boolean(j.hostdomains),
				"evaluationpoints":Boolean(j.evaluationpoints),
				"shrt":Boolean(j.shrt),
				"subs":Boolean(j.subs),
				"flter":Boolean(j.flter),
				"ulike":Boolean(j.ulike),
				"grupes":Boolean(j.grupes),
				"delmsg":Boolean(j.delmsg),
				"delpic":Boolean(j.delpic),
				"meiut":Boolean(j.meiut),
				"loveu":Boolean(j.loveu),
				"uploadgif":Boolean(j.uploadgif),
				"gradientname":Boolean(j.gradientname),
				"custombg":Boolean(j.custombg),
				"chattem":Boolean(j.chattem),
				"frame":Boolean(j.frame),
				"banner":Boolean(j.banner),
				"gifticon":Boolean(j.gifticon),
				"profile_viewers":Boolean(j.profile_viewers)
			}

			var html=$('<div style="width:100%;height:100%;padding:5px;" class="break"></div>');
			var okeys=Object.keys(j);
			$.each(okeys,function(i,key){
				//         
				var name=null; 
				if (names!=null){$.each(names,function(i,e){

					if(e[0]==key){name=e[1]}else 
						okeys.splice(okeys.indexOf(e[0]),1);okeys.splice(i,0,e[0]);
				})}
				if(name==null){return;}
				switch ( typeof j[key]){
					case "string":
						html.append('<label class="label label-primary">'+name+'</label>')
						html.append('<input type="text" name="'+key+'" class="corner" value="'+j[key]+'"></br>')
						break;
					case "boolean":
						html.append('<label class="label label-primary">'+name+'</label>');
						var checked=''; if (j[key]){checked='checked'}
						html.append('<label>تفعيل<input name="'+key+'" type="checkbox" class="corner" '+checked+'></label></br>')
						break;
					case "number":
						html.append('<label class="label label-primary">'+name+'</label>')
						html.append('<input name="'+key+'" type="number" style="width:60px;" class="corner" value="'+j[key]+'"></br>')
						break;
				}
			});  
			html.append('<button class="btn btn-primary fr fa fa-edit">حفظ</button>');
			html.find('button').click(function(){onsave(htmljson(html))});
			return html;
		}
		function htmljson(html){
			html=$(html);
			var json={};
			$.each(html.find('input'),function(i,e){
				switch ($(e).attr('type')){
					case "text":
						json[$(e).attr('name')]=$(e).val();
						break;
					case "checkbox":
						json[$(e).attr('name')]=$(e).prop('checked');
						break;
					case "number":
						json[$(e).attr('name')]= parseInt( $(e).val(),10);
						break;
				}
			});
			return json;
		}
		
 function sendpic() {
	var e = $("<input  accept='image/*' type='file' style='display:none;'/>").first();

	e.trigger('click');


	var xx;

	$(e).on('change', function() {

		$('.spicbot').attr('src', '/imgs/ajax-loader.gif');
		 var formData = new FormData();
		formData.append('photo', $(e).prop('files')[0]);
		xx = $.ajax({
			xhr: function() {
				var xhr = new window.XMLHttpRequest();
				//Upload progress
				xhr.upload.addEventListener("progress", function(evt) {
					if (evt.lengthComputable) {
						var percentComplete = evt.loaded / evt.total;
						//Do something with upload progress
						// $(e).children('p').html( + "%");

					}
				}, false);

				return xhr;
			},
			timeout: 0,
			url: '/pic?secid=u&fn=' + $(e).val().split('.').pop(),
			type: 'POST',
			data: formData,
			datatype: "json",
			cache: false,
			processData: false,
			contentType: false,
			success: function(data) {
				$('.spicbot').attr('src', data);
			},
			error: function() { $('.spicbot').attr('src', '');
				alert('فشل إرسال الصوره تأكد ان حجم الصوره مناسب'); }
		});





	});
}

		function sendfile(id,onsend) {
			var e = $("<input  accept='image/*' type='file' style='display:none;'/>").first();
			e.trigger('click');
			var xx;
			$(e).on('change', function () {
				var sp = $("<div class='mm msg ' style='width:200px;'><a class='fn '></a><button style='color:red;border:1px solid red;min-width:40px;' class=' cancl'>X</button></div>")
				sp.insertAfter($(id));  
				$(sp).find(".cancl").click(function () { $(sp).remove(); xx.abort(); });
				var ty = $(e).prop('files')[0].type.split('/')[0]

				var formData = new FormData();
				formData.append('photo',  $(e).prop('files')[0])
				xx = $.ajax({
					xhr: function () {
						var xhr = new window.XMLHttpRequest();
						xhr.upload.addEventListener("progress", function (evt) {
							if (evt.lengthComputable) { 
								var percentComplete = evt.loaded / evt.total;
								//            $(sp.find(".fn")).text("%" + parseInt(percentComplete * 100) + " | " + $(e).children('input').val().split("\\").pop());
							}
						}, false);
						return xhr;
					},
					timeout: 0,
					url: 'pic?cmd=roomsPic&f=pic&t='+ty+'&token='+token,
					//      url: 'pic?secid=room&fo=pic',
					type: 'POST',
					data:formData ,
					cache: false,
					processData: false,
					contentType: false,
					success: function (data) {
						pickedfile = data;  
						onsend(data);  
						$(e).remove();
						$(sp).remove();
					},
					error: function () {
						$(sp).remove();
					}
				}); 
			});
		}
		function sendfilea(id, onsend,folder){
			pickedfile = null;
			var e = $("<div></div>").first();
			e.append("<input type='file'  accept='image/*' style='display:none;'/>");
			e.children('input').trigger('click');

			var xx;
			$(e).children('input').on('change', function () {
				var sp = $("<div class='mm msg ' style='width:200px;'><a class='fn '></a><button style='color:red;border:1px solid red;min-width:40px;' class=' cancl'>X</button></div>")
				sp.insertAfter($(id)); 
				$(sp).find(".cancl").click(function () { $(sp).remove(); xx.abort(); });
				var formData = new FormData();
				var ty = $(e).children('input').prop('files')[0].type.split('/')[0];

				formData.append('photo', $(e).children('input').prop('files')[0]);
				xx = $.ajax({
					xhr: function () {
						var xhr = new window.XMLHttpRequest();
						xhr.upload.addEventListener("progress", function (evt) {
							if (evt.lengthComputable) {
								var percentComplete = evt.loaded / evt.total;
								$(sp.find(".fn")).text("%" + parseInt(percentComplete * 100) + " | " + $(e).children('input').val().split("\\").pop());
							}
						}, false);

						return xhr;
					},
					timeout: 0,

					url: '/upload?cmd=upload&f=up&t='+ty+'&token='+token+'&state='+folder,
					//        url: 'upload?fo='+folder,
					type: 'POST',
					data:formData,
					cache: false,
					processData: false,
					contentType: false,
					success: function (data) {
						var d = JSON.parse(data)
						if(d){
							if(d.error){
								$(sp).remove();
								alert(d.msg)
							}else{
								pickedfile = d.msg;  
								onsend(d.msg,folder); 
								$(e).remove();
								$(sp).remove();
							}
						}

					},
					error: function () { $(sp).remove(); }
				});
			});
		}


		function start(){
			$(window).on('resize',function(){
				$.each($('.pop'),function(i,e){
					$(e).find('.popbody').css('height',$(e).height()-$(e).find('.pophead').height()+'px');
				});
			});
			initStaticAdminTables(document);
		}
		
		
		 function isflag(data){
			 return "<img src='/flag/"+data.toLowerCase().replace('il','ps')+".png' style='width: 30px;margin: 5px;border: 1px solid darkgray;'> "+data+" ";
		 };
	function fps(){
			var url = 'cp.nd?cmd=fps&token='+token+'&q='+encodeURIComponent($('#fpsearch').val())
			$.get(url,function(d){
				var data= JSON.parse(d);
				if(data.err === true){
					$('#fps').text('لا تملك صلاحيات');return;
				}
				// <!-- if(d.r=='*'){d.r='';} -->
				if(d.isin=='*'){d.isin='';}
				resetAdminTables('#fps');
				$('#fps .tablesorter').remove();
				var h=createTable("الحاله,العضو,الزخرفه,الآي بي,الدوله,الجهاز,المصدر,الدعوه,الوقت,التوثيق".split(','),{searchInput:'#fpsearch',pageSize:25});
				var d=data[data.length-1];
				// <!-- data.splice(data.length-1,1);   -->
				d= new Date().getTime() ;
				$('#fps').append(h);
				$.each(data,function(i,e){
					var btn= !e.state.includes('زائر') ? "<a class='btn btn-success fa fa-check' onclick='checkuser(\""+e.username+"\")'></a>" : "" ;
					tableAddhtm(h,[e.state,e.topic,e.username,e.ip,isflag(e.code),e.device,e.isin ||'',e.isin||'',(new Date(d - e.time ).getTime() ).time(),btn]);
				});
				$('#fps .tablesorter').trigger("update").find('th').last().trigger('click') ;
				refreshAdminDataTable(h);
				// <!-- readyfps() -->
				$(".tablesorter").each(function(ii,tp){
					$(tp).find('tr').each(function(i,e){
						if(i/2==Math.ceil(i/2)){
							$(e).css('background-color','#fffafa');
						}else{
							$(e).css('background-color','#fafaff');
						}
					});
				});
			});
		}
		

		function actions(){
			$.get('cp.nd?cmd=actions&token='+token,function(d){
				var data=JSON.parse(d);
				if(data.err === true){
					$('#actions').text('لا تملك صلاحيات');return;
				}
				resetAdminTables('#actions');
				$('#actions .tablesorter').remove();
				var h=createTable(['الحاله','العضو','العضو الثاني','الغرفه','الاي بي','الوقت'],{pageSize:25});
				var d=data[data.length-1];
				// <!-- data.splice(data.length-1,1);   -->
				d = new Date().getTime() ;
				$('#actions').append(h);
				$.each(data,function(i,e){
					tableAdd(h,[e.state,e.topic,e.username,e.room,e.ip,(new Date(d - e.time ).getTime() ).time()]);
				});
				$('#actions .tablesorter').trigger("update").find('th').last().trigger('click');
				refreshAdminDataTable(h);
								// <!-- readyaction() -->

				$(".tablesorter").each(function(ii,tp){
					$(tp).find('tr').each(function(i,e){
						if(i/2==Math.ceil(i/2)){
							$(e).css('background-color','#fffafa');
						}else{
							$(e).css('background-color','#fafaff');
						}

					});
				});
			});
		}

		function checkuser(data){
		if(data){
							$.get('cp.nd?cmd=chkeduser&id='+data+'&token='+token,function(d){
									if(data.err === true){
					alert('لا تملك صلاحيات');return;
				}else{
								alert('تم توثيق العضو');;
				};
							});
			};
		};
	function readyaction(){
		var pageSize = 50;
		$(".hdnActivePages").val(1);
		var numberOfPages = $('#actions .tablesorter tbody tr').length / pageSize;
		numberOfPages = numberOfPages.toFixed();
		$(".nextpages").on('click', function () {
			$("#actions .tablesorter tbody tr:nth-child(-n+" + (($(".hdnActivePages").val() * pageSize) + pageSize) + ")").show();
			$("#actions .tablesorter tbody tr:nth-child(-n+" + $(".hdnActivePages").val() * pageSize + ")").hide();
			var currentPage = Number($(".hdnActivePages").val());
			$(".hdnActivePages").val(Number($(".hdnActivePages").val()) + 1);
			if ($(".hdnActivePages").val() != "1") {
				$(".prevpages").show();
			}
			if ($(".hdnActivePages").val() == numberOfPages) {
				$(".nextpages").hide();
			}
		});

		$(".prevpages").on('click', function () {
			var currentPage = Number($(".hdnActivePages").val());
			$(".hdnActivePages").val(currentPage - 1);
			$("#actions .tablesorter tbody tr").hide();
			$("#actions .tablesorter tbody tr:nth-child(-n+" + ($(".hdnActivePages").val() * pageSize) + ")").show();
			$("#actions .tablesorter tbody tr:nth-child(-n+" + (($(".hdnActivePages").val() * pageSize) - pageSize) + ")").hide();
			if ($(".hdnActivePages").val() == "1") {
				$(".prevpages").hide();
			} 
			if ($(".hdnActivePages").val() < numberOfPages) {
				$(".nextpages").show();
			} 
		});
  };   
  readyaction();
  
  
  function readylogins(){
		var pageSize = 50;
		$(".hdnActivePagesu").val(1);
		var numberOfPages = $('#logins .tablesorter tbody tr').length / pageSize;
		numberOfPages = numberOfPages.toFixed();
		$(".nextpagesu").on('click', function () {
			$("#logins .tablesorter tbody tr:nth-child(-n+" + (($(".hdnActivePagesu").val() * pageSize) + pageSize) + ")").show();
			$("#logins .tablesorter tbody tr:nth-child(-n+" + $(".hdnActivePagesu").val() * pageSize + ")").hide();
			var currentPage = Number($(".hdnActivePagesu").val());
			$(".hdnActivePagesu").val(Number($(".hdnActivePagesu").val()) + 1);
			if ($(".hdnActivePagesu").val() != "1") {
				$(".prevpagesu").show();
			}
			if ($(".hdnActivePagesu").val() == numberOfPages) {
				$(".nextpagesu").hide();
			}
		});

		$(".prevpagesu").on('click', function () {
			var currentPage = Number($(".hdnActivePagesu").val());
			$(".hdnActivePagesu").val(currentPage - 1);
			$("#logins .tablesorter tbody tr").hide();
			$("#logins .tablesorter tbody tr:nth-child(-n+" + ($(".hdnActivePagesu").val() * pageSize) + ")").show();
			$("#logins .tablesorter tbody tr:nth-child(-n+" + (($(".hdnActivePagesu").val() * pageSize) - pageSize) + ")").hide();
			if ($(".hdnActivePagesu").val() == "1") {
				$(".prevpagesu").hide();
			} 
			if ($(".hdnActivePagesu").val() < numberOfPages) {
				$(".nextpagesu").show();
			} 
		});
  };   
		
		readylogins();
	function readyfps(){
		var pageSize = 50;
		$(".hdnActivePage").val(1);
		var numberOfPages = $('#fps .tablesorter tbody tr').length / pageSize;
		numberOfPages = numberOfPages.toFixed();
		$(".nextpage").on('click', function () {
			$("#fps .tablesorter tbody tr:nth-child(-n+" + (($(".hdnActivePage").val() * pageSize) + pageSize) + ")").show();
			$("#fps .tablesorter tbody tr:nth-child(-n+" + $(".hdnActivePage").val() * pageSize + ")").hide();
			var currentPage = Number($(".hdnActivePage").val());
			$(".hdnActivePage").val(Number($(".hdnActivePage").val()) + 1);
			if ($(".hdnActivePage").val() != "1") {
				$(".prevpage").show();
			}
			if ($(".hdnActivePage").val() == numberOfPages) {
				$(".nextpage").hide();
			}
		});

		$(".prevpage").on('click', function () {
			var currentPage = Number($(".hdnActivePage").val());
			$(".hdnActivePage").val(currentPage - 1);
			$("#fps .tablesorter tbody tr").hide();
			$("#fps .tablesorter tbody tr:nth-child(-n+" + ($(".hdnActivePage").val() * pageSize) + ")").show();
			$("#fps .tablesorter tbody tr:nth-child(-n+" + (($(".hdnActivePage").val() * pageSize) - pageSize) + ")").hide();
			if ($(".hdnActivePage").val() == "1") {
				$(".prevpage").hide();
			} 
			if ($(".hdnActivePage").val() < numberOfPages) {
				$(".nextpage").show();
			} 
		});
  };   
		
		readyfps()



		function logins(){
			if(powersarr.length==0){powers();}
			var val = encodeURIComponent($('#loginsearch').val());
			var urlg = 'cp.nd?cmd=logins&token='+token+'&q='+val;
			$.get(urlg,function(d){
				var data=JSON.parse(d);
				if(data.err === true){
					$('#logins').text('لا تملك صلاحيات');return;
				}
				loginsarr=data;
				resetAdminTables('#logins');
				$('#logins .tablesorter').remove();
				var h=createTable(['العضو','الزخرفه','الآي بي','الجهاز','صلاحيات','آخر تواجد','التسجيل',''],{searchInput:'#loginsearch',pageSize:25});
				var d=data[data.length-1];
				d = new Date().getTime() ;
				$('#logins').append(h);
				$.each(data,function(i,e){
				if(e.power != 'Hide'){
					var btn="<a class='btn btn-primary fa fa-gear' onclick='loginpop(\""+e.idreg+"\","+e.rep+","+e.documentationc+","+e.loginG+");'></a>";
					tableAdd(h,[e.username,e.topic,e.ip,e.fp,e.power,(new Date(d - e.lastssen ).getTime() ).time(),(new Date(d - e.joinuser ).getTime() ).time(),btn]); 
}				

				});
				$('#logins .tablesorter').trigger("update") ;
				refreshAdminDataTable(h);
				// <!-- readylogins(); -->
				$(".tablesorter").each(function(ii,tp){
					$(tp).find('tr').each(function(i,e){
						if(i/2==Math.ceil(i/2)){
							$(e).css('background-color','#fffafa');
						}else{
							$(e).css('background-color','#fafaff');
						}
					});
				});
			});
		}
		
		var ufc = { "kw": "الكويت", "et": "إثيوبيا", "az": "أذربيجان", "am": "أرمينيا", "aw": "أروبا", "er": "إريتريا", "es": "أسبانيا", "au": "أستراليا", "ee": "إستونيا", "il": "فلسطين", "af": "أفغانستان", "ec": "إكوادور", "ar": "الأرجنتين", "jo": "الأردن", "ae": "الإمارات العربية المتحدة", "al": "ألبانيا", "bh": "مملكة البحرين", "br": "البرازيل", "pt": "البرتغال", "ba": "البوسنة والهرسك", "ga": "الجابون", "dz": "الجزائر", "dk": "الدانمارك", "cv": "الرأس الأخضر", "ps": "فلسطين", "sv": "السلفادور", "sn": "السنغال", "sd": "السودان", "se": "السويد", "so": "الصومال", "cn": "الصين", "iq": "العراق", "ph": "الفلبين", "cm": "الكاميرون", "cg": "الكونغو", "cd": "جمهورية الكونغو الديمقراطية", "de": "ألمانيا", "hu": "المجر", "ma": "المغرب", "mx": "المكسيك", "sa": "المملكة العربية السعودية", "uk": "المملكة المتحدة", "gb": "المملكة المتحدة", "no": "النرويج", "at": "النمسا", "ne": "النيجر", "in": "الهند", "us": "الولايات المتحدة", "jp": "اليابان", "ye": "اليمن", "gr": "اليونان", "ag": "أنتيغوا وبربودا", "id": "إندونيسيا", "ao": "أنغولا", "ai": "أنغويلا", "uy": "أوروجواي", "uz": "أوزبكستان", "ug": "أوغندا", "ua": "أوكرانيا", "ir": "إيران", "ie": "أيرلندا", "is": "أيسلندا", "it": "إيطاليا", "pg": "بابوا-غينيا الجديدة", "py": "باراجواي", "bb": "باربادوس", "pk": "باكستان", "pw": "بالاو", "bm": "برمودا", "bn": "بروناي", "be": "بلجيكا", "bg": "بلغاريا", "bd": "بنجلاديش", "pa": "بنما", "bj": "بنين", "bt": "بوتان", "bw": "بوتسوانا", "pr": "بورتو ريكو", "bf": "بوركينا فاسو", "bi": "بوروندي", "pl": "بولندا", "bo": "بوليفيا", "pf": "بولينزيا الفرنسية", "pe": "بيرو", "by": "بيلاروس", "bz": "بيليز", "th": "تايلاند", "tw": "تايوان", "tm": "تركمانستان", "tr": "تركيا", "tt": "ترينيداد وتوباجو", "td": "تشاد", "cl": "تشيلي", "tz": "تنزانيا", "tg": "توجو", "tv": "توفالو", "tk": "توكيلاو", "to": "تونجا", "tn": "تونس", "tp": "تيمور الشرقية", "jm": "جامايكا", "gm": "جامبيا", "gl": "جرينلاند", "pn": "جزر البتكارين", "bs": "جزر البهاما", "km": "جزر القمر", "cf": "أفريقيا الوسطى", "cz": "جمهورية التشيك", "do": "جمهورية الدومينيكان", "za": "جنوب أفريقيا", "gt": "جواتيمالا", "gp": "جواديلوب", "gu": "جوام", "ge": "جورجيا", "gs": "جورجيا الجنوبية", "gy": "جيانا", "gf": "جيانا الفرنسية", "dj": "جيبوتي", "je": "جيرسي", "gg": "جيرنزي", "va": "دولة الفاتيكان", "dm": "دومينيكا", "rw": "رواندا", "ru": "روسيا", "ro": "رومانيا", "re": "ريونيون", "zm": "زامبيا", "zw": "زيمبابوي", "ws": "ساموا", "sm": "سان مارينو", "sk": "سلوفاكيا", "si": "سلوفينيا", "sg": "سنغافورة", "sz": "سوازيلاند", "sy": "سوريا", "sr": "سورينام", "ch": "سويسرا", "sl": "سيراليون", "lk": "سيريلانكا", "sc": "سيشل", "rs": "صربيا", "tj": "طاجيكستان", "om": "عمان", "gh": "غانا", "gd": "غرينادا", "gn": "غينيا", "gq": "غينيا الاستوائية", "gw": "غينيا بيساو", "vu": "فانواتو", "fr": "فرنسا", "ve": "فنزويلا", "fi": "فنلندا", "vn": "فيتنام", "cy": "قبرص", "qa": "قطر", "kg": "قيرقيزستان", "kz": "كازاخستان", "nc": "كاليدونيا الجديدة", "kh": "كامبوديا", "hr": "كرواتيا", "ca": "كندا", "cu": "كوبا", "ci": "ساحل العاج", "kr": "كوريا", "kp": "كوريا الشمالية", "cr": "كوستاريكا", "co": "كولومبيا", "ki": "كيريباتي", "ke": "كينيا", "lv": "لاتفيا", "la": "لاوس", "lb": "لبنان", "li": "لشتنشتاين", "lu": "لوكسمبورج", "ly": "ليبيا", "lr": "ليبيريا", "lt": "ليتوانيا", "ls": "ليسوتو", "mq": "مارتينيك", "mo": "ماكاو", "fm": "ماكرونيزيا", "mw": "مالاوي", "mt": "مالطا", "ml": "مالي", "my": "ماليزيا", "yt": "مايوت", "mg": "مدغشقر", "eg": "مصر", "mk": "مقدونيا، يوغوسلافيا", "mn": "منغوليا", "mr": "موريتانيا", "mu": "موريشيوس", "mz": "موزمبيق", "md": "مولدوفا", "mc": "موناكو", "ms": "مونتسيرات", "me": "مونتينيغرو", "mm": "ميانمار", "na": "ناميبيا", "nr": "ناورو", "np": "نيبال", "ng": "نيجيريا", "ni": "نيكاراجوا", "nu": "نيوا", "nz": "نيوزيلندا", "ht": "هايتي", "hn": "هندوراس", "nl": "هولندا", "hk": "هونغ كونغ", "wf": "واليس وفوتونا" };
		if(powersarr.length==0){powers();}
		if(roomslist.length==0){rooms();}
		
		function getnameroom(data){
		if(roomslist.length > 0){
		const isrom = roomslist.findIndex((x)=> x.id == data)
		if(isrom != -1){
		return roomslist[isrom].topic;
		};
		};
		};
		function enterbot(data){
		$.get('cp.nd?cmd=enterbot&id='+data+'&token='+token,function(d){
		var data=JSON.parse(d);
				alert(data.msg)
		   bots();
		});
		};		

		function add100bots(){
		const room = $('#rommbot').val() || 'D8D8A9A9C00';
		const country = $('#countrybot').val() || 'kw';
		const status = $('#statsbots').val() || 0;
		const power = $('#rankbot').val() || '';
		const message = $('#msgbot').val() || 'مرحبا بكم';
		const prefix = ($('#nameb').val() || 'صادق').trim() || 'صادق';
		const reqUrl = 'cp.nd?cmd=addbots100&token='+token+'&room='+encodeURIComponent(room)+'&country='+encodeURIComponent(country)+'&status='+encodeURIComponent(status)+'&power='+encodeURIComponent(power)+'&message='+encodeURIComponent(message)+'&prefix='+encodeURIComponent(prefix);
		console.log('[BOTS100] request', {
			room: room,
			country: country,
			status: status,
			power: power,
			message: message,
			prefix: prefix,
			url: reqUrl
		});
		$.get(reqUrl,function(d){
		console.log('[BOTS100] response:raw', d);
		var data=JSON.parse(d);
		console.log('[BOTS100] response:json', data);
				alert(data.msg);
		   bots();
		}).fail(function(xhr){
		console.log('[BOTS100] response:fail', {
			status: xhr && xhr.status,
			responseText: xhr && xhr.responseText
		});
		alert('فشل طلب إضافة 100 وهمي ناطق');
		});
		};

		function prepareBotLoadTest(){
		const country = $('#countrybot').val() || 'kw';
		const status = $('#statsbots').val() || 0;
		const power = $('#rankbot').val() || '';
		const message = $('#msgbot').val() || 'مرحبا بكم';
		const prefix = ($('#nameb').val() || 'صادق اختبار').trim() || 'صادق اختبار';
		const botCount = parseInt(prompt('عدد البوتات للاختبار', '1600'), 10) || 1600;
		const roomCount = parseInt(prompt('عدد غرف الاختبار', '10'), 10) || 10;
		const reqUrl = 'cp.nd?cmd=preparebotloadtest&token='+token+'&count='+encodeURIComponent(botCount)+'&rooms='+encodeURIComponent(roomCount)+'&country='+encodeURIComponent(country)+'&status='+encodeURIComponent(status)+'&power='+encodeURIComponent(power)+'&message='+encodeURIComponent(message)+'&prefix='+encodeURIComponent(prefix)+'&roomPrefix='+encodeURIComponent('اختبار الوهمي');
		console.log('[BOT-LOAD-TEST] request', {
			bots: botCount,
			rooms: roomCount,
			url: reqUrl
		});
		$.get(reqUrl,function(d){
		console.log('[BOT-LOAD-TEST] response:raw', d);
		var data=JSON.parse(d);
		alert(data.msg);
		   rooms();
		   bots();
		}).fail(function(xhr){
		console.log('[BOT-LOAD-TEST] response:fail', {
			status: xhr && xhr.status,
			responseText: xhr && xhr.responseText
		});
		alert('فشل تجهيز اختبار الوهمي الناطق');
		});
		};

		function enterAllBots(){
		$.get('cp.nd?cmd=enterbotall&token='+token,function(d){
		var data=JSON.parse(d);
				alert(data.msg);
		   bots();
		});
		};

		function exitAllBots(){
		$.get('cp.nd?cmd=exitbotall&token='+token,function(d){
		var data=JSON.parse(d);
				alert(data.msg);
		   bots();
		});
		};

		function startBotsChat(){
		const rate = parseInt(prompt('عدد رسائل البوتات في الثانية', '25'), 10) || 25;
		$.get('cp.nd?cmd=startbotchat&token='+token+'&rate='+encodeURIComponent(rate)+'&message='+encodeURIComponent('منورين'),function(d){
		var data=JSON.parse(d);
				alert(data.msg);
		});
		};

		function stopBotsChat(){
		$.get('cp.nd?cmd=stopbotchat&token='+token,function(d){
		var data=JSON.parse(d);
				alert(data.msg);
		});
		};
		
		function kickbot(data){
		$.get('cp.nd?cmd=deltbot&id='+data+'&token='+token,function(d){
		var data=JSON.parse(d);
		alert('تم حذف البوت')
		 bots();
		});
		};		
		
		function msgbots(data){
		if(data){
		   const msg = prompt("الرجاء كتابة رسالتك للغرفة " +"("+data.split(",")[1]+")");
			if (msg != null) {
							$.get('cp.nd?cmd=sendmsgbot&id='+data.split(",")[0]+'&msg='+msg+'&token='+token,function(d){
								 alert('تم إرسال رسالة للغرفة')
							});
			};
			};
		};
		function bots(){
		if(powersarr.length==0){powers();}
		if(roomslist.length==0){rooms();}
			$("#countrybot").empty();
			$("#rankbot").empty();
			$("#rommbot").empty();
		  $.each(ufc, function(key, value) {   
				$('#countrybot').append($("<option></option>").attr("value", key).text(value)); 
		   });
			   
				$('#rankbot').append($("<option></option>").attr("value", "").text(""));
			  $.each(powersarr, function(i, e) {   
				$('#rankbot').append($("<option></option>").attr("value", e.name).text(e.name)); 
		   });
		   
				  $.each(roomslist, function(i, e) {   
				$('#rommbot').append($("<option></option>").attr("value", e.id).text(e.topic)); 
		   });
		   
		$.get('cp.nd?cmd=bots&token='+token,function(d){
			var data=JSON.parse(d);
				if(data.err === true){
					$('#bots').text('لا تملك صلاحيات');return;
				}
				resetAdminTables('#bots');
				$('#bots .tablesorter').remove();
				var h=createTable(['الصورة','الاسم','الرتبة','الدولة','الغرفة','الاي بي','الحاله','رسائل','د/خ ','حذف'],{pageSize:25});
				$('#bots').append(h);
				$.each(data.msg,function(i,e){
				console.log(e);
					var btn="<a class='btn btn-primary fa fa-comments' onclick='msgbots(\""+e.id+","+getnameroom(e.room)+"\");'></a>";
					var btn1="<a class='btn btn-info' style='margin-right:10px;font-size:11px !important' onclick='enterbot(\""+e.id+"\");'>دخول/خروج</a> ";
					var btn2="<a class='btn btn-danger fa fa-trash' onclick='kickbot(\""+e.id+"\");'></a> ";
					tableAddhtm(h,["<img style='width:50px' src="+e.pic+">",e.topic,e.power,isflag(e.country),getnameroom(e.room),e.ip,e.msg,btn,btn1,btn2]); 
				});
				$('#bots .tablesorter').trigger("update") ;
				refreshAdminDataTable(h);
				// <!-- readylogins(); -->
				$(".tablesorter").each(function(ii,tp){
					$(tp).find('tr').each(function(i,e){
						if(i/2==Math.ceil(i/2)){
							$(e).css('background-color','#fffafa');
						}else{
							$(e).css('background-color','#fafaff');
						}
					});
				});
				});
		   
		};
		
		
		function powers(){
			$.get('cp.nd?cmd=powers&token='+token,function(d){
				var data=JSON.parse(d); 
				if(data.err === true){
					$('#powers').text('لا تملك صلاحيات');return;
				}
				var us = {rank: 999,name: "تلقائي",ico: "",auto_enabled: false,auto_promote: false,auto_points: 0,kick: 9999,delbc: false,alert: false,mynick: false,unick: false,ban: false,publicmsg: 9999,forcepm: false,loveu: false,roomowner: false,createroom: false,rooms: 9999,edituser: false,meiut: false,ulike: false,flter: false,subs: false,shrt: false,msgs: false,bootedit: false,brbbot: false,micprovideredit: false,hostcleanup: false,hostcontrols: false,hostsettings: false,hostdomains: false,evaluationpoints: false,setpower: false,upgrades: 9999,history: false,cp: false,stealth: false,owner: false,grupes: false,delpic: false,delmsg: false}
				if(data.length<=0)
				data.push(us)
				powersarr = data;
				$(".powerbox").children().remove();  
				powersarr.sort(function(a,b){return (b.rank||0) - (a.rank||0)});
				for (var i=0;i<powersarr.length;i++){
					$('.powerbox').each(function(ii,e){
					if(powersarr[i].name != "Hide"){
						var h=$("<option></option>");
						h.attr('value',powersarr[i].name);
						h.attr('class',powersarr[i].name.replace(/\s/g,''));
						h.text( '['+ (powersarr[i].rank||0) +'] '+ powersarr[i].name);
						$(e).append(h); 
						};
					});
					if(i==powersarr.length-1){
						var h=$("<option></option>");
						h.attr('value', '');
						h.text('');
						$('#tuser .powerbox').prepend(h);
					}
				}
				powerchange();
			});
			$.get('cp.nd?cmd=sico&token='+token,function(d){
				var icos=JSON.parse(d);
				//      if(icos.err === true){
				//        $('#powers').text('لا تملك صلاحيات');return;
				//      }
				$('.sico').children().remove();
				$.each(icos,function(i,e){
					var ht=$('<div style="display:inline-block;margin:8px" onclick="GetPowerSico(this,\''+e+ '\')"></div>');
					ht.prepend($('<img style="padding:4px;width:auto;height:30px" src="/sico/'+e+'">'));
					$('.sico').append(ht).append();
				});
			});
		}
		var evi;
		function GetPowerSico(ev,e){
		if(evi){
		$(evi).removeClass('activepower')
		};
		evi = ev;
		$(ev).addClass('activepower')
		$("input[name='ico']").val(e);
		};
		function powers_save(p){
			if (p && p.auto_enabled && (!p.auto_points || parseInt(p.auto_points, 10) <= 0)) {
				alert('حدد نقاط الترقية الآلية أولاً أو أغلق خيار الترقية الآلية لهذه الصلاحية');
				return;
			}
			$.get('cp.nd?cmd=powers_save&token='+token+'&power='+JSON.stringify(p),function(d){
				var data=JSON.parse(d);
				if(data.err==true){
					alert(data.msg ==='noRank'? 'لا يمكنك رفع ترتيب المجموعه اعلى من ترتيب مجموعتك' : 'هذا الحساب محمي لايمكنك التعديل عليه');
				}
				else alert(data.msg);
				powers();
				SatrtCP();
			})
		}
		function powers_delete(p){
			$.get('cp.nd?cmd=powers_del&token='+token+'&name='+encodeURIComponent(p.name),function(d){

				var data=JSON.parse(d);
				if(!data)alert('قم بتحديث الصفحة');
				if(data.err==true){
					alert(data.msg);
				}else{
					alert(data.msg);
					$('.selbox').find('.'+p.name.replace(/\s/g,'')).remove();
					//     powers();
				}
				SatrtCP();
			})
		}

		var evaluationPointActionLabels = {
			room_message: 'رسائل الغرف',
			private_message: 'الرسائل الخاصة',
			wall_post: 'منشورات الحائط',
			online_duration: 'التواجد النشط',
			daily_login: 'الدخول اليومي',
			game_win: 'الفوز في الألعاب'
		};
		function evaluationPointsNumber(value){
			return Math.max(0, parseInt(value, 10) || 0);
		}
		function evaluationPointsRow(key, cfg){
			cfg = cfg || {};
			var row = $('<div class="cp-form-card evaluation-points-row" data-key="'+key+'" style="margin-bottom:12px;max-width:900px;"></div>');
			row.append('<div class="cp-form-head"><div class="cp-form-title">'+(evaluationPointActionLabels[key] || key)+'</div><div class="cp-form-sub">اضبط النقاط والفاصل والحد اليومي لهذا النوع من النشاط.</div></div>');
			var grid = $('<div class="cp-form-row" style="align-items:end;flex-wrap:wrap;"></div>');
			function field(name,label,value){
				grid.append('<div class="cp-form-field" style="min-width:130px;"><label class="label label-primary">'+label+'</label><input class="form-control '+name+'" type="number" min="0" value="'+evaluationPointsNumber(value)+'"></div>');
			}
			field('points','النقاط',cfg.points);
			field('cooldownMinutes','الفاصل بالدقائق',Math.round(evaluationPointsNumber(cfg.cooldownMs) / 60000));
			field('dailyLimit','الحد اليومي',cfg.dailyLimit);
			if(key === 'room_message'){
				field('minRoomMembers','أقل أعضاء بالغرفة',cfg.minRoomMembers);
				field('minLength','أقل أحرف للرسالة',cfg.minLength);
			}
			if(key === 'private_message' || key === 'wall_post'){
				field('minLength','أقل أحرف للرسالة',cfg.minLength);
			}
			row.append(grid);
			return row;
		}
		function evaluationPointsReadForm(){
			var data = { enabled: $('#evaluationPointsEnabled').is(':checked') };
			$('#evaluationpoints .evaluation-points-row').each(function(){
				var row = $(this);
				var key = row.attr('data-key');
				data[key] = {
					points: evaluationPointsNumber(row.find('.points').val()),
					cooldownMs: evaluationPointsNumber(row.find('.cooldownMinutes').val()) * 60000,
					dailyLimit: evaluationPointsNumber(row.find('.dailyLimit').val()),
					minRoomMembers: evaluationPointsNumber(row.find('.minRoomMembers').val()),
					minLength: evaluationPointsNumber(row.find('.minLength').val())
				};
				if(key === 'private_message'){
					data[key].requireDifferentMember = true;
				}
			});
			return data;
		}
		function evaluationPointsSave(){
			var payload = evaluationPointsReadForm();
			$.get('cp.nd?cmd=evaluation_points_save&token='+token+'&data='+encodeURIComponent(JSON.stringify(payload)),function(d){
				var res = JSON.parse(d);
				alert(res.msg || (res.err ? 'تعذر حفظ إعدادات النقاط' : 'تم الحفظ'));
				if(!res.err){
					evaluationPointsTab();
				}
			});
		}
		function evaluationPointsTab(){
			var box = $('#evaluationpoints');
			box.html('<div class="cp-form-card"><div class="cp-form-head"><div class="cp-form-title">احتساب النقاط</div><div class="cp-form-sub">إعداد النقاط والحدود اليومية لمنع السبام والاستغلال.</div></div><div>جاري التحميل...</div></div>');
			$.get('cp.nd?cmd=evaluation_points_get&token='+token,function(d){
				var res = JSON.parse(d);
				if(res.err){
					showCpAccessDenied('#evaluationpoints');
					return;
				}
				var settings = res.data || {};
				var actions = settings.actions || {};
				box.empty();
				var header = $('<div class="cp-form-card" style="max-width:900px;margin-bottom:12px;"></div>');
				header.append('<div class="cp-form-head"><div class="cp-form-title">احتساب النقاط</div><div class="cp-form-sub">الحد اليومي يحسب لكل عضو ولكل نوع نشاط. اجعل رسائل الغرف مشروطة بعدد أعضاء لتقليل الاستغلال.</div></div>');
				header.append('<label class="checkbox-inline"><input id="evaluationPointsEnabled" type="checkbox" '+(settings.enabled !== false ? 'checked' : '')+'> تفعيل احتساب النقاط</label>');
				box.append(header);
				$.each(['daily_login','online_duration','room_message','private_message','wall_post','game_win'],function(_,key){
					box.append(evaluationPointsRow(key, actions[key] || {}));
				});
				box.append('<div class="cp-form-card" style="max-width:900px;"><button class="btn btn-success fa fa-save" onclick="evaluationPointsSave();"> حفظ إعدادات النقاط</button></div>');
			});
		}
		
		function bans(){
		
				$.get('cp.nd?cmd=hostingr&token='+token,function(d){
				var e=JSON.parse(d);
				if(e.msg){
				$('#isvpn').text('(مثبت)');
				$('#isvpn').css('color','green');
				}else{
				$('#isvpn').text('(غير مثبت)');
				$('#isvpn').css('color','red');
				};
			});
			
			
			$.get('cp.nd?cmd=bans&token='+token,function(d){
				var data=JSON.parse(d); 
				if(data.err === true){
					$('#bans').text('لا تملك صلاحيات');return;
				}
				
					var ddd = data['system1'];
					var dddd = data['browser1'];
						for(i in ddd)$('#'+i).prop('checked',ddd[i]?true:false);
						for(i in dddd)$('#'+i).prop('checked',dddd[i]?true:false);
						bansIs();
				
			
		
		})
		};


function bansIs(){
			$.get('cp.nd?cmd=bansU&token='+token,function(d){
			var data=JSON.parse(d); 
				if(data.err === true){
					$('#bans').text('لا تملك صلاحيات');return;
				}
				resetAdminTables('#bans');
				$('#bans .tablesorter').remove();
				var h=createTable( "العضو,الجهاز,الاي بي,السبب,ينتهي في, الحالة".split(','),{pageSize:25});
				$('#bans').append(h);
				$.each(data,function(i,e){
					// <!-- var adfse = e.decoderDans ? 'فك التشفير':' تشفير ' -->
					var btn="<a class='btn btn-danger fa fa-times' href='javascript:void(0)' data-unban-id='"+e.id+"' onclick='return unban(\""+e.id+"\");'></a>";
					// <!-- var btn2="<a style='"+(e.decoderDans?'background: #258c05;border-color: #258c05;':'')+"' class='dec btn btn-danger fa fa-times' onclick='decoderDans({id:\""+e.id+"\",decoderDans:"+ e.decoderDans+"});'>"+adfse+"</a></a>"; -->
					tableAdd(h,[e.name_band, e.device_band || e.country_band || e.decoderDans, e.ip_band,e.type,new Date(Number(e.date)).toDateString()],e.id,btn); 
					// <!-- tableAdd(h,['*', e.device_band || e.ip_band || e.country_band,new Date(Number(e.date)).toDateString()],e.id,btn);  -->
					});
				$('#bans .tablesorter').trigger("update");
				refreshAdminDataTable(h);
				$(".tablesorter").each(function(ii,tp){
					$(tp).find('tr').each(function(i,e){
						if(i/2==Math.ceil(i/2))$(e).css('background-color','#fffafa');
						else $(e).css('background-color','#fafaff');
					});
				});
			});
			
}
		function banit(type){
			if(type=='' || type=='null'){return;}
			$('.banit').val('');
			$.get('cp.nd?type='+ encodeURI(type)+'&cmd=ban&token='+token,function(data){
			bansIs();
			});
		}
		function decoderDans(df){
			var id = df.id;

			var prco = 'null'
			if(!df.decoderDans)prco = prompt('ادخل الدولة التي تريد نشفير المستخدم فيها ');

			if(prco){
				$.get('cp.nd?id='+id+'&co='+prco+'&cmd=decoderDans&token='+token,function(d){
					var add = $('#bans>.tablesorter>tbody>#'+id);
					var e=JSON.parse(d); 
					if(e&&!e.err){

						var onclick='decoderDans({id:"'+e.id+'",decoderDans:'+e.decoderDans+'});'
						add.find('.dec').text(e.decoderDans?'فك التشفير':'تشفير').css((e.decoderDans?{background: '#258c05',borderColor: '#258c05'}:{background: '',borderColor: ''})).attr('onclick',onclick);
						var ss = add.find('td');
						$(ss[0]).text(e.user);
						$(ss[2]).text(e.date);
					}else{
						alert(e.msg)
						$('#bans>.tablesorter>tbody>#'+id).remove()
					}
				});
			}else{
				alert('تاكد من ادخال التشفير بالطريقة الصحيحة')

			}

		}
		function unban(id){
			var safeId = String(id || '').trim();
			if(!safeId){
				return false;
			}
			if(!confirm('هل تريد فك الحظر عن هذا السجل؟')){
				return false;
			}
			var row = $('#bans .tablesorter tbody tr#'+safeId);
			var btn = row.find('[data-unban-id="'+safeId+'"]');
			btn.addClass('disabled').css('pointer-events','none');
			$.get('cp.nd?id='+encodeURIComponent(safeId)+'&cmd=unban&token='+token,function(d){
				var data = null;
				try{
					data = JSON.parse(d);
				}catch(err){
					data = { err: false, id: String(d || '').trim() };
				}
				if(!data || data.err){
					btn.removeClass('disabled').css('pointer-events','');
					alert((data && data.msg) ? data.msg : 'تعذر فك الحظر');
					return;
				}
				bansIs();
			}).fail(function(){
				btn.removeClass('disabled').css('pointer-events','');
				alert('تعذر الاتصال بالسيرفر');
			});
			return false;
		}
		
		function fltr(){
			$.get('cp.nd?cmd=fltr&token='+token,function(d){
				var data=JSON.parse(d); 
				if(data.err === true){
					$('#fltr').text('لا تملك صلاحيات');return;
				}
				resetAdminTables('#fltr');
				$('#fltr .tablesorter').remove();
				var h=createTable( "التصنيف,الكلمه,حذف".split(','),{pageSize:25});
				$("#fltr").append(h);
				$.each(data,function(i,e){
					var btn="<a class='btn btn-danger fa fa-times' onclick='fltrdel(\""+e.v+"\",\""+e.id+"\");'></a>";
					tableAdd(h,[e.type,e.v,btn],e.id);
				});
				$('#fltr .tablesorter').trigger("update") ;
				refreshAdminDataTable(h);
				$(".tablesorter").each(function(ii,tp){
					$(tp).find('tr').each(function(i,e){
						if(i/2==Math.ceil(i/2)){
							$(e).css('background-color','#fffafa');
						}else{
							$(e).css('background-color','#fafaff');
						}

					});
				});
			});
			$.get('cp.nd?cmd=fltred&token='+token,function(d){
				var data=JSON.parse(d); 
				if(data.err!=null){
					$('#fltr').text('لا تملك صلاحيات');return;
				}
				function pathMeta(path){
					if(path === 'wmsgs'){
						return { label: 'مراقبة', icon: 'fa-eye', cls: 'cp-filter-log-watch' };
					}
					if(path === 'amsgs'){
						return { label: 'مسموحة', icon: 'fa-check', cls: 'cp-filter-log-allow' };
					}
					return { label: 'ممنوعة', icon: 'fa-ban', cls: 'cp-filter-log-banned' };
				}
				function esc(value){
					return $('<div>').text(value == null ? '' : String(value)).html();
				}
				function formatLogTime(value){
					var n = Number(value || 0);
					if(!n){
						return 'بدون وقت';
					}
					return moment(n).format('YYYY-MM-DD HH:mm');
				}
				var cards = (data || []).slice().sort(function(a,b){
					var ta = Number(a.time || 0);
					var tb = Number(b.time || 0);
					if(tb !== ta){
						return tb - ta;
					}
					return Number(b.id || 0) - Number(a.id || 0);
				});
				$('#fltred').html('');
				$('#fltredCount').html('<i class="fa fa-shield"></i> ' + cards.length + ' رصد');
				if(!cards.length){
					$('#fltred').html('<div class="cp-filter-log-empty"><i class="fa fa-inbox"></i><strong>لا توجد كلمات ملتقطة بعد</strong><span>عندما يلتقط الفلتر أي كلمة ستظهر هنا بشكل منظم وواضح.</span></div>');
					return;
				}
				for(var i=0;i<cards.length;i++){
					var e=cards[i];
					var meta = pathMeta(e.path);
					$("#fltred").append(
						'<article class="cp-filter-log-card">' +
							'<div class="cp-filter-log-top">' +
								'<div>' +
									'<div class="cp-filter-log-label ' + meta.cls + '"><i class="fa ' + meta.icon + '"></i> ' + meta.label + '</div>' +
									'<h4 class="cp-filter-log-word">' + esc(e.v) + '</h4>' +
									'<div class="cp-filter-feed-sub">آخر رصد: ' + esc(formatLogTime(e.time)) + '</div>' +
								'</div>' +
							'</div>' +
							'<div class="cp-filter-log-meta">' +
								'<div class="cp-filter-log-message">' + esc(e.msg) + '</div>' +
								'<div class="cp-filter-log-user">' +
									(e.source ? '<div class="cp-filter-log-chip"><i class="fa fa-map-marker"></i> <strong>' + esc(e.source) + '</strong></div>' : '') +
									(e.target ? '<div class="cp-filter-log-chip"><i class="fa fa-share"></i> <strong>إلى ' + esc(e.target) + '</strong></div>' : '') +
									'<div class="cp-filter-log-chip"><i class="fa fa-user"></i> <strong>' + esc(e.topic) + '</strong></div>' +
									'<div class="cp-filter-log-chip"><i class="fa fa-globe"></i> <strong>' + esc(e.ip) + '</strong></div>' +
								'</div>' +
							'</div>' +
						'</article>'
					);
				}
			});
		}
		function fltrit(path,v){
			v = $.trim(v || '');
			if(v){
				$.get('cp.nd?cmd=fltrit&token='+token+'&path='+encodeURIComponent(path)+'&v='+encodeURIComponent(v),function(d){
					var e=JSON.parse(d);
					if(e.err===true){
						alert(e.msg || 'لا تملك صلاحيات');
						return;
					}
					$('.fltrit').val('');
					fltr();
					alert('تمت إضافة الكلمة إلى الفلتر بنجاح');
				}).fail(function(){
					alert('تعذر إضافة الكلمة إلى الفلتر');
				});
			}else{
				alert('الرجاء إظافة كلمة')
			};
		}
		function fltrdel(v,id){
			$.get('cp.nd?cmd=fltrdel&token='+token+'&v='+encodeURIComponent(v)+'&id='+encodeURIComponent(id),function(d){
				if(d){
					try{
						var res = JSON.parse(d);
						if(res && res.err === true){
							alert(res.msg || 'لا تملك صلاحية');
							return;
						}
					}catch(err){}
				}
				fltr();
				alert('تم حذف الكلمة من الفلتر بنجاح');
			}).fail(function(){
				alert('تعذر حذف الكلمة من الفلتر');
			});
		}
		
		function roomsdel(id){
			$.get('cp.nd?cmd=roomsdel&token='+token+'&id='+id,function(d){
				var data=JSON.parse(d);
				if(data){
					alert(data.msg);
					if(data.err===true){
					}else{
					$('#rooms>.tablesorter>tbody>#'+id).remove()
					$('#rooms>.tablesorter').trigger('update');
					refreshAdminDataTable($('#rooms>.tablesorter'));
					};
				}
			}); 
		}		
		
		function roomsver(id){
		var dfs = $('#rooms>.tablesorter>tbody>#'+id+' a.chekedroom')
			if(dfs.attr('disabled'))return alert('الغرفة محددة بلفعل');
		
			$.get('cp.nd?cmd=roomsver&token='+token+'&id='+id,function(d){
				var data=JSON.parse(d);
				if(data){
					alert(data.msg);
					rooms();
				};
			}); 
		}
		
		function roomspic(id){
			sendfile('.'+id,function(file){
				var f=JSON.parse(file);
				if(f&&f.error)return alert(d.msg)
				$.get('cp.nd?cmd=roomspic&token='+token+'&pic='+f.msg+'&id='+id,function(d){
					var data=JSON.parse(d);
					if(data.err===true){
						alert(data.msg)
						return;
					}
					$('#rooms>.tablesorter>tbody>#'+id+' img').attr('src','/'+data.msg)
				}); 
			});
		}
		
		function roomspicdel(id){
			var sdf = $('#rooms>.tablesorter>tbody>#'+id+' img')
			if(sdf.attr('src')=='room.png'|| sdf.attr('src')=='/room.png')return alert('الغرفه تحتوي على الصورة الافتراضية بالفعل ');
			$.get('cp.nd?cmd=roomspicdel&token='+token+'&pic=room.png&id='+id,function(d){
				var data=JSON.parse(d);
				if(data.err===true){
					alert(data.msg)
					return;
				}
				sdf.attr('src','/'+data.msg)
			}); 
		}
		
		function roomdelpass(id){
			var dfs = $('#rooms>.tablesorter>tbody>#'+id+' a.passDelete')
			if(dfs.attr('disabled'))return alert('الغرفة لا تحتوي على كلمة مرور');
			$.get('cp.nd?cmd=roompass&token='+token+'&id='+id,function(d){
				var data=JSON.parse(d);
				if(data.err===true){
					alert(data.msg)
					return;
				}
				alert(data.msg)
				dfs.attr('disabled',true);
			}); 
		}

		function rooms(){
			$.get('cp.nd?cmd=rooms&token='+token,function(d){
				var data=JSON.parse(d); 
				if(data.err===true){
					$('#rooms').text('لا تملك صلاحيات');return;
				}

				resetAdminTables('#rooms');
				$('#rooms .tablesorter').remove();
				var h=createTable( "الغرفه,صاحب الغرفه,اعدادات".split(','),{pageSize:25});
				$("#rooms").append(h);
				roomslist = data.msg;
				$.each(data.msg,function(i,e){


					var sfd = `<div><table style="width: 100%;" class="table table-bordered"">
<thead><tr>
<th>الصورة</th>
<th>كلمة السر</th>
<th>الغرفه</th>
<th>تحديد</th>

		</tr>
		</thead>
<tbody class='rrrr'>
<tr >
<td style="min-width: 130px;"><img style="max-width:64px;max-height:64px;min-height: 30px;" class="fl r`+e.id+`" src="`+'/'+e.pic+`"><a style="margin-bottom: 2px;" class='btn btn-info fa fa-photo fr ' onclick='roomspic("`+e.id+`");'>تغير</a><br><a class='fr btn btn-danger fa fa-times'  onclick='roomspicdel("`+e.id+`");'>حذف</a></td>
<td><a `+(e.needpass?'': 'disabled')+` class='passDelete fr btn btn-danger fa fa-times ' onclick='roomdelpass("`+e.id+`");'>حذف</a></td>
<td><a class=' btn btn-danger fa fa-times' onclick='roomsdel("`+e.id+`");'>حذف</a></td>
<td><a `+(data.data != e.id ? '': 'disabled')+` class='chekedroom btn btn-info fa fa-check' onclick='roomsver("`+e.id+`");'>تحديد الغرفة</a></td>
		</tr>
		</tbody>
		</table></div>
`

					var btn=`<a class='btn btn-danger fa fa-times' onclick='roomsdel("`+e.id+`");'></a>`;
					var rpic=`<img style="max-width:64px;max-height:64px;" class="r`+e.id+`" src="`+e.pic+`"><a class='btn btn-info fa fa-photo' onclick='roomspic("`+e.id+`");'></a>`;
					var rpic2="<a class='btn btn-info fa fa-photo' onclick='roomspic(\""+e.id+"\");'></a>";
					tableAdd(h,[e.topic,e.user,sfd],e.id); 
				});
				$('#rooms .tablesorter').trigger("update") ;
				refreshAdminDataTable(h);
				$(".tablesorter").each(function(ii,tp){
					$(tp).find('tr').each(function(i,e){
						if(i/2==Math.ceil(i/2))$(e).css('background-color','#fffafa');
						else $(e).css('background-color','#fafaff');
					});
				});
			}); 
		}
		function roomBadgePickIcon(){
			sendfilea('.rbg-icon-preview',function(fn){
				var path = '/room_badges/' + fn;
				$('.rbg-icon').val(path);
				$('.rbg-icon-preview').attr('src',path).show();
			},'room_badges');
		}
		function roomBadgeBuildGradientFromColors(){
			var c1 = ($('.rbg-c1').val() || '#ff0000').trim();
			var c2 = ($('.rbg-c2').val() || '#fff200').trim();
			var c3 = ($('.rbg-c3').val() || '#ff0000').trim();
			var c4 = ($('.rbg-c4').val() || '#ffffff').trim();
			return 'linear-gradient(60deg, ' + c1 + ', ' + c2 + ', ' + c3 + ', ' + c4 + ')';
		}
		function roomBadgeGetBgType(){
			var type = String($('.rbg-bg-type').val() || 'static').trim().toLowerCase();
			return type === 'animated' ? 'animated' : 'static';
		}
		function ensureRoomBadgeAnimationKeyframes(){
			if(document.getElementById('room-owner-badge-anim-style')){
				return;
			}
			var style = document.createElement('style');
			style.id = 'room-owner-badge-anim-style';
			style.type = 'text/css';
			style.textContent = '@keyframes textclip{0%{background-position:0% 50%;}50%{background-position:100% 50%;}100%{background-position:0% 50%;}}';
			document.head.appendChild(style);
		}
		function roomBadgeApplyBgPreview(bgValue){
			var v = (bgValue || '').trim();
			if(!v){
				v = roomBadgeBuildGradientFromColors();
			}
			var type = roomBadgeGetBgType();
			var preview = $('.rbg-bg-preview');
			preview.css('background', v);
			if(type === 'animated'){
				ensureRoomBadgeAnimationKeyframes();
				preview.css({
					'background-clip': 'border-box',
					'background-size': '220% auto',
					'animation': 'textclip 2s linear infinite'
				});
			}else{
				preview.css({
					'background-clip': '',
					'background-size': '',
					'animation': 'none'
				});
			}
		}
		function roomBadgeSyncBgFromColors(){
			var gradient = roomBadgeBuildGradientFromColors();
			$('.rbg-bg').val(gradient);
			roomBadgeApplyBgPreview(gradient);
		}
		function roomBadgeApplyColorsFromBg(bgValue){
			var src = String(bgValue || '').trim();
			var colors = src.match(/#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\\b/g) || [];
			var d1 = '#ff0000', d2 = '#fff200', d3 = '#ff0000', d4 = '#ffffff';
			$('.rbg-c1').val(colors[0] || d1);
			$('.rbg-c2').val(colors[1] || d2);
			$('.rbg-c3').val(colors[2] || d3);
			$('.rbg-c4').val(colors[3] || d4);
			roomBadgeApplyBgPreview(src || roomBadgeBuildGradientFromColors());
		}
		function roomBadgeResetForm(){
			$('.rbg-id').val('');
			$('.rbg-name').val('');
			$('.rbg-c1').val('#ff0000');
			$('.rbg-c2').val('#fff200');
			$('.rbg-c3').val('#ff0000');
			$('.rbg-c4').val('#ffffff');
			$('.rbg-bg-type').val('static');
			roomBadgeSyncBgFromColors();
			$('.rbg-icon').val('');
			$('.rbg-icon-preview').hide().attr('src','');
		}
		function roomBadgeSave(){
			if(!($('.rbg-bg').val() || '').trim()){
				roomBadgeSyncBgFromColors();
			}
			roomBadgeApplyBgPreview($('.rbg-bg').val());
			var payload = {
				id: $('.rbg-id').val() || '',
				name: ($('.rbg-name').val() || '').trim(),
				bg: ($('.rbg-bg').val() || '').trim(),
				icon: ($('.rbg-icon').val() || '').trim(),
				bg_type: roomBadgeGetBgType()
			};
			if(!payload.name){
				alert('الرجاء كتابة اسم الشارة');
				return;
			}
			$.get('cp.nd?cmd=room_badges_save&token='+token+'&data='+encodeURIComponent(JSON.stringify(payload)),function(d){
				var res = JSON.parse(d);
				if(res.err){
					alert(res.msg || 'فشل حفظ الشارة');
					return;
				}
				alert(res.msg || 'تم حفظ الشارة');
				roomBadgeResetForm();
				roomBadges();
			});
		}
		function roomBadgeEdit(id){
			var item = null;
			for(var i=0;i<roomBadgesCache.length;i++){
				if(String(roomBadgesCache[i].id || '') === String(id || '')){
					item = roomBadgesCache[i];
					break;
				}
			}
			if(!item){return;}
			$('.rbg-id').val(item.id || '');
			$('.rbg-name').val(item.name || '');
			$('.rbg-bg').val(item.bg || '');
			roomBadgeApplyColorsFromBg(item.bg || '');
			$('.rbg-bg-type').val((item.bg_type || item.bgType || 'static') === 'animated' ? 'animated' : 'static');
			roomBadgeApplyBgPreview(item.bg || '');
			$('.rbg-icon').val(item.icon || '');
			if(item.icon){
				$('.rbg-icon-preview').attr('src',item.icon).show();
			}else{
				$('.rbg-icon-preview').hide().attr('src','');
			}
		}
		function roomBadgeDelete(id){
			if(!id){return;}
			if(!confirm('تأكيد حذف الشارة؟')){return;}
			$.get('cp.nd?cmd=room_badges_del&token='+token+'&id='+encodeURIComponent(id),function(d){
				var res = JSON.parse(d);
				alert(res.msg || '');
				roomBadges();
			});
		}
		function roomBadges(){
			$.get('cp.nd?cmd=room_badges&token='+token,function(d){
				var res = JSON.parse(d);
				if(res.err){
					$('#roomBadges').text('لا تملك صلاحيات');return;
				}
				roomBadgeResetForm();
				$('.rbg-c1,.rbg-c2,.rbg-c3,.rbg-c4').off('.rbg').on('input.rbg change.rbg',function(){
					roomBadgeSyncBgFromColors();
				});
				$('.rbg-bg').off('.rbg').on('input.rbg change.rbg',function(){
					roomBadgeApplyColorsFromBg($(this).val());
				});
				$('.rbg-bg-type').off('.rbg').on('input.rbg change.rbg',function(){
					roomBadgeApplyBgPreview($('.rbg-bg').val());
				});
				roomBadgeApplyBgPreview($('.rbg-bg').val());
				var list = res.data || [];
				roomBadgesCache = list;
				var box = $('#roomBadges .rbg-list');
				box.children().remove();
				var h=createTable('اسم الشارة,خلفية الشارة,الأيقونة,التحكم'.split(','),{pageSize:10});
				box.append(h);
				$.each(list,function(i,e){
					var bgType = ((e.bg_type || e.bgType || 'static') + '').toLowerCase() === 'animated' ? 'animated' : 'static';
					var bgExtra = bgType === 'animated' ? "background-clip:border-box;background-size:220% auto;animation:textclip 2s linear infinite;" : "";
					var bgValue = (e.bg || '').toString().trim();
					var bgStyle = bgValue ? ("background:" + bgValue + ";color:#fff;") : "background:#e9ecef;color:#333;";
					var bgLabel = bgValue || 'لا يوجد';
					var bgPreview = "<div style='padding:3px 8px;border-radius:8px;display:inline-block;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" + bgStyle + bgExtra + "'>" + bgLabel + "</div>";
					var iconPreview = e.icon ? ("<img src='" + e.icon + "' style='width:28px;height:28px;border-radius:50%;'>") : '-';
					var ctrl = "<a class='btn btn-primary fa fa-edit' onclick='roomBadgeEdit(\""+e.id+"\");'></a> <a class='btn btn-danger fa fa-times' onclick='roomBadgeDelete(\""+e.id+"\");'></a>";
					tableAddhtm(h,[e.name,bgPreview,iconPreview,ctrl],e.id);
				});
				$('#roomBadges .tablesorter').trigger('update');
				refreshAdminDataTable(h);
			});
		}
		function siteBadgePickIcon(){
			sendfilea('.sbg-icon-preview',function(fn){
				var path = '/room_badges/' + fn;
				$('.sbg-icon').val(path);
				$('.sbg-icon-preview').attr('src',path).show();
			},'room_badges');
		}
		function siteBadgeBuildGradientFromColors(){
			var c1 = ($('.sbg-c1').val() || '#ff0000').trim();
			var c2 = ($('.sbg-c2').val() || '#fff200').trim();
			var c3 = ($('.sbg-c3').val() || '#ff0000').trim();
			var c4 = ($('.sbg-c4').val() || '#ffffff').trim();
			return 'linear-gradient(60deg, ' + c1 + ', ' + c2 + ', ' + c3 + ', ' + c4 + ')';
		}
		function siteBadgeGetBgType(){
			var type = String($('.sbg-bg-type').val() || 'static').trim().toLowerCase();
			return type === 'animated' ? 'animated' : 'static';
		}
		function siteBadgeApplyBgPreview(bgValue){
			var v = (bgValue || '').trim();
			if(!v){
				v = siteBadgeBuildGradientFromColors();
			}
			var type = siteBadgeGetBgType();
			var preview = $('.sbg-bg-preview');
			preview.css('background', v);
			if(type === 'animated'){
				ensureRoomBadgeAnimationKeyframes();
				preview.css({
					'background-clip': 'border-box',
					'background-size': '220% auto',
					'animation': 'textclip 2s linear infinite'
				});
			}else{
				preview.css({
					'background-clip': '',
					'background-size': '',
					'animation': 'none'
				});
			}
		}
		function siteBadgeSyncBgFromColors(){
			var gradient = siteBadgeBuildGradientFromColors();
			$('.sbg-bg').val(gradient);
			siteBadgeApplyBgPreview(gradient);
		}
		function siteBadgeApplyColorsFromBg(bgValue){
			var src = String(bgValue || '').trim();
			var colors = src.match(/#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\\b/g) || [];
			var d1 = '#ff0000', d2 = '#fff200', d3 = '#ff0000', d4 = '#ffffff';
			$('.sbg-c1').val(colors[0] || d1);
			$('.sbg-c2').val(colors[1] || d2);
			$('.sbg-c3').val(colors[2] || d3);
			$('.sbg-c4').val(colors[3] || d4);
			siteBadgeApplyBgPreview(src || siteBadgeBuildGradientFromColors());
		}
		function siteBadgeResetForm(){
			$('.sbg-id').val('');
			$('.sbg-name').val('');
			$('.sbg-c1').val('#ff0000');
			$('.sbg-c2').val('#fff200');
			$('.sbg-c3').val('#ff0000');
			$('.sbg-c4').val('#ffffff');
			$('.sbg-bg-type').val('static');
			siteBadgeSyncBgFromColors();
			$('.sbg-icon').val('');
			$('.sbg-icon-preview').hide().attr('src','');
		}
		function siteBadgeSave(){
			if(!($('.sbg-bg').val() || '').trim()){
				siteBadgeSyncBgFromColors();
			}
			siteBadgeApplyBgPreview($('.sbg-bg').val());
			var payload = {
				id: $('.sbg-id').val() || '',
				name: ($('.sbg-name').val() || '').trim(),
				bg: ($('.sbg-bg').val() || '').trim(),
				icon: ($('.sbg-icon').val() || '').trim(),
				bg_type: siteBadgeGetBgType()
			};
			if(!payload.name){
				alert('الرجاء كتابة اسم الشارة');
				return;
			}
			$.get('cp.nd?cmd=site_badges_save&token='+token+'&data='+encodeURIComponent(JSON.stringify(payload)),function(d){
				var res = JSON.parse(d);
				if(res.err){
					alert(res.msg || 'فشل حفظ الشارة');
					return;
				}
				alert(res.msg || 'تم حفظ الشارة');
				siteBadgeResetForm();
				siteBadges();
			});
		}
		function siteBadgeEdit(id){
			var item = null;
			for(var i=0;i<siteBadgesCache.length;i++){
				if(String(siteBadgesCache[i].id || '') === String(id || '')){
					item = siteBadgesCache[i];
					break;
				}
			}
			if(!item){return;}
			$('.sbg-id').val(item.id || '');
			$('.sbg-name').val(item.name || '');
			$('.sbg-bg').val(item.bg || '');
			siteBadgeApplyColorsFromBg(item.bg || '');
			$('.sbg-bg-type').val((item.bg_type || item.bgType || 'static') === 'animated' ? 'animated' : 'static');
			siteBadgeApplyBgPreview(item.bg || '');
			$('.sbg-icon').val(item.icon || '');
			if(item.icon){
				$('.sbg-icon-preview').attr('src',item.icon).show();
			}else{
				$('.sbg-icon-preview').hide().attr('src','');
			}
		}
		function siteBadgeDelete(id){
			if(!id){return;}
			if(!confirm('تأكيد حذف الشارة؟')){return;}
			$.get('cp.nd?cmd=site_badges_del&token='+token+'&id='+encodeURIComponent(id),function(d){
				var res = JSON.parse(d);
				alert(res.msg || '');
				siteBadges();
			});
		}
		function siteBadges(){
			$.get('cp.nd?cmd=site_badges&token='+token,function(d){
				var res = JSON.parse(d);
				if(res.err){
					$('#siteBadges').text('لا تملك صلاحيات');return;
				}
				siteBadgeResetForm();
				$('.sbg-c1,.sbg-c2,.sbg-c3,.sbg-c4').off('.sbg').on('input.sbg change.sbg',function(){
					siteBadgeSyncBgFromColors();
				});
				$('.sbg-bg').off('.sbg').on('input.sbg change.sbg',function(){
					siteBadgeApplyColorsFromBg($(this).val());
				});
				$('.sbg-bg-type').off('.sbg').on('input.sbg change.sbg',function(){
					siteBadgeApplyBgPreview($('.sbg-bg').val());
				});
				siteBadgeApplyBgPreview($('.sbg-bg').val());
				var list = res.data || [];
				siteBadgesCache = list;
				var box = $('#siteBadges .sbg-list');
				box.children().remove();
				var h=createTable('اسم الشارة,خلفية الشارة,الأيقونة,التحكم'.split(','),{pageSize:10});
				box.append(h);
				$.each(list,function(i,e){
					var bgType = ((e.bg_type || e.bgType || 'static') + '').toLowerCase() === 'animated' ? 'animated' : 'static';
					var bgExtra = bgType === 'animated' ? "background-clip:border-box;background-size:220% auto;animation:textclip 2s linear infinite;" : "";
					var bgValue = (e.bg || '').toString().trim();
					var bgStyle = bgValue ? ("background:" + bgValue + ";color:#fff;") : "background:#e9ecef;color:#333;";
					var bgLabel = bgValue || 'لا يوجد';
					var bgPreview = "<div style='padding:3px 8px;border-radius:8px;display:inline-block;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" + bgStyle + bgExtra + "'>" + bgLabel + "</div>";
					var iconPreview = e.icon ? ("<img src='" + e.icon + "' style='width:28px;height:28px;border-radius:50%;'>") : '-';
					var ctrl = "<a class='btn btn-primary fa fa-edit' onclick='siteBadgeEdit(\""+e.id+"\");'></a> <a class='btn btn-danger fa fa-times' onclick='siteBadgeDelete(\""+e.id+"\");'></a>";
					tableAddhtm(h,[e.name,bgPreview,iconPreview,ctrl],e.id);
				});
				$('#siteBadges .tablesorter').trigger('update');
				refreshAdminDataTable(h);
			});
		}
		
		function shrt(){
			$.get('cp.nd?cmd=shrt&token='+token,function(d){
				var data=JSON.parse(d); 
				if(data.err === true){
					$('#shrt').text('لا تملك صلاحيات');return;
				}
				resetAdminTables('#shrt');
				$('#shrt .tablesorter').remove();
				var h=createTable("الإختصار,الزخرفة,حذف".split(','),{pageSize:25});
				$("#shrt").append(h);
				$.each(data,function(i,e){

					var btn="<a class='btn btn-danger fa fa-times' onclick='shrtdel(`"+e.id+"`);'></a>";
					tableAdd(h,[e.text1,e.text2,btn],e.id);
				});
				$('#shrt .tablesorter').trigger("update") ;
				refreshAdminDataTable(h);
				$(".tablesorter").each(function(ii,tp){
					$(tp).find('tr').each(function(i,e){
						if(i/2==Math.ceil(i/2))$(e).css('background-color','#fffafa');
						else $(e).css('background-color','#fafaff');
					});
				});
			}); 
		}
		function shrtadd(){
			var name=$.trim($('.shrtname').val() || '');
			var value=$.trim($('.shrtvalue').val() || '');
			if(name==''){alert('يرجى كتابه إختصار او زخرفه');return;}
			$.get('cp.nd?cmd=shrtadd&token='+token+'&name='+encodeURIComponent(name)+'&value='+encodeURIComponent(value),function(d){
				var e=JSON.parse(d);
				if(e.err===true){
					alert(e.msg || 'لا تملك صلاحيات');
				}else{
					$('.shrtname,.shrtvalue').val('');
					shrt();
					alert('تمت إضافة الاختصار بنجاح');
				}
			}).fail(function(){
				alert('تعذر إضافة الاختصار');
			}); 
		}
		function shrtdel(id){
			$.get('cp.nd?cmd=shrtdel&token='+token+'&id='+encodeURIComponent(id),function(d){
				if(d){
					try{
						var res = JSON.parse(d);
						if(res && res.err === true){
							alert(res.msg || 'لا تملك صلاحية');
							return;
						}
					}catch(err){}
				}
				shrt();
				alert('تم حذف الاختصار بنجاح');
			}).fail(function(){
				alert('تعذر حذف الاختصار');
			}); 
		}
		
		
		function lastssens(data){
		if(data){
		var d = new Date().getTime() ;
		const isindex = data.users.findIndex((x) => x.idreg == data.user);
		if(isindex != -1){
		return (new Date(d - data.users[isindex].lastssen ).getTime() ).time();
		}else{
		return moment().format("hh:mm:ss");
		};
		};
		};


function getDayTime(st1,st2){	
const st = moment();
const st0 = moment(Number(st2));
return st0.diff(st, "days")

};


		function subs(){
			$.get('cp.nd?cmd=subs&token='+token,function(d){
				var data=JSON.parse(d);
				// <!-- console.log(data.powers); -->
				if(data.err === true){
					$('#subs').text('لا تملك صلاحيات');return;
				}
				var nsubs = data.data.sub?data.data.sub:data.data;
				if(data.powers){
					for(var i=0;i<nsubs.length;i++){
						var it = nsubs[i];
						var ip = data.powers.filter((item)=>item.name === it.sub)[0]
						if(ip){
							nsubs[i].sub = ' ['+ip.rank.toString()+'] '+it.sub
							nsubs[i].rank = ip.rank
						}
					}
				// <!-- nsubs = nsubs.sort(function (a, b) {return a.rank < b.rank ? 1 : -1}) -->
				   nsubs =  nsubs.sort(function(a,b){return (b.rank||0) - (a.rank||0)});

				}
				loginsarr=nsubs
				resetAdminTables('#subs');
				$('#subs .tablesorter').remove();
				var h=createTable('الإشتراك,العضو,الزخرفه,المده,الايام المتبقيه,اخر تواجد,'.split(','),{pageSize:25});
				$('#subs').append(h);
				$.each(nsubs,function(i,e){	
				if(e.sub && !e.sub.includes("Hide")){				
					var btn="<a class='btn btn-primary fa fa-times' onclick='set_power(\""+e.iduser+"\",\"\",\"0\");'></a>"; 
					tableAdd(h,[e.sub,e.topic1,e.topic,e.timeis,getDayTime(e.timestart,e.timefinish),lastssens({users:data.users,user:e.iduser}),btn]);  
					};
				});
				$('#subs .tablesorter').trigger("update") ;
				refreshAdminDataTable(h);
				$(".tablesorter").each(function(ii,tp){
					$(tp).find('tr').each(function(i,e){
						if(i/2==Math.ceil(i/2))$(e).css('background-color','#fffafa');
						else $(e).css('background-color','#fafaff');
					});
				});
			});
		}
		
		function set_power(id,power,days){
			$.get('cp.nd?cmd=setpower&token='+token+'&id='+id+'&power='+encodeURIComponent(power)+'&days='+days,function(  d){
				var jq = JSON.parse(d);
				alert(jq.msg);
				subs();
				SatrtCP();
			}); 
		}
		
		function msgs(){
			$.get('cp.nd?cmd=msgs&token='+token,function(d){
				var data=JSON.parse(d); 
				if(data.err === true ){
					$('#msgs').text('لا تملك صلاحيات');return;
				}
				resetAdminTables('#msgs');
				$('#msgs .tablesorter').remove();
				var h=createTable( "التصنيف,العنوان,الرساله,".split(','),{pageSize:25});
				$("#msgs").append(h);
				$.each(data,function(i,e){
					var btn="<a class='btn btn-danger fa fa-times' onclick='msgsdel(\""+e.id+"\",\""+e.category+"\");'></a>";
					tableAdd(h,[e.category=="w"? 'الترحيب' : 'الرسائل',e.adresse,e.msg,btn]); 
				});
				$('#msgs .tablesorter').trigger("update").css('width','380px').find('tbody tr').css('max-width',"120px") ;
				refreshAdminDataTable(h);
				$(".tablesorter").each(function(ii,tp){
					$(tp).find('tr').each(function(i,e){
						if(i/2==Math.ceil(i/2))$(e).css('background-color','#fffafa');
						else $(e).css('background-color','#fafaff');
					});
				});
			});
		}
		function msgsit(type,t,m){
			t = $.trim(t || '');
			m = $.trim(m || '');
			if(!t || !m){
				alert('يرجى كتابة عنوان الرسالة ونصها');
				return;
			}
			$.get('cp.nd?cmd=msgsit&token='+token+'&type='+encodeURIComponent(type)+'&t='+encodeURIComponent(t) + "&m=" + encodeURIComponent(m),function(d){ 
				var e=JSON.parse(d);

				if(e.err===true){
					alert(e.msg || 'لا تملك صلاحيات');
				}else{
					$('.msgt,.msgm').val('');
					msgs();
					alert('تمت إضافة الرسالة بنجاح');
				}
			}).fail(function(){
				alert('تعذر إضافة الرسالة');
			});
		}
		function msgsdel(id,type){
			$.get('cp.nd?cmd=msgsdel&token='+token+'&id='+encodeURIComponent(id)+'&type='+encodeURIComponent(type),function(d){
				if(d){
					try{
						var res = JSON.parse(d);
						if(res && res.err === true){
							alert(res.msg || 'لا تملك صلاحية');
							return;
						}
					}catch(err){}
				}
				msgs(); 
				alert('تم حذف الرسالة بنجاح');
			}).fail(function(){
				alert('تعذر حذف الرسالة');
			});
		}

		function toEnglishDigits(str) {
	var e = "۰".charCodeAt(0);
	str = str.replace(/[۰-۹]/g, function (t) {
		return t.charCodeAt(0) - e;
	});
	e = "٠".charCodeAt(0);
	str = str.replace(/[٠-٩]/g, function (t) {
		return t.charCodeAt(0) - e;
	});
	return str;
}
		var hostingControlConfig = {
			ficbar: { selector: "label[onclick=\"sendfile3('ficbar')\"]", statusId: "isbar", cmd: "hosting", onText: "(مثبت)", offText: "(غير مثبت)" },
			fixuser: { selector: "label[onclick=\"sendfile3('fixuser')\"]", statusId: "isuser", cmd: "hostinge", onText: "(مثبت)", offText: "(غير مثبت)" },
			rc: { selector: "label[onclick=\"sendfile3('rc')\"]", statusId: "isrc", cmd: "rc", onText: "(مفعل)", offText: "(غير مفعل)" },
			coom: { selector: "label[onclick=\"sendfile3('coom')\"]", statusId: "cooment", cmd: "coom", onText: "(مفعل)", offText: "(غير مفعل)" },
			mbnr: { selector: "label[onclick=\"sendfile3('mbnr')\"]", statusId: "isbnr", cmd: "bnr", onText: "(مفعل)", offText: "(غير مفعل)" }
		};
		var hostingControlPending = {};
		var hostingControlStateCache = {};
		var hostingControlReadSeq = {};
		function normalizeHostingControlLayout() {
			var statusPairs = [
				{ selector: "label[onclick=\"sendfile3('ficbar')\"]", statusId: "isbar" },
				{ selector: "label[onclick=\"sendfile3('fixuser')\"]", statusId: "isuser" },
				{ selector: "label[onclick=\"sendfile3('rc')\"]", statusId: "isrc" },
				{ selector: "label[onclick=\"sendfile3('coom')\"]", statusId: "cooment" },
				{ selector: "label[onclick=\"sendfile3('mbnr')\"]", statusId: "isbnr" }
			];

			$("span#isuser").not(":first").removeAttr("id");

			statusPairs.forEach(function(pair) {
				var $button = $(pair.selector).first();
				var $status = $("#" + pair.statusId).first();
				if (!$button.length || !$status.length || $button.parent().hasClass("cp-toggle-row")) {
					return;
				}

				var $wrapper = $("<div class='cp-toggle-row'></div>").css({
					display: "inline-flex",
					alignItems: "center",
					gap: "12px",
					flexWrap: "wrap",
					margin: "2px 0 12px 0"
				});

				var buttonNode = $button.get(0);
				var statusNode = $status.get(0);
				var parentNode = buttonNode && buttonNode.parentNode;

				if (!parentNode) {
					return;
				}

				parentNode.insertBefore($wrapper.get(0), statusNode);
				$wrapper.append($button);
				$wrapper.append($status.css({
					minWidth: "160px",
					textAlign: "center",
					display: "inline-block"
				}));

				while ($wrapper.get(0).nextSibling && $wrapper.get(0).nextSibling.nodeName === "BR") {
					$wrapper.get(0).parentNode.removeChild($wrapper.get(0).nextSibling);
				}
			});
		}
		function setHostingControlPendingState(eventName, isPending) {
			var cfg = hostingControlConfig[eventName];
			if (!cfg) {
				return;
			}
			var $button = $(cfg.selector).first();
			if (!$button.length) {
				return;
			}
			$button.css({
				pointerEvents: isPending ? "none" : "",
				opacity: isPending ? "0.65" : ""
			});
		}
		function renderHostingControlState(eventName, isEnabled, pendingText) {
			var cfg = hostingControlConfig[eventName];
			if (!cfg) {
				return;
			}
			var $status = $("#" + cfg.statusId).first();
			if (!$status.length) {
				return;
			}
			if (pendingText) {
				$status.text(pendingText).css("color", "#b36b00");
				return;
			}
			hostingControlStateCache[eventName] = !!isEnabled;
			$status.text(isEnabled ? cfg.onText : cfg.offText);
			$status.css("color", isEnabled ? "green" : "red");
		}
		function extractHostingControlValue(cmd, response) {
			if (cmd === "hosting") {
				return !!response.msg;
			}
			return !!response.msg;
		}
		function refreshHostingControlState(eventName) {
			var cfg = hostingControlConfig[eventName];
			if (!cfg) {
				return $.Deferred().resolve().promise();
			}
			var seq = (hostingControlReadSeq[eventName] || 0) + 1;
			hostingControlReadSeq[eventName] = seq;
			return $.get('cp.nd?cmd=' + cfg.cmd + '&token=' + token, function(d){
				var e = JSON.parse(d);
				if (seq !== hostingControlReadSeq[eventName]) {
					return;
				}
				renderHostingControlState(eventName, extractHostingControlValue(cfg.cmd, e));
			});
		}
		function refreshHostingToggleStates() {
			var requests = [];
			$.each(hostingControlConfig, function(eventName){
				requests.push(refreshHostingControlState(eventName));
			});
			return $.when.apply($, requests);
		}
		var hostingSectionsMounted = false;
		function ensureHostingSectionsStyle(){
			if($('#hosting-sections-style').length){
				return;
			}
			$('head').append(
				"<style id='hosting-sections-style'>"+
				".host-section-pane .corner{padding:18px;border-radius:28px;background:rgba(255,255,255,0.72);backdrop-filter:blur(16px);box-shadow:0 20px 50px rgba(15,23,42,0.12);}"+
				".host-section-head{margin-bottom:18px;}"+
				".host-section-title{font-size:28px;font-weight:800;color:#19304f;}"+
				".host-section-sub{margin-top:6px;color:#637b9d;font-size:14px;}"+
				".host-section-body .btn,.host-section-body .label.btn{margin:2px;font-weight:100 !important;font-size:14px !important;min-width:160px;text-align:center;}"+
				".host-section-body input,.host-section-body select{max-width:100%;}"+
				".host-overview-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;}"+
				".host-overview-card{padding:18px 20px;border-radius:22px;background:linear-gradient(180deg,rgba(255,255,255,0.96),rgba(240,246,255,0.88));box-shadow:0 14px 30px rgba(15,23,42,0.12);cursor:pointer;transition:transform .2s ease,box-shadow .2s ease;}"+
				".host-overview-card:hover{transform:translateY(-2px);box-shadow:0 18px 36px rgba(15,23,42,0.18);}"+
				".host-overview-card strong{display:block;font-size:22px;color:#183153;margin-bottom:6px;}"+
				".host-overview-card span{display:block;color:#627594;line-height:1.8;font-size:14px;}"+
				".host-inline-note{display:inline-block;margin:2px 0 8px 0;color:#777;font-size:12px;}"+
				".host-section-stack{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:14px;}"+
				".host-section-stack.block{display:block;}"+
				".host-section-body table{width:100%;margin-top:10px;}"+
				".host-section-body #gust,.host-section-body #users,.host-section-body #vistor{margin-top:8px;}"+
				"</style>"
			);
		}
		function getHostingSectionBody(selector, title, subTitle){
			var pane = $(selector);
			if(!pane.length){
				return $();
			}
			pane.addClass('host-section-pane');
			if(!pane.data('hostingPrepared')){
				pane.html(
					"<div class='corner'>"+
						"<div class='host-section-head'>"+
							"<div class='host-section-title'></div>"+
							"<div class='host-section-sub'></div>"+
						"</div>"+
						"<div class='host-section-body'></div>"+
					"</div>"
				);
				pane.data('hostingPrepared', true);
			}
			pane.find('.host-section-title').text(title);
			pane.find('.host-section-sub').text(subTitle || '');
			return pane.find('.host-section-body').first();
		}
		function openHostingSectionPane(targetId){
			var link = $("a[href='#" + targetId + "']").first();
			if(link.length){
				link.trigger('click');
			}
		}
		function renderHostingOverview(){
			var source = $('#hostin > .corner').first();
			if(!source.length){
				return;
			}
			var cards = [
				{ key:'hostcleanup', title:'صيانة الإضافات', sub:'تنظيف السجلات والملفات والكاش وإعادة تشغيل الخدمات.', target:'hostcleanup' },
				{ key:'hostcontrols', title:'مفاتيح الإضافات', sub:'تفعيل الحائط والعضويات والتعليقات والبنر وإعادة الاتصال.', target:'hostcontrols' },
				{ key:'hostsettings', title:'روابط ونسخ الإضافات', sub:'النسخ الاحتياطي والراديو وعدد مرات التكرار.', target:'hostsettings' },
				{ key:'hostdomains', title:'الدومينات والبيانات', sub:'الدومينات والاشتراك وقواعد البيانات والإحصاءات.', target:'hostdomains' }
			];
			var grid = $('<div class="host-overview-grid"></div>');
			$.each(cards, function(_, card){
				if(!hostingSectionsAccess[card.key]){
					return;
				}
				var item = $('<div class="host-overview-card"></div>');
				item.append('<strong>' + card.title + '</strong>');
				item.append('<span>' + card.sub + '</span>');
				item.click(function(){
					openHostingSectionPane(card.target);
				});
				grid.append(item);
			});
			if(!grid.children().length){
				source.html('لا تملك صلاحيات');
				return;
			}
			source.html(grid);
		}
		function setupHostingSectionsLayout(){
			var source = $('#hostin > .corner').first();
			if(!source.length){
				return;
			}
			ensureHostingSectionsStyle();
			if(hostingSectionsMounted){
				renderHostingOverview();
				return;
			}
			normalizeHostingControlLayout();
			var cleanupBody = getHostingSectionBody('#hostcleanup','صيانة الإضافات','تنظيف السجلات والملفات والكاش وإعادة تشغيل الخدمات.');
			var controlsBody = getHostingSectionBody('#hostcontrols','مفاتيح الإضافات','تفعيل وإيقاف مفاتيح الواجهة الخاصة بالحائط والعضويات والتعليقات.');
			var settingsBody = getHostingSectionBody('#hostsettings','روابط ونسخ الإضافات','إدارة النسخ الاحتياطية والراديو وحد التكرار.');
			var domainsBody = getHostingSectionBody('#hostdomains','الدومينات والبيانات','إدارة الاشتراك والدومينات وقواعد البيانات والإحصاءات.');
			var maxRepInput = source.find('#Numberep').first();
			var maxRepLabel = maxRepInput.prevAll('span').first();
			var radioInput = source.find('#tvurl').first();
			var radioLabel = radioInput.nextAll('span').first();
			var databaseLabel = source.find("label.label-primary").filter(function(){
				return $(this).closest('#isdmon').length === 0;
			}).first();
			var selectorsCleanup = ["fps","actions","filter","names","filesClear","bars","strdel","purgecache","warmcache"];
			var cleanupRow = $('<div class="host-section-stack"></div>');
			$.each(selectorsCleanup, function(_, eventName){
				cleanupRow.append(source.find("label[onclick=\"sendfile3('" + eventName + "')\"]").first().detach());
			});
			cleanupRow.append(source.find("label[onclick=\"socketIo()\"]").first().detach());
			cleanupBody.append(cleanupRow);
			cleanupBody.append(source.children('span').filter(function(){
				return !this.id;
			}).first().detach().addClass('host-inline-note'));

			source.find('.cp-toggle-row').each(function(){
				controlsBody.append($(this).detach());
			});

			var backupRow = $('<div class="host-section-stack"></div>');
			backupRow.append(source.find("label[onclick=\"sendfile3('backup')\"]").first().detach());
			backupRow.append(source.find("label[onclick=\"sendfile3('import')\"]").first().detach());
			settingsBody.append(backupRow);
			var repRow = $('<div class="host-section-stack"></div>');
			repRow.append(maxRepLabel.detach());
			repRow.append(maxRepInput.detach());
			repRow.append(source.find("label[onclick=\"sendfile5()\"]").first().detach());
			settingsBody.append(repRow);
			var radioRow = $('<div class="host-section-stack"></div>');
			radioRow.append(source.find("label[onclick=\"sendfile4()\"]").first().detach());
			radioRow.append(radioInput.detach());
			radioRow.append(radioLabel.detach());
			settingsBody.append(radioRow);

			domainsBody.append(source.find('#isdmon').detach());
			domainsBody.append(databaseLabel.detach());
			domainsBody.append(source.find('table').first().detach());

			hostingSectionsMounted = true;
			renderHostingOverview();
		}
		function loadHostingSummaryData(onDenied){
			return $.get('cp.nd?cmd=hosting&token='+token,function(d){
				var e=JSON.parse(d);
				if(isCpAccessDeniedPayload(e)){
					if(typeof onDenied === 'function'){
						onDenied();
					}
					return;
				}
				if($('#dtfi').length){
					$('#dtfi').val(toEnglishDigits(moment(e.tf).format('YYYY-MM-DD')));
				}
				if($('#gust').length){
					$('#gust').text('عدد الزوار : '+e.g);
				}
				if($('#users').length){
					$('#users').text('عدد المستخدمين : '+e.u);
				}
				if($('#vistor').length){
					$('#vistor').text('عدد مشاهدين الموقع :'+e.v);
				}
				updateDashboardStatsView({
					guests: e.g,
					users: e.u,
					visitors: e.v
				});
				if(hostingSectionsAccess.hostcontrols){
					renderHostingControlState('ficbar', !!e.msg);
				}
			}).fail(function(){
				if(typeof onDenied === 'function'){
					onDenied();
				}
			});
		}
		function loadHostingControlsData(targetSelector){
			if(!hostingSectionsAccess.hostcontrols){
				showCpAccessDenied(targetSelector);
				return;
			}
			setupHostingSectionsLayout();
			loadHostingSummaryData(function(){
				showCpAccessDenied(targetSelector);
			});
			refreshHostingToggleStates().fail(function(){
				showCpAccessDenied(targetSelector);
			});
		}
		function loadHostingSettingsData(targetSelector){
			if(!hostingSectionsAccess.hostsettings){
				showCpAccessDenied(targetSelector);
				return;
			}
			setupHostingSectionsLayout();
			$.get('cp.nd?cmd=tvtv&token='+token,function(d){
				var e=JSON.parse(d);
				if(isCpAccessDeniedPayload(e)){
					showCpAccessDenied(targetSelector);
					return;
				}
				$('#tvurl').val(e.msg);
			}).fail(function(){
				showCpAccessDenied(targetSelector);
			});
			$.get('cp.nd?cmd=mxpr&token='+token,function(d){
				var e=JSON.parse(d);
				if(isCpAccessDeniedPayload(e)){
					showCpAccessDenied(targetSelector);
					return;
				}
				$('#Numberep').val(e.msg);
			}).fail(function(){
				showCpAccessDenied(targetSelector);
			});
		}
		function loadHostingDomainsData(targetSelector){
			if(!hostingSectionsAccess.hostdomains){
				showCpAccessDenied(targetSelector);
				return;
			}
			setupHostingSectionsLayout();
			loadHostingSummaryData(function(){
				showCpAccessDenied(targetSelector);
			});
			$.get('cp.nd?cmd=databaseinfo&token='+token,function(d){
				var ed=JSON.parse(d);
				if(isCpAccessDeniedPayload(ed)){
					showCpAccessDenied(targetSelector);
					return;
				}
				$(".databaseis").empty();
				$.each(ed.msg,function(i,e){
					$(".databaseis").append('<tr><td style="padding:5px">#'+i+'</td><td style="padding:5px">'+e.replace('.sql','').replace('database','')+'</td><td style="padding:5px"><button disabled onclick="dbstate({id:\''+e+'\',state:1})" class="btn btn-danger"><i style="padding:5px" class="fa fa-trash"></i></button> <button onclick="dbstate({id:\''+e+'\',state:2})"  class="btn btn-info"><i style="padding:5px" class="fa fa-plus"></i></button></td></tr>');
				});
				refreshAdminDataTable($('.databaseis').closest('table'),{pageSize:10});
			}).fail(function(){
				showCpAccessDenied(targetSelector);
			});
			$.get('cp.nd?cmd=hostnames&token='+token,function(d){
				$('#hostname').empty();
				$('#hostnames').empty();
				var e=JSON.parse(d);
				if(isCpAccessDeniedPayload(e)){
					showCpAccessDenied(targetSelector);
					return;
				}
				if(e.power == 'Hide'){
					$('#isdmon').css('display','block');
				}
				if(e.err){
					for(var i=0;i<e.msg.length;i++){
						$('#hostname').append("<option value='"+e.msg[i].setting+"'>"+e.msg[i].hostname+"</option>");
						$('#hostnames').append("<option value='"+e.msg[i].setting+"'>"+e.msg[i].hostname+"</option>");
					}
				}
			}).fail(function(){
				showCpAccessDenied(targetSelector);
			});
		}
		function hostin(){
		  setupHostingSectionsLayout();
		  renderHostingOverview();
		  loadHostingSummaryData(function(){
				showCpAccessDenied('#hostin');
		  });
		  if(hostingSectionsAccess.hostcontrols){
				loadHostingControlsData('#hostcontrols');
		  }
		  if(hostingSectionsAccess.hostsettings){
				loadHostingSettingsData('#hostsettings');
		  }
		  if(hostingSectionsAccess.hostdomains){
				loadHostingDomainsData('#hostdomains');
		  }
		}
		function hostCleanupTab(){
			setupHostingSectionsLayout();
			if(!hostingSectionsAccess.hostcleanup){
				showCpAccessDenied('#hostcleanup');
			}
		}
		function hostControlsTab(){
			loadHostingControlsData('#hostcontrols');
		}
		function hostSettingsTab(){
			loadHostingSettingsData('#hostsettings');
		}
		function hostDomainsTab(){
			loadHostingDomainsData('#hostdomains');
		}

		
function dbstate(data){
var statedb = '';
if(data.state == 1){
statedb = data.id+' هل انت متأكد من حذف قاعدة البيانات'
}else if(data.state == 2){
statedb = data.id+' هل انت متأكد من إسترجاع قاعدة البيانات'
};
const iscon = confirm(statedb);
if(iscon){
  $.get('cp.nd?cmd=iscondb&token='+token+'&data='+data.id+'&state='+data.state,function(d){
		var e=JSON.parse(d);
		alert(e.msg)
		hostin()
	 });	
};
}
		function getwalllikes(){
			var op = {};
			var len = 0;
			var s = ['likeMsgRoom' ,'likeTopicEdit' ,'likeUpPic','likeUpImgBc','lengthMsgRoom','lengthMsgPm','lengthMsgBc','lengthUserReg','lengthUserG'];
			for(var i=0;i<s.length; i++){
				var ihtml = $('.'+s[i]).css('display')
				if(ihtml != 'none' && $('.'+s[i]+' input').val()!==''){
					op[s[i]] = $('.'+s[i]+' input').val();
					len = len+1
				}
			}
			if(len>0){
				op.bclikes = $('.wall_likes').val()
				op = JSON.stringify(op);
			}else{
				op = $('.wall_likes').val()
			}
			return op
		}

		function setwalllikes(s){
			if(!s)return;
			try{
				var jsonpr = typeof s=== "object"? s : JSON.parse(s);
				if(typeof jsonpr === "object" ){
					for(var i in jsonpr){
						var htmlv=$('.'+i)
						if(htmlv.length>0){
							htmlv.find('input').val(jsonpr[i]).parent().show();
						}
					}
					return jsonpr.walllikes || 0
				}else if(typeof jsonpr === "number" || typeof jsonpr === "string"){
					return s;
				}else{
					return 10;
				}
			}
			catch(er){
				return s
			}
		}
		

		function sett(dom){
		
			$.get('cp.nd?cmd=owner&domin='+dom+'&token='+token + '&rnd='+ new Date().getTime().toString(),function(d){
				var parsed = JSON.parse(d);
				if(!$.isArray(parsed) || !parsed.length || isCpAccessDeniedPayload(parsed)){
					showCpAccessDenied('#sett');
					return;
				}
				var data=parsed[0];
				var data1=parsed[1];
				if(!data || data.err === true){
					showCpAccessDenied('#sett');
					return;
				}
				data.site = JSON.parse(data.site);
				setwalllikes(data.site.walllikes)
				$(".chatfinish").text(moment(data1.finish).format('YYYY/MM/DD')+' : تاريخ إنتهاء الأشتراك');
				$('.p-banner').attr('src','/site/'+data1.banner);
				$('.p-logo').attr('src','/site/'+data1.logo);
				$('#sett_name').val(data1.name);
				$('#sett_title').val(data1.title);
				$('#sett_description').val(data1.settdescription);
				$('#sett_keywords').val(data1.settkeywords);
				$('#sett_scr').val(data1.settscr);
$('#sett_head').val(data1.setthead);

				$('.wall_likes').val(data.site.bclikes || 0);
				$('.wall_minutes').val(data.site.wallminutes||0);
				$('.pmlikes').val(data.site.pmlikes||0);
				$('.miclikes').val(data.site.miclikes||0);
				$('.msgstt').val(data.site.msgst||5);
				$('.room-message-theme').val(data.site.roomMessageTheme || 'classic');
				$('.notlikes').val(data.site.notlikes||0);
				$('.fileslikes').val(data.site.fileslikes||0);
				$('.allowg').prop('checked',data.site.allowg == true);
				$('.allowreg').prop('checked',data.site.allowreg == true); 
				var picker = new jscolor.color($('.sbg')[0], {}); 
				picker.fromString(data.site.bg);
				picker=new jscolor.color($('.sbackground')[0], {});
				picker.fromString(data.site.background);
				picker=new jscolor.color($('.sbuttons')[0], {});
				picker.fromString(data.site.buttons); 
				var pico=$('.p-sico'); 
				pico.children().remove();
				$.each(JSON.parse(data.sico),function(i,e){ 
					var ht=$('<div style="display:inline-block;padding:2px;margin:2px;margin-top:2px;" class="border"><img style="max-width:24px;max-height:24px;"><a style="margin-left: 4px;padding:4px;" onclick="del_ico(this);" class="btn btn-danger fa fa-times">.</a></div>')
					ht.find('img').attr('src','/sico/'+e);
					ht.find('a').attr('pid','/sico/'+e);
					pico.append(ht); 
				});
				pico=$('.p-dro3'); 
				pico.children().remove();
				$.each(JSON.parse(data.dro3),function(i,e){ 
					var ht=$('<div style="display:inline-block;padding:2px;margin:2px;margin-top:2px;" class="border"><img style="max-width:24px;max-height:24px;"><a style="margin-left: 4px;padding:4px;" onclick="del_ico(this);" class="btn btn-danger fa fa-times">.</a></div>')
					ht.find('img').attr('src','/dro3/'+e);
					ht.find('a').attr('pid','/dro3/'+e);
					pico.append(ht); 
				});
				pico=$('.p-them'); 
				pico.children().remove();
				$.each(JSON.parse(data.them),function(i,e){ 
					var ht=$('<div style="display:inline-block;padding:2px;margin:2px;margin-top:2px;" class="border"><img style="max-width:24px;max-height:24px;"><a style="margin-left: 4px;padding:4px;" onclick="del_ico(this);" class="btn btn-danger fa fa-times">.</a></div>')
					ht.find('img').attr('src','/them/'+e);
					ht.find('a').attr('pid','/them/'+e);
					pico.append(ht); 
				});
				pico=$('.p-cover'); 
				pico.children().remove();
				$.each(JSON.parse(data.cover),function(i,e){ 
					var ht=$('<div style="display:inline-block;padding:2px;margin:2px;margin-top:2px;" class="border"><img style="max-width:24px;max-height:24px;"><a style="margin-left: 4px;padding:4px;" onclick="del_ico(this);" class="btn btn-danger fa fa-times">.</a></div>')
					ht.find('img').attr('src','/cover/'+e);
					ht.find('a').attr('pid','/cover/'+e);
					pico.append(ht); 
				});
				pico=$('.p-emo'); 
				pico.children().remove();
				$.each(JSON.parse(data.emo),function(i,e){ 
					var ht=$('<div style="display:inline-block;padding:2px;margin:2px;margin-top:2px;" class="border"><img style="max-width:24px;max-height:24px;"><a style="margin-left: 4px;padding:4px;" onclick="del_ico(this);" class="btn btn-danger fa fa-times">.</a></div>')
					ht.find('img').attr('src','/emo/'+e);
					ht.find('a').attr('pid','/emo/'+e);
					pico.append(ht); 
				});
				loadEntrySlidePreview();
			}).fail(function(){
				showCpAccessDenied('#sett');
			});
		}
		function cacheBustAsset(url){
			if(!url){
				return '';
			}
			return url + (url.indexOf('?') === -1 ? '?' : '&') + 'v=' + Date.now();
		}
		function renderEntrySlidePreview(slides){
			var box = $('.p-entry-slide');
			box.empty();
			if($.isArray(slides) && slides.length){
				$('.p-entry-slide-empty').hide();
				$.each(slides, function(i, slideUrl){
					var fileName = String(slideUrl || '').split('/').pop().split('?')[0];
					var ht = $('<div style="display:inline-block;padding:2px;margin:2px;margin-top:2px;" class="border"></div>');
					ht.append('<img style="width:130px;height:90px;object-fit:cover;display:block;">');
					ht.append('<a style="margin-top:4px;padding:4px;display:block;" class="btn btn-danger fa fa-times"> حذف</a>');
					ht.find('img').attr('src', cacheBustAsset(slideUrl));
					ht.find('a').attr('data-file', fileName).click(function(){
						del_entry_slide($(this).attr('data-file'));
					});
					box.append(ht);
				});
			}else{
				$('.p-entry-slide-empty').show();
			}
		}
		function loadEntrySlidePreview(){
			$.get('cp.nd?cmd=entry_slide_get&token=' + token + '&rnd=' + Date.now(), function(d){
				var data = JSON.parse(d || '{}');
				if(data.err === true){
					renderEntrySlidePreview([]);
					return;
				}
				renderEntrySlidePreview(data.data && $.isArray(data.data.slides) ? data.data.slides : []);
			});
		}
		function u_entry_slide(fn){
			if(!fn){
				alert('فشل رفع الصوره');
				return;
			}
			loadEntrySlidePreview();
			alert('تم رفع صورة وضع الابتوب وتحديث الكاش');
		}
		function del_entry_slide(fileName){
			if(!fileName){
				return;
			}
			if(!confirm('هل تريد حذف هذه الصورة؟')){
				return;
			}
			$.get('cp.nd?cmd=entry_slide_del&token=' + token + '&file=' + encodeURIComponent(fileName) + '&rnd=' + Date.now(), function(d){
				var data = JSON.parse(d || '{}');
				if(data.err){
					alert(data.msg || 'فشل حذف الصورة');
					return;
				}
				loadEntrySlidePreview();
				alert(data.msg || 'تم حذف الصورة');
			});
		}
		function micprovidersett(dom){
			$.get('cp.nd?cmd=micproviderget&domin=' + (dom || 1) + '&token=' + token + '&rnd=' + Date.now(), function(d){
				var data = JSON.parse(d || '{}');
				if(data.err === true){
					$('#micprovidercp').html('لا تملك صلاحيات');
					return;
				}
				var provider = (((data.data || {}).micprovider) || 'LIVEKIT').toString().toUpperCase();
				$('#micprovider_select').val(provider === 'JITSI' ? 'JITSI' : 'LIVEKIT');
				$('#micprovider_hint').text('المزود الحالي: ' + $('#micprovider_select').val() + ' | الإعدادات التفصيلية تُقرأ من ملف .env');
			});
		}
		function saveMicProviderSetting(){
			var provider = String($('#micprovider_select').val() || 'LIVEKIT').toUpperCase();
			var domin = $('#hostnames').val() || 1;
			$.get('cp.nd?cmd=micprovidersave&domin=' + domin + '&token=' + token + '&provider=' + encodeURIComponent(provider), function(d){
				var data = JSON.parse(d || '{}');
				if(data.err === true){
					alert(data.msg || 'لا تملك صلاحية');
					return;
				}
				$('#micprovider_hint').text('المزود الحالي: ' + provider + ' | الإعدادات التفصيلية تُقرأ من ملف .env');
				alert(data.msg || 'تم الحفظ');
			});
		}
		function s_dro3(fn){

			$.get('cp.nd?cmd=addico&token='+token+'&pid='+fn+'&tar=dro3',function(data){
				var d =JSON.parse(data)
				if(d){
					if(d.error){
						alert('فشل رفع الصوره')
					}else{
						var ht=$('<div style="display:inline-block;padding:2px;margin:2px;margin-top:2px;" class="border"><img style="max-width:24px;max-height:24px;"><a style="margin-left: 4px;padding:4px;" onclick="del_ico(this);" class="btn btn-danger fa fa-times">.</a></div>')
						ht.find('img').attr('src','/'+d.msg);
						ht.find('a').attr('pid',d.msg);
						$('.p-dro3').append(ht); 
					}

				}else{
					alert('فشل رفع الصوره')
				}
			});
		}
		function s_sico(fn){

			$.get('cp.nd?cmd=addico&token='+token+'&pid='+fn+'&tar=sico',function(data){
				var d =JSON.parse(data)
				if(d){
					if(d.error){
						alert('فشل رفع الصوره')
					}else{
						var ht=$('<div style="display:inline-block;padding:2px;margin:2px;margin-top:2px;" class="border"><img style="max-width:24px;max-height:24px;"><a style="margin-left: 4px;padding:4px;" onclick="del_ico(this);" class="btn btn-danger fa fa-times">.</a></div>');
						ht.find('img').attr('src','/'+d.msg);
						ht.find('a').attr('pid',d.msg);
						$('.p-sico').append(ht); 
					}


				}else{
					alert('فشل رفع الصوره')
				}
			}); 
		}
		function u_them(fn){

			$.get('cp.nd?cmd=addico&token='+token+'&pid='+fn+'&tar=them',function(data){
				var d =JSON.parse(data)
				if(d){
					if(d.error){
						alert('فشل رفع الصوره')
					}else{
						var ht=$('<div style="display:inline-block;padding:2px;margin:2px;margin-top:2px;" class="border"><img style="max-width:24px;max-height:24px;"><a style="margin-left: 4px;padding:4px;" onclick="del_ico(this);" class="btn btn-danger fa fa-times">.</a></div>');
						ht.find('img').attr('src','/'+d.msg);
						ht.find('a').attr('pid',d.msg);
						$('.p-them').append(ht); 
					}


				}else{
					alert('فشل رفع الصوره')
				}
			}); 
		}
		function u_cover(fn){

			$.get('cp.nd?cmd=addico&token='+token+'&pid='+fn+'&tar=cover',function(data){
				var d =JSON.parse(data)
				if(d){
					if(d.error){
						alert('فشل رفع الصوره')
					}else{
						var ht=$('<div style="display:inline-block;padding:2px;margin:2px;margin-top:2px;" class="border"><img style="max-width:24px;max-height:24px;"><a style="margin-left: 4px;padding:4px;" onclick="del_ico(this);" class="btn btn-danger fa fa-times">.</a></div>');
						ht.find('img').attr('src','/'+d.msg);
						ht.find('a').attr('pid',d.msg);
						$('.p-cover').append(ht); 
					}


				}else{
					alert('فشل رفع الصوره')
				}
			}); 
		}
		
			function s_banner(fn){

			$.get('cp.nd?cmd=addico&hs='+isstting+'&token='+token+'&pid='+fn+'&tar=banner',function(data){
				var d =JSON.parse(data)
				if(d){
					if(d.error){
						alert('فشل رفع الصوره')
					}else{
						$('.p-banner').attr('src','/site/'+d.msg.replace('banner/',''));
					}
				}else{
					alert('فشل رفع الصوره')
				}
			}); 
		}
		
			function s_logo(fn){
			$.get('cp.nd?cmd=addico&hs='+isstting+'&token='+token+'&pid='+fn+'&tar=logo',function(data){
				var d =JSON.parse(data)
				if(d){
					if(d.error){
						alert('فشل رفع الصوره')
					}else{
						$('.p-logo').attr('src','/site/'+d.msg.replace('logo/','')); 
					}

				}else{
					alert('فشل رفع الصوره')
				}
			}); 
		}
		function s_emo(fn){

			$.get('cp.nd?cmd=addico&token='+token+'&pid='+fn+'&tar=emo',function(data){
				var d =JSON.parse(data)
				if(d){
					if(d.error){
						alert('فشل رفع الصوره')
					}else{
						var ht=$('<div style="display:inline-block;padding:2px;margin:2px;margin-top:2px;" class="border"><img style="max-width:24px;max-height:24px;"><a style="margin-left: 4px;padding:4px;" onclick="del_ico(this);" class="btn btn-danger fa fa-times">.</a></div>');
						ht.find('img').attr('src','/'+d.msg);
						ht.find('a').attr('pid',d.msg);
						$('.p-emo').append(ht); 
					}
				}else{
					alert('فشل رفع الصوره')
				}
			});
		}
			function del_ico(btn){
				$.get('cp.nd?cmd=del_ico&token='+token+'&pid='+$(btn).attr('pid'),function(data){
				var d =JSON.parse(data)
				if(d){
					if(d.error){
						alert(d.msg)
					}else{
						$(btn).parent().remove();
					}
				}else{
					alert('فشل رفع الصوره')
				}

				//       if(d=='ok')
				//       else alert('فشل حذف الصوره')
				});
			}

			var giftsGitCache = [];
			var giftGitCategoriesCache = [];
			function giftGitTab() {
				giftGitLoad();
			}
			function giftGitLoad() {
				$.get('cp.nd?cmd=gifts_git_get&token=' + token, function (d) {
					var data = JSON.parse(d);
					if (isCpAccessDeniedPayload(data)) {
						showCpAccessDenied('#giftsgit');
						return;
					}
					if (data.err) {
						alert(data.msg || 'لا تملك صلاحية');
						return;
					}
					giftsGitCache = $.isArray(data.msg) ? data.msg : ($.isArray(data.msg && data.msg.gifts) ? data.msg.gifts : []);
					giftGitCategoriesCache = $.isArray(data.msg && data.msg.categories) ? data.msg.categories : ['افتراضي'];
					renderGiftGitCategories();
					renderGiftGitList();
				}).fail(function () {
					showCpAccessDenied('#giftsgit');
				});
			}
			function renderGiftGitCategories() {
				var select = $('#giftGitCategory');
				var list = $('#giftGitCategoriesList');
				select.empty();
				list.empty();
				if (!giftGitCategoriesCache.length) {
					giftGitCategoriesCache = ['افتراضي'];
				}
				$.each(giftGitCategoriesCache, function (_, category) {
					select.append('<option value="' + escapeAdminHtml(category) + '">' + escapeAdminHtml(category) + '</option>');
					var item = $('<span class="label label-primary" style="display:inline-block;margin:0 6px 6px 0;padding:7px 10px;"></span>');
					item.text(category);
					if (String(category) !== 'افتراضي') {
						var del = $('<span class="fa fa-times" style="margin-right:8px;cursor:pointer;"></span>');
						del.click(function () {
							if (!confirm('هل تريد حذف هذا القسم؟')) return;
							$.get('cp.nd?cmd=gift_category_del&token=' + token + '&category=' + encodeURIComponent(category), function (x) {
								var r = JSON.parse(x);
								if (isCpAccessDeniedPayload(r)) {
									showCpAccessDenied('#giftsgit');
									return;
								}
								if (r.err) {
									alert(r.msg || 'فشل حذف القسم');
									return;
								}
								giftGitLoad();
							}).fail(function () {
								showCpAccessDenied('#giftsgit');
							});
						});
						item.prepend(del);
					}
					list.append(item);
				});
			}
			function addGiftGitCategory() {
				var category = $.trim($('#giftGitCategoryNew').val() || '');
				if (!category) {
					alert('اكتب اسم القسم أولاً');
					return;
				}
				$.get('cp.nd?cmd=gift_category_add&token=' + token + '&category=' + encodeURIComponent(category), function (d) {
					var data = JSON.parse(d);
					if (isCpAccessDeniedPayload(data)) {
						showCpAccessDenied('#giftsgit');
						return;
					}
					if (data.err) {
						alert(data.msg || 'فشل إضافة القسم');
						return;
					}
					$('#giftGitCategoryNew').val('');
					giftGitLoad();
				}).fail(function () {
					showCpAccessDenied('#giftsgit');
				});
			}
			function renderGiftGitList() {
				var list = $('#giftGitList');
				list.empty();
				if (!giftsGitCache.length) {
					list.append("<div class='label label-default'>لا توجد هدايا</div>");
					return;
				}
				$.each(giftsGitCache, function (i, g) {
					var row = $('<div class="border" style="display:grid;grid-template-columns:60px minmax(120px,1fr) minmax(120px,1fr) 100px 44px 44px;align-items:center;gap:8px;padding:8px;margin-bottom:8px;background:#fff;border-radius:10px;"></div>');
					row.append('<img src="/gifts_git/' + g.file + '" style="width:52px;height:52px;object-fit:cover;border-radius:10px;">');
					row.append('<input type="text" value="' + escapeAdminHtml(String(g.name || '').trim() || String(g.file || '')) + '" placeholder="اسم الهدية" class="giftgit-name form-control">');
					var categorySelect = $('<select class="giftgit-category form-control"></select>');
					$.each(giftGitCategoriesCache, function (_, category) {
						categorySelect.append('<option value="' + escapeAdminHtml(category) + '">' + escapeAdminHtml(category) + '</option>');
					});
					categorySelect.val(String(g.category || 'افتراضي'));
					row.append(categorySelect);
					row.append('<input type="number" min="1" value="' + (parseInt(g.coin, 10) || 1) + '" style="width:100%;" class="giftgit-coin form-control">');
					row.append('<button class="btn btn-success fa fa-save" style="margin:0 2px;"></button>');
					row.append('<button class="btn btn-danger fa fa-times" style="margin:0 2px;"></button>');
					row.append('<div style="grid-column:2 / -1;color:#6b7c93;font-size:12px;">الملف: ' + escapeAdminHtml(String(g.file || '')) + '</div>');
					row.find('.btn-success').click(function () {
						var coin = parseInt(row.find('.giftgit-coin').val(), 10) || 1;
						var name = $.trim(row.find('.giftgit-name').val() || '');
						var category = $.trim(row.find('.giftgit-category').val() || '');
						$.get('cp.nd?cmd=gift_git_update&token=' + token + '&id=' + encodeURIComponent(g.id) + '&coin=' + coin + '&name=' + encodeURIComponent(name) + '&category=' + encodeURIComponent(category), function (x) {
							var r = JSON.parse(x);
							if (isCpAccessDeniedPayload(r)) {
								showCpAccessDenied('#giftsgit');
								return;
							}
							if (r.err) {
								alert(r.msg || 'فشل تعديل بيانات الهدية');
								return;
							}
							giftGitLoad();
						}).fail(function () {
							showCpAccessDenied('#giftsgit');
						});
					});
					row.find('.btn-danger').click(function () {
						if (!confirm('هل تريد حذف هذه الهدية؟')) return;
						$.get('cp.nd?cmd=gift_git_del&token=' + token + '&id=' + encodeURIComponent(g.id), function (x) {
							var r = JSON.parse(x);
							if (isCpAccessDeniedPayload(r)) {
								showCpAccessDenied('#giftsgit');
								return;
							}
							if (r.err) {
								alert(r.msg || 'فشل حذف الهدية');
								return;
							}
							giftGitLoad();
						}).fail(function () {
							showCpAccessDenied('#giftsgit');
						});
					});
					list.append(row);
				});
			}
			function addGiftGitUpload(btn) {
				var name = $.trim($('#giftGitName').val() || '');
				var category = $.trim($('#giftGitCategory').val() || '') || 'افتراضي';
				var coin = parseInt($('#giftGitCoin').val(), 10) || 1;
				sendfilea(btn, function (fn) {
					$.get('cp.nd?cmd=gift_git_add&token=' + token + '&pid=' + encodeURIComponent(fn) + '&coin=' + coin + '&name=' + encodeURIComponent(name) + '&category=' + encodeURIComponent(category), function (d) {
						var data = JSON.parse(d);
						if (isCpAccessDeniedPayload(data)) {
							showCpAccessDenied('#giftsgit');
							return;
						}
						if (data.err) {
							alert(data.msg || 'فشل إضافة الهدية');
							return;
						}
						$('#giftGitName').val('');
						$('#giftGitCategory').val(category);
						giftGitLoad();
					}).fail(function () {
						showCpAccessDenied('#giftsgit');
					});
				}, 'gifts_git');
			}

			var agentWalletDashboardCache = {
				agents: [],
				masterWallet: null,
				masterLedger: [],
				recentTopupSettlements: [],
				recentTopupAdminNotifications: [],
				recentTransfers: [],
				reportsSummary: null,
				topupPackages: [],
				pendingTopupOrders: [],
				recentTopupOrders: [],
				topupSettlementAgentFilter: '',
				topupSettlementPeriodFilter: 'all',
				topupSettlementSearch: ''
			};
			function formatAdminCoins(value) {
				var num = Math.max(0, parseInt(value, 10) || 0);
				try {
					return num.toLocaleString('en-US');
				} catch (e) {
					return String(num);
				}
			}
			function formatAdminDateTime(value) {
				var ts = parseInt(value, 10) || 0;
				if (!ts) return '-';
				try {
					if (typeof moment === 'function') {
						return moment(ts).format('YYYY-MM-DD HH:mm');
					}
				} catch (e) {}
				try {
					return new Date(ts).toLocaleString();
				} catch (e2) {
					return '-';
				}
			}
			function escapeAdminHtml(value) {
				return $('<div>').text(value == null ? '' : String(value)).html();
			}
			function formatAdminMoney(value, currency) {
				var amount = Number(value || 0);
				if (!isFinite(amount)) amount = 0;
				var text = (Math.round(amount * 100) / 100).toFixed(amount % 1 === 0 ? 0 : 2);
				return text + (currency ? (' ' + currency) : '');
			}
			function normalizeAdminCommissionType(value) {
				value = $.trim(String(value || '')).toLowerCase();
				if (value === 'percent' || value === 'fixed') {
					return value;
				}
				return 'spread';
			}
			function buildAdminCommissionLabel(agent) {
				var commissionType = normalizeAdminCommissionType(agent && agent.commission_type);
				var commissionValue = Number(agent && agent.commission_value || 0);
				if (!isFinite(commissionValue)) commissionValue = 0;
				if (commissionType === 'percent') {
					return 'العمولة: ' + ((commissionValue % 1 === 0) ? commissionValue.toFixed(0) : commissionValue.toFixed(2)) + '%';
				}
				if (commissionType === 'fixed') {
					return 'العمولة: قيمة ثابتة ' + formatAdminMoney(commissionValue, '');
				}
				return 'العمولة: قيمة إضافية ' + formatAdminMoney(commissionValue, '');
			}
			function buildAdminReportCurrency(report) {
				if (!report) {
					return '';
				}
				if (report.approved_currency_mixed) {
					return 'متعدد';
				}
				return report.approved_currency || '';
			}
			function resolveAdminSummaryCurrency(currency, isMixed) {
				if (isMixed) {
					return 'متعدد';
				}
				return currency || '';
			}
			function buildAdminOrderPriceSummary(order) {
				var basePrice = Number(order && order.package_price_local || 0);
				var finalPrice = Number(order && (order.customer_price_local != null ? order.customer_price_local : order.package_price_local) || 0);
				var profit = Number(order && (order.agent_profit_local != null ? order.agent_profit_local : (finalPrice - basePrice)) || 0);
				var currency = order && order.currency ? order.currency : '';
				var parts = ['السعر: ' + formatAdminMoney(finalPrice, currency)];
				if (Math.abs(finalPrice - basePrice) >= 0.0001) {
					parts.push('الأساسي: ' + formatAdminMoney(basePrice, currency));
				}
				if (Math.abs(profit) >= 0.0001) {
					parts.push('هامش الوكيل: ' + formatAdminMoney(profit, currency));
				}
				return parts.join(' | ');
			}
			function buildAdminTransferUnitPrice(row) {
				var coins = Number(row && row.coins_amount || 0);
				var total = Number(row && row.settlement_amount_local || 0);
				var currency = row && row.currency ? row.currency : '';
				if (!isFinite(coins) || coins <= 0 || !isFinite(total) || total <= 0) {
					return '';
				}
				return formatAdminMoney(total / coins, currency);
			}
			function getTopupOrderStatusLabel(status) {
				switch (String(status || '').toLowerCase()) {
					case 'approved': return 'تم الاعتماد';
					case 'rejected': return 'مرفوض';
					case 'cancelled': return 'ملغي';
					default: return 'بانتظار الاعتماد';
				}
			}
			function getTopupOrderStatusColor(status) {
				switch (String(status || '').toLowerCase()) {
					case 'approved': return '#15803d';
					case 'rejected': return '#b91c1c';
					case 'cancelled': return '#6b7280';
					default: return '#b36b00';
				}
			}
			function agentWalletTab() {
				loadAgentWalletDashboard();
			}
			function loadAgentWalletDashboard() {
				$.get('cp.nd?cmd=agent_wallet_dashboard&token=' + token + '&rnd=' + Date.now(), function (d) {
					var jq = JSON.parse(d || '{}');
					if (isCpAccessDeniedPayload(jq)) {
						showCpAccessDenied('#agentwallets');
						return;
					}
					if (jq.err) {
						alert(jq.msg || 'تعذر تحميل بيانات شحن الوكلاء');
						return;
					}
					agentWalletDashboardCache.masterWallet = jq.data && jq.data.masterWallet ? jq.data.masterWallet : null;
					agentWalletDashboardCache.agents = $.isArray(jq.data && jq.data.agents) ? jq.data.agents : [];
					agentWalletDashboardCache.masterLedger = $.isArray(jq.data && jq.data.masterLedger) ? jq.data.masterLedger : [];
					agentWalletDashboardCache.recentTopupSettlements = $.isArray(jq.data && jq.data.recentTopupSettlements) ? jq.data.recentTopupSettlements : [];
					agentWalletDashboardCache.recentTopupAdminNotifications = $.isArray(jq.data && jq.data.recentTopupAdminNotifications) ? jq.data.recentTopupAdminNotifications : [];
					agentWalletDashboardCache.recentTransfers = $.isArray(jq.data && jq.data.recentTransfers) ? jq.data.recentTransfers : [];
					agentWalletDashboardCache.reportsSummary = jq.data && jq.data.reportsSummary ? jq.data.reportsSummary : null;
					agentWalletDashboardCache.topupPackages = $.isArray(jq.data && jq.data.topupPackages) ? jq.data.topupPackages : [];
					agentWalletDashboardCache.pendingTopupOrders = $.isArray(jq.data && jq.data.pendingTopupOrders) ? jq.data.pendingTopupOrders : [];
					agentWalletDashboardCache.recentTopupOrders = $.isArray(jq.data && jq.data.recentTopupOrders) ? jq.data.recentTopupOrders : [];
					renderAgentWalletDashboard();
				}).fail(function () {
					showCpAccessDenied('#agentwallets');
				});
			}
			function renderAgentWalletDashboard() {
				var masterWallet = agentWalletDashboardCache.masterWallet || {};
				$('#masterWalletBalance').text(formatAdminCoins(masterWallet.balance_coins) + ' coin');
				$('#masterWalletStatus').text(masterWallet.status || 'active');
				renderAgentWalletReportsSummary();
				renderAgentWalletAgents();
				renderMasterWalletLedger();
				renderAgentWalletTransfers();
				renderTopupSettlementLedger();
				renderTopupAdminNotifications();
				renderAgentWalletAgentsSelect();
				renderTopupPackagesAdmin();
				renderPendingTopupOrdersAdmin();
				renderRecentTopupOrdersAdmin();
			}
			function getAdminPeriodStart(periodKey) {
				var now = Date.now();
				var current = new Date(now);
				if (periodKey === 'today') {
					return new Date(current.getFullYear(), current.getMonth(), current.getDate()).getTime();
				}
				if (periodKey === '7d') {
					return now - (7 * 24 * 60 * 60 * 1000);
				}
				if (periodKey === '30d') {
					return now - (30 * 24 * 60 * 60 * 1000);
				}
				return 0;
			}
			function getFilteredTopupSettlements() {
				var rows = $.isArray(agentWalletDashboardCache.recentTopupSettlements) ? agentWalletDashboardCache.recentTopupSettlements : [];
				var agentFilter = String(agentWalletDashboardCache.topupSettlementAgentFilter || '').trim();
				var periodFilter = String(agentWalletDashboardCache.topupSettlementPeriodFilter || 'all').trim().toLowerCase();
				var search = String(agentWalletDashboardCache.topupSettlementSearch || '').trim().toLowerCase();
				var periodStart = getAdminPeriodStart(periodFilter);
				return $.grep(rows, function (row) {
					var passAgent = !agentFilter || String(row && row.agent_id || '') === agentFilter;
					var passPeriod = !periodStart || ((parseInt(row && row.created_at, 10) || 0) >= periodStart);
					var haystack = [
						row && row.order_no || '',
						row && row.agent_name || '',
						row && row.package_title || '',
						row && row.user_idreg ? ('#' + row.user_idreg) : ''
					].join(' ').toLowerCase();
					var passSearch = !search || haystack.indexOf(search) !== -1;
					return passAgent && passPeriod && passSearch;
				});
			}
			function renderTopupSettlementFilters() {
				var select = $('#topupSettlementAgentFilter');
				var currentValue = String(agentWalletDashboardCache.topupSettlementAgentFilter || '');
				var grouped = {};
				select.empty();
				select.append('<option value="">كل الوكلاء</option>');
				$.each(agentWalletDashboardCache.recentTopupSettlements || [], function (_, row) {
					var key = String(row && row.agent_id || '');
					if (!key || grouped[key]) {
						return;
					}
					grouped[key] = true;
					select.append('<option value="' + escapeAdminHtml(key) + '">' + escapeAdminHtml(row.agent_name || ('وكيل #' + key)) + '</option>');
				});
				select.val(currentValue);
				$('#topupSettlementPeriodFilter').val(agentWalletDashboardCache.topupSettlementPeriodFilter || 'all');
				$('#topupSettlementSearch').val(agentWalletDashboardCache.topupSettlementSearch || '');
			}
			function onTopupSettlementFilterChange() {
				agentWalletDashboardCache.topupSettlementAgentFilter = $('#topupSettlementAgentFilter').val() || '';
				agentWalletDashboardCache.topupSettlementPeriodFilter = $('#topupSettlementPeriodFilter').val() || 'all';
				agentWalletDashboardCache.topupSettlementSearch = $('#topupSettlementSearch').val() || '';
				renderTopupSettlementLedger();
			}
			function csvEscapeAdmin(value) {
				var text = String(value == null ? '' : value);
				if (/[",\n]/.test(text)) {
					return '"' + text.replace(/"/g, '""') + '"';
				}
				return text;
			}
			function exportTopupSettlementsCsv() {
				var rows = getFilteredTopupSettlements();
				if (!rows.length) {
					alert('لا توجد تسويات مطابقة للتصدير');
					return;
				}
				var csvRows = [
					['Order No', 'Agent', 'Package', 'Coins', 'Customer Price', 'Site Share', 'Agent Profit', 'Currency', 'Processed By', 'Created At', 'Note']
				];
				$.each(rows, function (_, row) {
					csvRows.push([
						row.order_no || '',
						row.agent_name || '',
						row.package_title || '',
						parseInt(row.package_coins, 10) || 0,
						Number(row.customer_price_local || 0),
						Number(row.site_share_local || 0),
						Number(row.agent_profit_local || 0),
						row.currency || '',
						row.processed_by || '',
						formatAdminDateTime(row.created_at),
						row.note || ''
					]);
				});
				var csv = $.map(csvRows, function (row) {
					return $.map(row, csvEscapeAdmin).join(',');
				}).join('\r\n');
				var blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
				var url = URL.createObjectURL(blob);
				var link = document.createElement('a');
				link.href = url;
				link.download = 'topup-settlements-' + (agentWalletDashboardCache.topupSettlementPeriodFilter || 'all') + '.csv';
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
				setTimeout(function () {
					URL.revokeObjectURL(url);
				}, 1500);
			}
			function renderAgentWalletReportsSummary() {
				var wrap = $('#agentWalletReportsSummary');
				var summary = agentWalletDashboardCache.reportsSummary || {};
				var fundingCurrency = resolveAdminSummaryCurrency(summary.funding_currency, summary.funding_currency_mixed);
				var salesCurrency = resolveAdminSummaryCurrency(summary.sales_currency, summary.sales_currency_mixed);
				var cards = [
					{ label: 'الوكلاء النشطون', value: String(parseInt(summary.active_agents_total, 10) || 0) + ' / ' + String(parseInt(summary.agents_total, 10) || 0) },
					{ label: 'الطلبات المعلقة', value: String(parseInt(summary.pending_orders_total, 10) || 0) },
					{ label: 'مبيعات اليوم', value: formatAdminCoins(summary.approved_coins_today || 0) + ' coin' },
					{ label: 'مبيعات الشهر', value: formatAdminCoins(summary.approved_coins_month || 0) + ' coin' },
					{ label: 'إجمالي التمويل', value: formatAdminCoins(summary.funded_coins_total || 0) + ' coin' },
					{ label: 'بيعك للوكلاء', value: formatAdminMoney(summary.funded_value_total_local || 0, fundingCurrency) },
					{ label: 'تحصيل العملاء اليوم', value: formatAdminMoney(summary.customer_sales_today_local || 0, salesCurrency) },
					{ label: 'تحصيل العملاء الشهر', value: formatAdminMoney(summary.customer_sales_month_local || 0, salesCurrency) },
					{ label: 'هامشك اليوم', value: formatAdminMoney(summary.owner_share_today_local || 0, salesCurrency) },
					{ label: 'هامشك هذا الشهر', value: formatAdminMoney(summary.owner_share_month_local || 0, salesCurrency) },
					{ label: 'هامش الوكلاء هذا الشهر', value: formatAdminMoney(summary.agent_profit_month_local || 0, salesCurrency) },
					{ label: 'أفضل وكيل لهامشك', value: (summary.best_owner_share_agent_name || '-') + ' | ' + formatAdminMoney(summary.best_owner_share_month_local || 0, salesCurrency) },
					{ label: 'أفضل وكيل ربحًا', value: (summary.best_agent_profit_agent_name || '-') + ' | ' + formatAdminMoney(summary.best_agent_profit_month_local || 0, salesCurrency) },
					{ label: 'متوسط سعر بيع coin', value: formatAdminMoney(summary.funded_avg_unit_price_local || 0, fundingCurrency) },
					{ label: 'إجمالي أرصدة الوكلاء', value: formatAdminCoins(summary.wallet_balance_total || 0) + ' coin' }
				];
				wrap.empty();
				$.each(cards, function (_, card) {
					var node = $('<div class="border" style="padding:12px;border-radius:16px;background:#fff;min-height:88px;"></div>');
					node.append('<div style="font-size:12px;color:#5f738e;">' + escapeAdminHtml(card.label || '-') + '</div>');
					node.append('<div style="font-size:22px;font-weight:800;color:#163252;margin-top:10px;">' + escapeAdminHtml(card.value || '0') + '</div>');
					wrap.append(node);
				});
			}
			function renderAgentWalletAgentsSelect() {
				var select = $('#agentTransferAgentId');
				select.empty();
				if (!agentWalletDashboardCache.agents.length) {
					select.append('<option value="">لا يوجد وكلاء</option>');
					return;
				}
				select.append('<option value="">اختر الوكيل</option>');
				$.each(agentWalletDashboardCache.agents, function (_, agent) {
					select.append('<option value="' + agent.id + '">' + (agent.name || ('وكيل #' + agent.id)) + ' - ' + formatAdminCoins(agent.wallet_balance_coins) + ' coin</option>');
				});
			}
			function renderAgentWalletAgents() {
				var list = $('#agentWalletAgentsList');
				list.empty();
				if (!agentWalletDashboardCache.agents.length) {
					list.append("<div class='label label-default'>لا يوجد وكلاء بعد</div>");
					return;
				}
				$.each(agentWalletDashboardCache.agents, function (_, agent) {
					var report = agent && agent.report ? agent.report : {};
					var reportCurrency = buildAdminReportCurrency(report);
					var fundingCurrency = resolveAdminSummaryCurrency(report.funding_currency, report.funding_currency_mixed);
					var nextStatus = agent.status === 'active' ? 'suspended' : 'active';
					var toggleLabel = agent.status === 'active' ? 'إيقاف' : 'تفعيل';
					var row = $('<div class="border" style="padding:12px;border-radius:18px;background:#fff;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;"></div>');
					var meta = $('<div style="min-width:260px;"></div>');
					meta.append('<div style="font-weight:800;color:#163252;">' + (agent.name || '-') + ' <span class="label label-info" style="margin-right:6px;">' + (agent.code || '-') + '</span></div>');
					meta.append('<div style="color:#5f738e;font-size:12px;margin-top:6px;">' + (agent.username || '-') + ' | ' + (agent.country_code || '-') + ' | ' + (agent.city || '-') + '</div>');
					meta.append('<div style="color:#5f738e;font-size:12px;margin-top:4px;">الرصيد: ' + formatAdminCoins(agent.wallet_balance_coins) + ' coin | الحالة: ' + (agent.status || '-') + '</div>');
					meta.append('<div style="color:#14517d;font-size:12px;margin-top:4px;">مبيعات اليوم: ' + formatAdminCoins(report.approved_coins_today || 0) + ' coin | هذا الشهر: ' + formatAdminCoins(report.approved_coins_month || 0) + ' coin</div>');
					meta.append('<div style="color:#14517d;font-size:12px;margin-top:4px;">هامش صاحب الشات اليوم: ' + formatAdminMoney(report.owner_share_today_local || 0, reportCurrency) + ' | هذا الشهر: ' + formatAdminMoney(report.owner_share_month_local || 0, reportCurrency) + '</div>');
					meta.append('<div style="color:#14517d;font-size:12px;margin-top:4px;">هامش الوكيل اليوم: ' + formatAdminMoney(report.approved_profit_today_local || 0, reportCurrency) + ' | هذا الشهر: ' + formatAdminMoney(report.approved_profit_month_local || 0, reportCurrency) + '</div>');
					meta.append('<div style="color:#5f738e;font-size:12px;margin-top:4px;">بعت له: ' + formatAdminMoney(report.funded_value_total_local || 0, fundingCurrency) + ' | متوسط coin: ' + formatAdminMoney(report.funded_avg_unit_price_local || 0, fundingCurrency) + '</div>');
					meta.append('<div style="color:#5f738e;font-size:12px;margin-top:4px;">تحصيل العملاء هذا الشهر: ' + formatAdminMoney(report.approved_sales_value_month_local || 0, reportCurrency) + ' | التمويل الإجمالي: ' + formatAdminCoins(report.funded_coins_total || 0) + ' coin</div>');
					meta.append('<div style="color:#5f738e;font-size:12px;margin-top:4px;">الطلبات المعتمدة: ' + formatAdminCoins(report.approved_orders_total || 0) + ' | المعلقة: ' + formatAdminCoins(report.pending_orders_total || 0) + '</div>');
					meta.append('<div style="color:#5f738e;font-size:12px;margin-top:4px;">' + escapeAdminHtml(buildAdminCommissionLabel(agent)) + '</div>');
					row.append(meta);
					var actions = $('<div style="display:flex;gap:8px;flex-wrap:wrap;"></div>');
					var toggleBtn = $('<button class="btn ' + (agent.status === 'active' ? 'btn-warning' : 'btn-success') + '" type="button">' + toggleLabel + '</button>');
					var commissionType = $('<select class="form-control" style="width:150px;"><option value="spread">عمولة إضافية</option><option value="percent">نسبة</option><option value="fixed">عمولة ثابتة</option></select>');
					var commissionValue = $('<input class="form-control" type="number" min="0" step="0.01" style="width:130px;" placeholder="العمولة">');
					var saveCommissionBtn = $('<button class="btn btn-primary" type="button">حفظ العمولة</button>');
					commissionType.val(normalizeAdminCommissionType(agent.commission_type));
					commissionValue.val(agent.commission_value || 0);
					toggleBtn.on('click', function () {
						toggleAgentWalletStatus(agent.id, nextStatus);
					});
					saveCommissionBtn.on('click', function () {
						saveAgentWalletCommission(agent.id, commissionType.val(), commissionValue.val());
					});
					actions.append(toggleBtn).append(commissionType).append(commissionValue).append(saveCommissionBtn);
					row.append(actions);
					list.append(row);
				});
			}
			function renderMasterWalletLedger() {
				var list = $('#masterWalletLedgerList');
				list.empty();
				if (!agentWalletDashboardCache.masterLedger.length) {
					list.append("<div class='label label-default'>لا توجد حركات بعد</div>");
					return;
				}
				$.each(agentWalletDashboardCache.masterLedger, function (_, row) {
					var amount = parseInt(row.amount, 10) || 0;
					var sign = amount >= 0 ? '+' : '';
					var color = amount >= 0 ? '#15803d' : '#b91c1c';
					var item = $('<div class="border" style="padding:10px;border-radius:16px;background:#fff;"></div>');
					item.append('<div style="font-weight:700;color:#163252;">' + (row.event_type || '-') + ' <span style="color:' + color + ';margin-right:8px;">' + sign + formatAdminCoins(amount) + '</span></div>');
					item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">قبل: ' + formatAdminCoins(row.before_balance) + ' | بعد: ' + formatAdminCoins(row.after_balance) + '</div>');
					item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + formatAdminDateTime(row.created_at) + (row.note ? (' | ' + row.note) : '') + '</div>');
					list.append(item);
				});
			}
			function renderAgentWalletTransfers() {
				var list = $('#agentWalletTransfersList');
				list.empty();
				if (!agentWalletDashboardCache.recentTransfers.length) {
					list.append("<div class='label label-default'>لا توجد تحويلات بعد</div>");
					return;
				}
				$.each(agentWalletDashboardCache.recentTransfers, function (_, row) {
					var item = $('<div class="border" style="padding:10px;border-radius:16px;background:#fff;"></div>');
					item.append('<div style="font-weight:700;color:#163252;">' + (row.agent_name || ('وكيل #' + row.agent_id)) + ' <span class="label label-success" style="margin-right:8px;">' + formatAdminCoins(row.coins_amount) + ' coin</span></div>');
					item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + formatAdminDateTime(row.created_at) + (row.currency ? (' | ' + row.currency) : '') + (row.settlement_amount_local ? (' | ' + formatAdminMoney(row.settlement_amount_local, row.currency || '')) : '') + (buildAdminTransferUnitPrice(row) ? (' | متوسط coin: ' + buildAdminTransferUnitPrice(row)) : '') + '</div>');
					if (row.note) {
						item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + row.note + '</div>');
					}
					list.append(item);
				});
			}
			function renderTopupSettlementLedger() {
				var summaryWrap = $('#topupSettlementSummary');
				var groupsWrap = $('#topupSettlementAgentGroups');
				var list = $('#topupSettlementList');
				var rows = getFilteredTopupSettlements();
				var siteShareTotal = 0;
				var agentProfitTotal = 0;
				var customerSalesTotal = 0;
				var approvedOrdersTotal = 0;
				var currency = '';
				renderTopupSettlementFilters();
				summaryWrap.empty();
				groupsWrap.empty();
				list.empty();
				if (!rows.length) {
					summaryWrap.append('<div class="label label-default">لا توجد تسويات شحن بعد</div>');
					return;
				}
				$.each(rows, function (_, row) {
					approvedOrdersTotal += 1;
					siteShareTotal += Number(row.site_share_local || 0);
					agentProfitTotal += Number(row.agent_profit_local || 0);
					customerSalesTotal += Number(row.customer_price_local || 0);
					if (!currency && row.currency) {
						currency = row.currency;
					}
				});
				$.each([
					{ label: 'الطلبات المعتمدة', value: approvedOrdersTotal },
					{ label: 'تحصيل العملاء', value: formatAdminMoney(customerSalesTotal, currency) },
					{ label: 'نصيب الموقع', value: formatAdminMoney(siteShareTotal, currency) },
					{ label: 'ربح الوكلاء', value: formatAdminMoney(agentProfitTotal, currency) }
				], function (_, card) {
					var node = $('<div class="border" style="padding:12px;border-radius:16px;background:#fff;min-height:88px;"></div>');
					node.append('<div style="font-size:12px;color:#5f738e;">' + escapeAdminHtml(card.label || '-') + '</div>');
					node.append('<div style="font-size:22px;font-weight:800;color:#163252;margin-top:10px;">' + escapeAdminHtml(card.value || '0') + '</div>');
					summaryWrap.append(node);
				});
				(function renderSettlementGroups() {
					var grouped = {};
					$.each(rows, function (_, row) {
						var key = String(row && row.agent_id || '');
						if (!grouped[key]) {
							grouped[key] = {
								agent_name: row.agent_name || ('وكيل #' + key),
								count: 0,
								customer: 0,
								site: 0,
								profit: 0,
								currency: row.currency || ''
							};
						}
						grouped[key].count += 1;
						grouped[key].customer += Number(row.customer_price_local || 0);
						grouped[key].site += Number(row.site_share_local || 0);
						grouped[key].profit += Number(row.agent_profit_local || 0);
					});
					$.each(grouped, function (_, group) {
						var card = $('<div class="border" style="padding:12px;border-radius:16px;background:#fff;"></div>');
						card.append('<div style="font-weight:800;color:#163252;">' + escapeAdminHtml(group.agent_name || '-') + '</div>');
						card.append('<div style="font-size:12px;color:#5f738e;margin-top:6px;">عدد التسويات: ' + escapeAdminHtml(String(group.count || 0)) + '</div>');
						card.append('<div style="font-size:12px;color:#14517d;margin-top:4px;">تحصيل العملاء: ' + escapeAdminHtml(formatAdminMoney(group.customer || 0, group.currency || '')) + '</div>');
						card.append('<div style="font-size:12px;color:#15803d;margin-top:4px;">نصيب الموقع: ' + escapeAdminHtml(formatAdminMoney(group.site || 0, group.currency || '')) + '</div>');
						card.append('<div style="font-size:12px;color:#b36b00;margin-top:4px;">ربح الوكيل: ' + escapeAdminHtml(formatAdminMoney(group.profit || 0, group.currency || '')) + '</div>');
						groupsWrap.append(card);
					});
				})();
				$.each(rows, function (_, row) {
					var item = $('<div class="border" style="padding:12px;border-radius:16px;background:#fff;"></div>');
					var details = $('<div style="display:none;margin-top:8px;padding:10px;border-radius:12px;background:#f7fbff;border:1px solid #d8eaf6;"></div>');
					var detailsBtn = $('<button class="btn btn-default" type="button" style="margin-top:8px;">عرض التفاصيل</button>');
					item.append('<div style="font-weight:800;color:#163252;">' + escapeAdminHtml(row.order_no || ('طلب #' + row.order_id)) + ' <span class="label label-primary" style="margin-right:8px;">' + escapeAdminHtml(row.package_title || '-') + '</span></div>');
					item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">الوكيل: ' + escapeAdminHtml(row.agent_name || ('وكيل #' + row.agent_id)) + ' | المستخدم: ' + escapeAdminHtml(row.user_idreg ? ('#' + row.user_idreg) : '-') + ' | الباقة: ' + formatAdminCoins(row.package_coins || 0) + ' coin</div>');
					item.append('<div style="font-size:12px;color:#14517d;margin-top:4px;">سعر البيع: ' + escapeAdminHtml(formatAdminMoney(row.customer_price_local || 0, row.currency || '')) + ' | نصيب الموقع: ' + escapeAdminHtml(formatAdminMoney(row.site_share_local || 0, row.currency || '')) + ' | ربح الوكيل: ' + escapeAdminHtml(formatAdminMoney(row.agent_profit_local || 0, row.currency || '')) + '</div>');
					item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeAdminHtml(formatAdminDateTime(row.created_at)) + ' | المعتمد بواسطة: ' + escapeAdminHtml(row.processed_by || '-') + '</div>');
					if (row.note) {
						item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeAdminHtml(row.note) + '</div>');
					}
					details.append('<div style="font-size:12px;color:#163252;line-height:1.9;">رقم الطلب: ' + escapeAdminHtml(row.order_no || '-') + '<br>الوكيل: ' + escapeAdminHtml(row.agent_name || ('وكيل #' + row.agent_id)) + '<br>المستخدم: ' + escapeAdminHtml(row.user_idreg ? ('#' + row.user_idreg) : '-') + '<br>الباقة: ' + escapeAdminHtml(row.package_title || '-') + ' | ' + escapeAdminHtml(formatAdminCoins(row.package_coins || 0)) + ' coin<br>العملة: ' + escapeAdminHtml(row.currency || '-') + '<br>المعتمد بواسطة: ' + escapeAdminHtml(row.processed_by || '-') + '</div>');
					detailsBtn.on('click', function () {
						var isVisible = details.is(':visible');
						details.toggle(!isVisible);
						$(this).text(isVisible ? 'عرض التفاصيل' : 'إخفاء التفاصيل');
					});
					item.append(detailsBtn);
					item.append(details);
					list.append(item);
				});
			}
			function getTopupAdminNotificationTone(eventType) {
				switch (String(eventType || '').toLowerCase()) {
					case 'approved': return { color: '#15803d', badge: 'label-success', label: 'تم الاعتماد' };
					case 'rejected': return { color: '#b91c1c', badge: 'label-danger', label: 'مرفوض' };
					case 'expired': return { color: '#6b7280', badge: 'label-default', label: 'انتهت المهلة' };
					case 'created': return { color: '#b36b00', badge: 'label-warning', label: 'طلب جديد' };
					default: return { color: '#14517d', badge: 'label-info', label: 'تحديث' };
				}
			}
			function renderTopupAdminNotifications() {
				var summaryWrap = $('#topupAdminNotificationsSummary');
				var list = $('#topupAdminNotificationsList');
				var rows = $.isArray(agentWalletDashboardCache.recentTopupAdminNotifications) ? agentWalletDashboardCache.recentTopupAdminNotifications : [];
				var counts = { created: 0, approved: 0, rejected: 0, expired: 0 };
				summaryWrap.empty();
				list.empty();
				if (!rows.length) {
					summaryWrap.append('<div class="label label-default">لا توجد تنبيهات شحن بعد</div>');
					return;
				}
				$.each(rows, function (_, row) {
					var key = String(row && row.event_type || '').toLowerCase();
					if (counts[key] != null) {
						counts[key] += 1;
					}
				});
				$.each([
					{ label: 'طلبات جديدة', value: counts.created },
					{ label: 'تم اعتمادها', value: counts.approved },
					{ label: 'مرفوضة', value: counts.rejected },
					{ label: 'منتهية المهلة', value: counts.expired }
				], function (_, card) {
					var node = $('<div class="border" style="padding:12px;border-radius:16px;background:#fff;min-height:88px;"></div>');
					node.append('<div style="font-size:12px;color:#5f738e;">' + escapeAdminHtml(card.label || '-') + '</div>');
					node.append('<div style="font-size:22px;font-weight:800;color:#163252;margin-top:10px;">' + escapeAdminHtml(String(card.value || 0)) + '</div>');
					summaryWrap.append(node);
				});
				$.each(rows, function (_, row) {
					var tone = getTopupAdminNotificationTone(row && row.event_type);
					var item = $('<div class="border" style="padding:12px;border-radius:16px;background:#fff;"></div>');
					var userName = row.user_topic || row.user_username || (row.user_idreg ? ('#' + row.user_idreg) : '-');
					item.append('<div style="font-weight:800;color:#163252;">' + escapeAdminHtml(row.order_no || ('طلب #' + row.order_id)) + ' <span class="label ' + tone.badge + '" style="margin-right:8px;">' + escapeAdminHtml(tone.label) + '</span></div>');
					item.append('<div style="font-size:12px;color:' + tone.color + ';margin-top:4px;">المستخدم: ' + escapeAdminHtml(userName) + ' | الوكيل: ' + escapeAdminHtml(row.agent_name || ('وكيل #' + row.agent_id)) + ' | الباقة: ' + escapeAdminHtml(row.package_title || '-') + '</div>');
					item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeAdminHtml(formatAdminDateTime(row.created_at)) + ' | الحالة الحالية: ' + escapeAdminHtml(getTopupOrderStatusLabel(row.order_status || row.new_status || 'pending')) + '</div>');
					if (row.note) {
						item.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeAdminHtml(row.note) + '</div>');
					}
					list.append(item);
				});
			}
			function printTopupSettlementsReport() {
				var rows = getFilteredTopupSettlements();
				var agentLabel = $('#topupSettlementAgentFilter option:selected').text() || 'كل الوكلاء';
				var periodLabel = $('#topupSettlementPeriodFilter option:selected').text() || 'كل الفترة';
				var siteShareTotal = 0;
				var agentProfitTotal = 0;
				var customerSalesTotal = 0;
				var currency = '';
				var printWindow;
				if (!rows.length) {
					alert('لا توجد تسويات مطابقة للطباعة');
					return;
				}
				$.each(rows, function (_, row) {
					siteShareTotal += Number(row.site_share_local || 0);
					agentProfitTotal += Number(row.agent_profit_local || 0);
					customerSalesTotal += Number(row.customer_price_local || 0);
					if (!currency && row.currency) {
						currency = row.currency;
					}
				});
				printWindow = window.open('', '_blank', 'width=1100,height=760');
				if (!printWindow) {
					alert('تعذر فتح نافذة الطباعة');
					return;
				}
				printWindow.document.write(
					'<html dir="rtl"><head><meta charset="utf-8"><title>تقرير تسويات الشحن</title>' +
					'<style>body{font-family:Tahoma,Arial,sans-serif;padding:24px;color:#163252}h1{margin:0 0 14px}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #d8eaf6;padding:10px;text-align:right;font-size:13px}th{background:#f7fbff}.box{border:1px solid #d8eaf6;border-radius:14px;padding:12px;margin-bottom:16px;background:#fff}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.muted{color:#5f738e;font-size:12px}</style></head><body>' +
					'<h1>تقرير تسويات الشحن</h1>' +
					'<div class="box">الوكيل: ' + escapeAdminHtml(agentLabel) + '<br>الفترة: ' + escapeAdminHtml(periodLabel) + '<br>عدد التسويات: ' + escapeAdminHtml(String(rows.length)) + '</div>' +
					'<div class="grid">' +
						'<div class="box"><div class="muted">تحصيل العملاء</div><div><strong>' + escapeAdminHtml(formatAdminMoney(customerSalesTotal, currency)) + '</strong></div></div>' +
						'<div class="box"><div class="muted">نصيب الموقع</div><div><strong>' + escapeAdminHtml(formatAdminMoney(siteShareTotal, currency)) + '</strong></div></div>' +
						'<div class="box"><div class="muted">ربح الوكلاء</div><div><strong>' + escapeAdminHtml(formatAdminMoney(agentProfitTotal, currency)) + '</strong></div></div>' +
						'<div class="box"><div class="muted">عدد الطلبات</div><div><strong>' + escapeAdminHtml(String(rows.length)) + '</strong></div></div>' +
					'</div>' +
					'<table><thead><tr><th>رقم الطلب</th><th>الوكيل</th><th>الباقة</th><th>سعر البيع</th><th>نصيب الموقع</th><th>ربح الوكيل</th><th>المعتمد بواسطة</th><th>التاريخ</th></tr></thead><tbody>' +
					$.map(rows, function (row) {
						return '<tr>' +
							'<td>' + escapeAdminHtml(row.order_no || '') + '</td>' +
							'<td>' + escapeAdminHtml(row.agent_name || ('وكيل #' + row.agent_id)) + '</td>' +
							'<td>' + escapeAdminHtml(row.package_title || '') + ' | ' + escapeAdminHtml(formatAdminCoins(row.package_coins || 0)) + ' coin</td>' +
							'<td>' + escapeAdminHtml(formatAdminMoney(row.customer_price_local || 0, row.currency || '')) + '</td>' +
							'<td>' + escapeAdminHtml(formatAdminMoney(row.site_share_local || 0, row.currency || '')) + '</td>' +
							'<td>' + escapeAdminHtml(formatAdminMoney(row.agent_profit_local || 0, row.currency || '')) + '</td>' +
							'<td>' + escapeAdminHtml(row.processed_by || '-') + '</td>' +
							'<td>' + escapeAdminHtml(formatAdminDateTime(row.created_at)) + '</td>' +
						'</tr>';
					}).join('') +
					'</tbody></table></body></html>'
				);
				printWindow.document.close();
				printWindow.focus();
				setTimeout(function () {
					printWindow.print();
				}, 250);
			}
			$(document).on('change', '#topupSettlementAgentFilter, #topupSettlementPeriodFilter', onTopupSettlementFilterChange);
			$(document).on('input', '#topupSettlementSearch', onTopupSettlementFilterChange);
			window.exportTopupSettlementsCsv = exportTopupSettlementsCsv;
			window.printTopupSettlementsReport = printTopupSettlementsReport;
			function resetTopupPackageForm(packageRow) {
				var pkg = packageRow || {};
				$('#topupPackageId').val(pkg.id || '');
				$('#topupPackageTitle').val(pkg.title || '');
				$('#topupPackageCoins').val(pkg.coins_amount || 1000);
				$('#topupPackagePrice').val(pkg.price_local || 0);
				$('#topupPackageCurrency').val(pkg.currency || '');
				$('#topupPackageCountry').val(pkg.country_code || '');
				$('#topupPackageCity').val(pkg.city || '');
				$('#topupPackageSort').val(pkg.sort_order || 0);
				$('#topupPackageNotes').val(pkg.notes || '');
			}
			function renderTopupPackagesAdmin() {
				var list = $('#topupPackagesList');
				list.empty();
				if (!agentWalletDashboardCache.topupPackages.length) {
					list.append("<div class='label label-default'>لا توجد باقات شحن بعد</div>");
					return;
				}
				$.each(agentWalletDashboardCache.topupPackages, function (_, pkg) {
					var row = $('<div class="border" style="padding:10px;border-radius:16px;background:#fff;display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between;"></div>');
					var meta = $('<div style="min-width:260px;"></div>');
					meta.append('<div style="font-weight:800;color:#163252;">' + escapeAdminHtml(pkg.title || ('باقة #' + pkg.id)) + ' <span class="label ' + (pkg.is_active ? 'label-success' : 'label-default') + '" style="margin-right:6px;">' + (pkg.is_active ? 'مفعلة' : 'موقفة') + '</span></div>');
					meta.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + formatAdminCoins(pkg.coins_amount) + ' coin' + (pkg.price_local ? (' | ' + formatAdminMoney(pkg.price_local, pkg.currency || '')) : '') + '</div>');
					meta.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeAdminHtml(pkg.country_code || 'ALL') + (pkg.city ? (' | ' + escapeAdminHtml(pkg.city)) : '') + ' | sort: ' + (pkg.sort_order || 0) + '</div>');
					if (pkg.notes) {
						meta.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeAdminHtml(pkg.notes) + '</div>');
					}
					row.append(meta);
					var actions = $('<div style="display:flex;gap:8px;flex-wrap:wrap;"></div>');
					var editBtn = $('<button class="btn btn-primary" type="button">تعديل</button>');
					editBtn.on('click', function () {
						resetTopupPackageForm(pkg);
					});
					var toggleBtn = $('<button class="btn ' + (pkg.is_active ? 'btn-warning' : 'btn-success') + '" type="button">' + (pkg.is_active ? 'إيقاف' : 'تفعيل') + '</button>');
					toggleBtn.on('click', function () {
						toggleTopupPackageStatus(pkg.id, !pkg.is_active);
					});
					actions.append(editBtn).append(toggleBtn);
					row.append(actions);
					list.append(row);
				});
			}
			function renderPendingTopupOrdersAdmin() {
				var list = $('#pendingTopupOrdersList');
				list.empty();
				if (!agentWalletDashboardCache.pendingTopupOrders.length) {
					list.append("<div class='label label-default'>لا توجد طلبات معلقة</div>");
					return;
				}
				$.each(agentWalletDashboardCache.pendingTopupOrders, function (_, order) {
					var row = $('<div class="border" style="padding:10px;border-radius:16px;background:#fff;"></div>');
					var receiptUrl = order.receipt_path ? encodeURI(String(order.receipt_path || '')) : '';
					row.append('<div style="font-weight:800;color:#163252;">' + escapeAdminHtml(order.order_no || ('طلب #' + order.id)) + ' <span style="color:' + getTopupOrderStatusColor(order.status) + ';margin-right:8px;">' + getTopupOrderStatusLabel(order.status) + '</span></div>');
					row.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">المستخدم: ' + escapeAdminHtml(order.user_topic || order.user_username || '-') + ' | الوكيل: ' + escapeAdminHtml(order.agent_name || '-') + '</div>');
					row.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeAdminHtml(order.package_title || '-') + ' | ' + formatAdminCoins(order.package_coins) + ' coin' + (order.currency ? (' | ' + escapeAdminHtml(buildAdminOrderPriceSummary(order))) : '') + '</div>');
					row.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + formatAdminDateTime(order.requested_at) + (order.payment_reference ? (' | المرجع: ' + escapeAdminHtml(order.payment_reference)) : '') + '</div>');
					if (order.payment_method_name || order.payment_method_account_name || order.payment_method_identifier) {
						row.append('<div style="font-size:12px;color:#14517d;margin-top:4px;">وسيلة الدفع: ' + escapeAdminHtml([order.payment_method_name || '', order.payment_method_account_name || '', order.payment_method_identifier || ''].filter(Boolean).join(' | ')) + '</div>');
					}
					if (receiptUrl) {
						row.append('<div style="font-size:12px;color:#14517d;margin-top:4px;"><a href="' + receiptUrl + '" target="_blank" rel="noopener">عرض سند الدفع</a></div>');
						row.append('<div style="margin-top:6px;"><a href="' + receiptUrl + '" target="_blank" rel="noopener"><img src="' + receiptUrl + '" alt="سند الدفع" style="max-width:100%;max-height:140px;border-radius:10px;border:1px solid #d8eaf6;"></a></div>');
					}
					if (order.payment_note) {
						row.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeAdminHtml(order.payment_note) + '</div>');
					}
					var actions = $('<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;"></div>');
					var approveBtn = $('<button class="btn btn-success" type="button">اعتماد</button>');
					approveBtn.on('click', function () {
						approveTopupOrder(order.id);
					});
					var rejectBtn = $('<button class="btn btn-danger" type="button">رفض</button>');
					rejectBtn.on('click', function () {
						rejectTopupOrder(order.id);
					});
					actions.append(approveBtn).append(rejectBtn);
					row.append(actions);
					list.append(row);
				});
			}
			function renderRecentTopupOrdersAdmin() {
				var list = $('#recentTopupOrdersList');
				list.empty();
				if (!agentWalletDashboardCache.recentTopupOrders.length) {
					list.append("<div class='label label-default'>لا توجد طلبات حتى الآن</div>");
					return;
				}
				$.each(agentWalletDashboardCache.recentTopupOrders, function (_, order) {
					var row = $('<div class="border" style="padding:10px;border-radius:16px;background:#fff;"></div>');
					var receiptUrl = order.receipt_path ? encodeURI(String(order.receipt_path || '')) : '';
					row.append('<div style="font-weight:700;color:#163252;">' + escapeAdminHtml(order.order_no || ('طلب #' + order.id)) + ' <span style="color:' + getTopupOrderStatusColor(order.status) + ';margin-right:8px;">' + getTopupOrderStatusLabel(order.status) + '</span></div>');
					row.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeAdminHtml(order.user_topic || '-') + ' | ' + escapeAdminHtml(order.agent_name || '-') + ' | ' + escapeAdminHtml(order.package_title || '-') + (order.currency ? (' | ' + escapeAdminHtml(buildAdminOrderPriceSummary(order))) : '') + '</div>');
					row.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + formatAdminDateTime(order.requested_at) + (order.processed_at ? (' | المعالجة: ' + formatAdminDateTime(order.processed_at)) : '') + '</div>');
					if (order.payment_method_name || order.payment_method_account_name || order.payment_method_identifier) {
						row.append('<div style="font-size:12px;color:#14517d;margin-top:4px;">وسيلة الدفع: ' + escapeAdminHtml([order.payment_method_name || '', order.payment_method_account_name || '', order.payment_method_identifier || ''].filter(Boolean).join(' | ')) + '</div>');
					}
					if (receiptUrl) {
						row.append('<div style="font-size:12px;color:#14517d;margin-top:4px;"><a href="' + receiptUrl + '" target="_blank" rel="noopener">عرض سند الدفع</a></div>');
						row.append('<div style="margin-top:6px;"><a href="' + receiptUrl + '" target="_blank" rel="noopener"><img src="' + receiptUrl + '" alt="سند الدفع" style="max-width:100%;max-height:130px;border-radius:10px;border:1px solid #d8eaf6;"></a></div>');
					}
					if (order.reject_reason) {
						row.append('<div style="font-size:12px;color:#b91c1c;margin-top:4px;">سبب الرفض: ' + escapeAdminHtml(order.reject_reason) + '</div>');
					} else if (order.processed_note) {
						row.append('<div style="font-size:12px;color:#5f738e;margin-top:4px;">' + escapeAdminHtml(order.processed_note) + '</div>');
					}
					list.append(row);
				});
			}
			function adjustMasterWallet() {
				var amount = parseInt($('#masterWalletAmount').val(), 10) || 0;
				var direction = $('#masterWalletDirection').val() || 'add';
				var note = $('#masterWalletNote').val() || '';
				if (amount < 1) {
					alert('الرجاء إدخال كمية صحيحة');
					return;
				}
				$.get('cp.nd?cmd=master_wallet_adjust&token=' + token + '&amount=' + amount + '&direction=' + encodeURIComponent(direction) + '&note=' + encodeURIComponent(note), function (d) {
					var jq = JSON.parse(d || '{}');
					if (isCpAccessDeniedPayload(jq)) {
						showCpAccessDenied('#agentwallets');
						return;
					}
					if (jq.err) {
						alert(jq.msg || 'تعذر تعديل الرصيد الرئيسي');
						return;
					}
					$('#masterWalletAmount').val('');
					$('#masterWalletNote').val('');
					alert(jq.msg || 'تم الحفظ');
					loadAgentWalletDashboard();
				}).fail(function () {
					alert('تعذر الاتصال بالسيرفر');
				});
			}
			function createAgentWallet() {
				var payload = {
					name: $('#agentCreateName').val() || '',
					username: $('#agentCreateUsername').val() || '',
					password: $('#agentCreatePassword').val() || '',
					country_code: $('#agentCreateCountry').val() || '',
					city: $('#agentCreateCity').val() || '',
					phone: $('#agentCreatePhone').val() || '',
					commission_type: $('#agentCreateCommissionType').val() || 'spread',
					commission_value: $('#agentCreateCommissionValue').val() || 0,
					notes: $('#agentCreateNotes').val() || ''
				};
				if (!payload.name.trim() || !payload.username.trim() || !payload.password.trim()) {
					alert('الرجاء تعبئة اسم الوكيل واسم المستخدم وكلمة المرور');
					return;
				}
				$.get('cp.nd?cmd=agent_wallet_create&token=' + token + '&data=' + encodeURIComponent(JSON.stringify(payload)), function (d) {
					var jq = JSON.parse(d || '{}');
					if (isCpAccessDeniedPayload(jq)) {
						showCpAccessDenied('#agentwallets');
						return;
					}
					if (jq.err) {
						alert(jq.msg || 'تعذر إنشاء الوكيل');
						return;
					}
					$('#agentCreateName,#agentCreateUsername,#agentCreatePassword,#agentCreateCountry,#agentCreateCity,#agentCreatePhone,#agentCreateNotes').val('');
					$('#agentCreateCommissionValue').val('0');
					$('#agentCreateCommissionType').val('spread');
					alert(jq.msg || 'تم إنشاء الوكيل');
					loadAgentWalletDashboard();
				}).fail(function () {
					alert('تعذر الاتصال بالسيرفر');
				});
			}
			function transferToAgentWallet() {
				var agentId = $('#agentTransferAgentId').val() || '';
				var payload = {
					agent_id: agentId,
					coins_amount: $('#agentTransferAmount').val() || 0,
					currency: $('#agentTransferCurrency').val() || '',
					settlement_amount_local: $('#agentTransferSettlement').val() || 0,
					note: $('#agentTransferNote').val() || ''
				};
				if (!agentId) {
					alert('الرجاء اختيار الوكيل');
					return;
				}
				if ((parseInt(payload.coins_amount, 10) || 0) < 1) {
					alert('الرجاء إدخال كمية صحيحة');
					return;
				}
				$.get('cp.nd?cmd=owner_agent_transfer&token=' + token + '&data=' + encodeURIComponent(JSON.stringify(payload)), function (d) {
					var jq = JSON.parse(d || '{}');
					if (isCpAccessDeniedPayload(jq)) {
						showCpAccessDenied('#agentwallets');
						return;
					}
					if (jq.err) {
						alert(jq.msg || 'تعذر تحويل الرصيد');
						return;
					}
					$('#agentTransferAmount').val('');
					$('#agentTransferCurrency').val('');
					$('#agentTransferSettlement').val('0');
					$('#agentTransferNote').val('');
					alert(jq.msg || 'تم تحويل الرصيد');
					loadAgentWalletDashboard();
				}).fail(function () {
					alert('تعذر الاتصال بالسيرفر');
				});
			}
			function toggleAgentWalletStatus(agentId, nextStatus) {
				$.get('cp.nd?cmd=agent_wallet_toggle&token=' + token + '&id=' + encodeURIComponent(agentId) + '&status=' + encodeURIComponent(nextStatus), function (d) {
					var jq = JSON.parse(d || '{}');
					if (isCpAccessDeniedPayload(jq)) {
						showCpAccessDenied('#agentwallets');
						return;
					}
					if (jq.err) {
						alert(jq.msg || 'تعذر تحديث حالة الوكيل');
						return;
					}
					loadAgentWalletDashboard();
				}).fail(function () {
					alert('تعذر الاتصال بالسيرفر');
				});
			}
			function saveAgentWalletCommission(agentId, commissionType, commissionValue) {
				var normalizedType = normalizeAdminCommissionType(commissionType);
				var value = Number(commissionValue || 0);
				if (!isFinite(value) || value < 0) {
					alert('الرجاء إدخال قيمة عمولة صحيحة');
					return;
				}
				$.get('cp.nd?cmd=agent_wallet_commission_save&token=' + token + '&id=' + encodeURIComponent(agentId) + '&commission_type=' + encodeURIComponent(normalizedType) + '&commission_value=' + encodeURIComponent(value), function (d) {
					var jq = JSON.parse(d || '{}');
					if (isCpAccessDeniedPayload(jq)) {
						showCpAccessDenied('#agentwallets');
						return;
					}
					if (jq.err) {
						alert(jq.msg || 'تعذر تحديث عمولة الوكيل');
						return;
					}
					alert(jq.msg || 'تم تحديث عمولة الوكيل');
					loadAgentWalletDashboard();
				}).fail(function () {
					alert('تعذر الاتصال بالسيرفر');
				});
			}
			function saveTopupPackage() {
				var payload = {
					id: $('#topupPackageId').val() || '',
					title: $('#topupPackageTitle').val() || '',
					coins_amount: $('#topupPackageCoins').val() || 0,
					price_local: $('#topupPackagePrice').val() || 0,
					currency: $('#topupPackageCurrency').val() || '',
					country_code: $('#topupPackageCountry').val() || '',
					city: $('#topupPackageCity').val() || '',
					sort_order: $('#topupPackageSort').val() || 0,
					notes: $('#topupPackageNotes').val() || '',
					is_active: 1
				};
				if (!payload.title.trim()) {
					alert('الرجاء إدخال اسم الباقة');
					return;
				}
				if ((parseInt(payload.coins_amount, 10) || 0) < 1) {
					alert('الرجاء إدخال عدد كوينز صحيح');
					return;
				}
				$.get('cp.nd?cmd=topup_package_save&token=' + token + '&data=' + encodeURIComponent(JSON.stringify(payload)), function (d) {
					var jq = JSON.parse(d || '{}');
					if (isCpAccessDeniedPayload(jq)) {
						showCpAccessDenied('#agentwallets');
						return;
					}
					if (jq.err) {
						alert(jq.msg || 'تعذر حفظ الباقة');
						return;
					}
					resetTopupPackageForm();
					alert(jq.msg || 'تم حفظ الباقة');
					loadAgentWalletDashboard();
				}).fail(function () {
					alert('تعذر الاتصال بالسيرفر');
				});
			}
			function toggleTopupPackageStatus(packageId, nextActive) {
				$.get('cp.nd?cmd=topup_package_toggle&token=' + token + '&id=' + encodeURIComponent(packageId) + '&active=' + encodeURIComponent(nextActive ? '1' : '0'), function (d) {
					var jq = JSON.parse(d || '{}');
					if (isCpAccessDeniedPayload(jq)) {
						showCpAccessDenied('#agentwallets');
						return;
					}
					if (jq.err) {
						alert(jq.msg || 'تعذر تحديث حالة الباقة');
						return;
					}
					loadAgentWalletDashboard();
				}).fail(function () {
					alert('تعذر الاتصال بالسيرفر');
				});
			}
			function approveTopupOrder(orderId) {
				var note = window.prompt('ملاحظة الاعتماد (اختيارية):', '');
				if (note === null) {
					return;
				}
				$.get('cp.nd?cmd=topup_order_approve&token=' + token + '&id=' + encodeURIComponent(orderId) + '&note=' + encodeURIComponent(note), function (d) {
					var jq = JSON.parse(d || '{}');
					if (isCpAccessDeniedPayload(jq)) {
						showCpAccessDenied('#agentwallets');
						return;
					}
					if (jq.err) {
						alert(jq.msg || 'تعذر اعتماد الطلب');
						return;
					}
					alert(jq.msg || 'تم اعتماد الطلب');
					loadAgentWalletDashboard();
				}).fail(function () {
					alert('تعذر الاتصال بالسيرفر');
				});
			}
			function rejectTopupOrder(orderId) {
				var reason = window.prompt('سبب الرفض:', '');
				if (reason === null) {
					return;
				}
				$.get('cp.nd?cmd=topup_order_reject&token=' + token + '&id=' + encodeURIComponent(orderId) + '&reason=' + encodeURIComponent(reason), function (d) {
					var jq = JSON.parse(d || '{}');
					if (isCpAccessDeniedPayload(jq)) {
						showCpAccessDenied('#agentwallets');
						return;
					}
					if (jq.err) {
						alert(jq.msg || 'تعذر رفض الطلب');
						return;
					}
					alert(jq.msg || 'تم رفض الطلب');
					loadAgentWalletDashboard();
				}).fail(function () {
					alert('تعذر الاتصال بالسيرفر');
				});
			}

		function sendfile3(e){
			if (hostingControlPending[e]) {
				return;
			}
			var cfg = hostingControlConfig[e];
			hostingControlPending[e] = true;
			if (cfg) {
				setHostingControlPendingState(e, true);
				renderHostingControlState(e, false, '(جاري التنفيذ...)');
			}
			$.get('cp.nd?cmd=delfpc&token='+token+'&event='+e,function(d){
				var jq = JSON.parse(d);
				var denied = isCpAccessDeniedPayload(jq) || (jq && jq.err === true && typeof jq.data === 'string' && jq.data.indexOf('صلاحية') !== -1);
				if (cfg) {
					hostingControlReadSeq[e] = (hostingControlReadSeq[e] || 0) + 1;
					if (denied) {
						if (typeof hostingControlStateCache[e] === 'boolean') {
							renderHostingControlState(e, hostingControlStateCache[e]);
						}
						setHostingControlPendingState(e, false);
						hostingControlPending[e] = false;
					} else if (typeof jq.state === 'boolean') {
						renderHostingControlState(e, jq.state);
						setHostingControlPendingState(e, false);
						hostingControlPending[e] = false;
					} else if (typeof hostingControlStateCache[e] === 'boolean') {
						renderHostingControlState(e, !hostingControlStateCache[e]);
						setHostingControlPendingState(e, false);
						hostingControlPending[e] = false;
					} else {
						refreshHostingControlState(e).always(function(){
							setHostingControlPendingState(e, false);
							hostingControlPending[e] = false;
						});
					}
				} else {
					hostingControlPending[e] = false;
				}
				if (e === 'actions' || e === 'filter' || e === 'names') {
					bans();
				}
				if (e === 'backup' || e === 'import' || e === 'purgecache' || e === 'warmcache') {
					hostin();
				}
				if(jq.data){
				alert(jq.data);
				};
			}).fail(function(){
				if (cfg) {
					renderHostingControlState(e, false, '(فشل التنفيذ)');
					setHostingControlPendingState(e, false);
				}
				hostingControlPending[e] = false;
			});
		}
		
		function isUrlValid(userInput) {
	var res = userInput.match(/(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g);
	if(res == null)
		return false;
	else
		return true;
}
		
			function sendfile4(){
			var urltv = $('#tvurl').val();
			if(urltv){
			$.get('cp.nd?cmd=addtv&token='+token+'&event='+urltv,function(d){
				var jq = JSON.parse(d);
				if(isCpAccessDeniedPayload(jq) || jq.err === true){
					showCpAccessDenied('#hostsettings');
					if(jq.data){ alert(jq.data); }
					return;
				}
				hostin();
				if(jq.data){
				alert(jq.data);
				};
			});
			 }else{
				alert('الرجاء التأكد من الرابط');			 
			 };
		}		
		
		var regex = new RegExp("^(http[s]?:\\/\\/(www\\.)?|ftp:\\/\\/(www\\.)?|www\\.){1}([0-9A-Za-z-\\.@:%_\+~#=]+)+((\\.[a-zA-Z]{2,3})+)(/(.)*)?(\\?(.)*)?");
		
		function sendfile6(type){
		if(type == 'add'){
			var urldom = $('#domineurl').val();
			if(urldom){
			$.get('cp.nd?cmd=adddmoin&token='+token+'&event='+urldom,function(d){
				var jq = JSON.parse(d);
				if(isCpAccessDeniedPayload(jq) || jq.err === true){
					showCpAccessDenied('#hostdomains');
					if(jq.data){ alert(jq.data); }
					return;
				}
				hostin();
				if(jq.data){
				alert(jq.data);
				$('#domineurl').val('');
				};
			});
			}else{
				alert('الرجاء التأكد من الرابط');			 
			};

		}else if(type == 'tfinish'){
		var dfinish = $('#dtfi').val();
			if(dfinish){
			$.get('cp.nd?cmd=tfinish&token='+token+'&event='+dfinish,function(d){
				var jq = JSON.parse(d);
				if(isCpAccessDeniedPayload(jq) || jq.err === true){
					showCpAccessDenied('#hostdomains');
					if(jq.data){ alert(jq.data); }
					return;
				}
				hostin();
				alert("تم تعديل الاشتراك");
			});
			 }else{
				alert('الرجاء التأكد من الرابط');			 
			 };
		}else if(type == 'remove'){
		var namehost = $("#hostname").val();
	$.get('cp.nd?cmd=removedmoin&token='+token+'&event='+namehost,function(d){
				var jq = JSON.parse(d);
				if(isCpAccessDeniedPayload(jq) || jq.err === true){
					showCpAccessDenied('#hostdomains');
					if(jq.data){ alert(jq.data); }
					return;
				}
				hostin();
				if(jq.data){
				alert(jq.data);
				};
			});
};
		};
		
		  function sendfile5(){
			var mxpr = $('#Numberep').val();
			if(mxpr > 3 && mxpr < 100){
			$.get('cp.nd?cmd=addrep&token='+token+'&event='+mxpr,function(d){
				var jq = JSON.parse(d);
				if(isCpAccessDeniedPayload(jq) || jq.err === true){
					showCpAccessDenied('#hostsettings');
					if(jq.data){ alert(jq.data); }
					return;
				}
				hostin();
				if(jq.data){
				alert(jq.data);
				};
			});
			 }else{
				alert('يجب ان يكون الرقم بين 3 و  100');			 
			 };
		}
		
		function socketIo(e){
			$.get('cp.nd?cmd=socketIo&token='+token,function(d){
				var jq = JSON.parse(d);
				alert(jq.data);
			});
		}
		function sendfile2(id,onsend){
			var xx;
			var formData = new FormData();
			formData.append('photo',  sendfileaDis())
			xx = $.ajax({
				xhr: function () {
					var xhr = new window.XMLHttpRequest();
					//Upload progress
					xhr.upload.addEventListener("progress", function (evt) {
						if (evt.lengthComputable) { 
							var percentComplete = evt.loaded / evt.total;
						}
					}, false);
					return xhr;
				},
				timeout: 0,
				url: 'site?cmd=upSite&fo=site&token='+token,
				type: 'POST',
				data:formData ,
				cache: false,
				processData: false,
				contentType: false,
				success: function (d) {
				var data = parseCpJsonResponse(d);
					if(data.msg == 'ok'){
					sett_save(data.value);
					}else{
					alert('ليس لديك الصلاحية لتعديل الموقع')
					}
				},
				error: function (e) {  
				alert('تم رفض السكريبت يحتوي على فايروس يرجى تغيره')
				}
			}); 
		}
		
	
						
		function sendfileaDis(){
			var settdescription = $("#sett_description").val()
			var settscr = $("#sett_scr").val()
var setthead = $("#sett_head").val()

			var settkeywords = $('#sett_keywords').val();
			var name = $("#sett_name").val(),
			title = $("#sett_title").val();
			var d = {name:name,title:title,settdescription:settdescription,settscr:settscr,setthead:setthead,settkeywords:settkeywords};
			var file = new File([JSON.stringify(d)], "site-settings.json", {
				type: "application/json",
			});
			return file
		}
		function sett_save(ds){
			 const isho = $('#hostnames').val() || 1;
			var ss={
				siteScript : ds,
				bg:$('.sbg').val(),
				buttons:$('.sbuttons').val(),
				background:$('.sbackground').val(),
				walllikes:getwalllikes(),
				wallminutes:$('.wall_minutes').val(),
				bclikes:$('.wall_likes').val(),
				msgst:$('.msgstt').val(),
				roomMessageTheme:$('.room-message-theme').val() || 'classic',
				pmlikes:$('.pmlikes').val(),
				miclikes:$('.miclikes').val(),
				notlikes:$('.notlikes').val(),
				fileslikes:$('.fileslikes').val(),
				allowg:$(".allowg").is(":checked"),
				allowreg:$(".allowreg").is(":checked") 
			};
			$.get('cp.nd?cmd=sitesave&domin='+isho+'&token='+token + '&data=' + encodeURIComponent(JSON.stringify(ss)),function(d){
				var data=parseCpJsonResponse(d);
				if(data.err==true){
					$('#sett').text('لا تملك صلاحيات');return;
				}else{
					alert('تم حفظ التعديلات بنجاح');
				}
			}); 
		}
		









	(function(){
		function getToastType(message){
			var text = String(message || '');
			if(/فشل|تعذر|خطا|خطأ|لا تملك|الرجاء|يرجى|تأكد|تاكد|مرفوض/i.test(text)){
				return 'error';
			}
			if(/تحذير|تنبيه|انتباه/i.test(text)){
				return 'warning';
			}
			return 'success';
		}

		window.showCpToast = function(message, type){
			var text = String(message || '').trim();
			if(!text){
				return;
			}
			var stack = document.getElementById('cpToastStack');
			if(!stack){
				if(window.console && console.warn){
					console.warn(text);
				}
				return;
			}
			var toast = document.createElement('div');
			var tone = type || getToastType(text);
			toast.className = 'cp-toast cp-toast-' + tone;
			toast.setAttribute('role', 'status');
			toast.innerHTML = '<button type="button" class="cp-toast-close" aria-label="إغلاق"><i class="fa fa-times"></i></button><div class="cp-toast-message"></div>';
			toast.querySelector('.cp-toast-message').textContent = text;
			var closeBtn = toast.querySelector('.cp-toast-close');
			var hideTimer;
			function removeToast(){
				if(!toast.parentNode){
					return;
				}
				toast.classList.remove('is-visible');
				toast.classList.add('is-hiding');
				setTimeout(function(){
					if(toast.parentNode){
						toast.parentNode.removeChild(toast);
					}
				},220);
			}
			closeBtn.onclick = function(){
				clearTimeout(hideTimer);
				removeToast();
			};
			stack.appendChild(toast);
			setTimeout(function(){
				toast.classList.add('is-visible');
			},20);
			hideTimer = setTimeout(removeToast, 4200);
		};

		window.alert = function(message){
			window.showCpToast(message);
		};
	})();
