const fs = require('fs');
const path = require('path');

const filePath = path.join('c:\\xampp\\htdocs\\chetos216-08-2024\\public\\index.ejs');
let content = fs.readFileSync(filePath, 'utf8');

const replacement = `                <div id="d0" onclick=" " class="chroo fl bg" style="padding-left: 1px; margin-top: 1px; width: 100%;">

                    <label title="الضبط" href="#"
                        onclick="$('.pnhead').text($(this).attr('title'));$('.dpnl').show();" data-toggle="tab"
                        data-target="#settings" class="ae label label-primary bx bx-cog">
                        <text> <i class="fa fa-cog" style="font-size: 20px !important;"></i></text>
                    </label>

                    <label title="الحائط" href="#"
                        onclick="$('.pnhead').text($(this).attr('title'));$('.dpnl').show();setTimeout(function(){$('#d2bc').scrollTop(0);},100);hl($(this),'primary');$(this).find('.bwall').text('0');bcc=0;"
                        data-toggle="tab" data-target="#wall" class="ae fa label label-primary "><i
                            class="fa fa-list-alt" style="font-size: 20px !important;"></i>
                        <span class="bwall minix badge border"
                            style="margin-top: -8px; padding: 1px 4px; background-color: #ff9500 !important;">0</span><text></text>
                    </label>

                    <label title="الخاص" href="#"
                        onclick="$('.pnhead').text($(this).attr('title'));hl($(this),'primary');setTimeout(function(){$('#users').scrollTop(0);},100);$('.dpnl').show();"
                        data-toggle="tab" data-target="#chats" class="ae fa chats label label-primary "><i
                            class="fa fa-comments-o" style="font-size: 20px !important;"></i>
                        <span class="minix badge border" style="margin-top: -8px; padding: 1px 4px;">0</span>
                    </label>

                    <label title="الغرف" href="#"
                        onclick="$('.pnhead').text($(this).attr('title'));$('.dpnl').show();" data-toggle="tab"
                        data-target="#rooms" class="ae fa label label-primary"><text><i class="fa fa-home" style="font-size: 20px !important;"></i></text>
                        <span class="brooms minix badge border" style="margin-top: -8px; padding: 1px 4px;">0</span>
                    </label>

                    <label title="المتواجدين" href="#"
                        onclick="$('.pnhead').text($(this).attr('title'));setTimeout(function(){$('#users').scrollTop(0);},100);$('.dpnl').show();$('#usearch').val('');"
                        data-toggle="tab" data-target="#users" class="ae fa label label-primary "><i class="fa fa-users"
                            style="font-size: 20px !important;"></i>
                        <span class="busers minix badge border" style="margin-top: -8px; background-color: #007aff !important;">0</span>
                    </label>

                    <!-- <label style="display: none;" id="pools" title="" href="#" onclick="ShowPool(0);" data-toggle="tab" data-target="#poll" class="ae fa label label-primary fa-bullseye"></label> -->

                    <label style="display: none;" id="tvis" title="البوتات" href="#"
                        onclick="$('.pnhead').text($(this).attr('title'));hl($(this),'primary');setTimeout(function(){$('#mic').scrollTop(0);},100);$('.dpnl').show();"
                        data-toggle="tab" data-target="#mic" class="ae label label-primary brb-bot-trigger">
                        <text><i class="fa fa-android" style="font-size: 20px !important;"></i></text>
                    </label>

                </div>`;

const startStr = '<div id="d0" onclick=" " class="chroo fl bg" style="padding-left: 1px; margin-top: 1px; width: 100%;">';
const startIdx = content.indexOf(startStr);
if (startIdx !== -1) {
    const endStr = '</div>';
    let endIdx = content.indexOf(endStr, startIdx);
    
    // We need to find the matching closing div. In this case, #d0 only contains <label> elements, so the first </div> after startIdx is indeed the closing one!
    // But let's check manually if there's any other </div> inside. There are none inside #d0's labels.
    if (endIdx !== -1) {
        content = content.substring(0, startIdx) + replacement + content.substring(endIdx + 6);
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Successfully replaced #d0 block.');
    } else {
        console.log('Could not find closing div');
    }
} else {
    console.log('Could not find start string');
}
