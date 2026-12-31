// 前導片：還沒過期的依序播（略過一支接下一支），都過期就不播。換檔期只改這裡
// v 分享頁用的影片、s 首頁前導片用的短版（沒寫就用 v）、p 封面、to 播到什麼時候、q 沒有聲音（不顯示開聲音按鈕）
window.INTROS=[
 {v:'flash.mp4',s:'flash1.mp4',p:'flash.jpg',to:'2027-01-01T00:00:00+08:00'},
 {v:'team.mp4',p:'team.jpg',to:'2027-01-05T22:59:00+08:00',q:1},
 {v:'v.mp4',p:'poster.jpg',to:'2027-01-01T00:00:00+08:00'}
].filter(function(x){return new Date(x.to)>Date.now()});
window.INTRO=window.INTROS[0]||null;
