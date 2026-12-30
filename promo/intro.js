// 前導片：依時間自動挑影片，都過期就不播。換檔期只改這裡（v 影片、p 封面、to 播到什麼時候）
window.INTRO=(function(){var L=[
 {v:'flash.mp4',p:'flash.jpg',to:'2027-01-01T00:00:00+08:00'},
 {v:'v.mp4',p:'poster.jpg',to:'2027-01-03T22:30:00+08:00'}
],n=Date.now();for(var i=0;i<L.length;i++)if(new Date(L[i].to)>n)return L[i];return null})();
