//幅360px未満のデバイス対策
!(function () {
  const viewport = document.querySelector('meta[name="viewport"]');
  function switchViewport() {
    const value =
      window.outerWidth > 360
        ? 'width=device-width, initial-scale=1.0, user-scalable=no'
        : 'width=360';
    if (viewport.getAttribute('content') !== value) {
      viewport.setAttribute('content', value);
    }
  }
  addEventListener('resize', switchViewport, false);
  switchViewport();
})();

jQuery(document).ready(function ($) {
  //モバイルの時は端末の向きを監視する
  // ユーザーエージェントの判別
  var userAgent = navigator.userAgent;

  // スマートフォンの場合はorientationchangeイベントを監視する
  if (userAgent.indexOf("iPhone") >= 0 || userAgent.indexOf("iPad") >= 0 || userAgent.indexOf("Android") >= 0)
    //モバイルでは端末の向きが変わった時のみリサイズ処理を行う
    window.addEventListener("orientationchange", resizeHandler);
  else
    window.addEventListener("resize", resizeHandler);

  function resizeHandler() {
    //ウインドウサイズが変わったときの処理
    if(window.matchMedia('(min-width:768px)').matches){  //768px以上 PC
        $("#headermenu").show();
        $("#headermenu-btn").removeClass("clicked");
        $('#layer').hide();
    } else {  //768px未満 スマホ
        $("#headermenu").hide();
        $("#headermenu-btn").removeClass("clicked");
        $('#layer').hide();
    }
  }

});




//メニューの開閉
jQuery(document).ready(function ($) {
  //メニューを表示／非表示
  $("#headermenu-btn").click(function () {
    if( $("#headermenu").is(":hidden")){
      //メニューを開く
      $("#headermenu").slideDown(150);
      $("#headermenu-btn").addClass("clicked");
      //$('#layer').show().fadeTo('slow', 0.5);  //暗くする
    }else{
      //メニューを閉じる
      $("#headermenu").slideUp(100);
      $("#headermenu-btn").removeClass("clicked");
      //$('#layer').hide();
    }
  });
  //↑暗くなったところのクリックで、元に戻す
  $('#layer').click(function(){
    $("#headermenu").slideUp(100);
    $("#headermenu-btn").removeClass("clicked");
    //$('#layer').hide();
  });
  //スマホでリンクをクリックしたらメニューを閉じる（アンカーへのリンク時用）
    /*$(".headermenu-list a").click(function () {
    if(window.matchMedia('(max-width:767px)').matches){
      $("#headermenu").slideUp(100);
      $("#headermenu-btn").removeClass("clicked");
    }
  });*/

});



/****************************************
    電話番号にリンクを付ける
    * [syncer-tel]というクラス名が付いた要素にリンクを付けます。
    * [data-number]の属性値に、電話番号を指定して下さい。
    * Aタグでも、それ以外のタグでも、大丈夫です。
    [例] <a class="syncer-tel" data-number="09012345678">090-1234-5678</a>
****************************************/
/* DOMの読み込み完了後に処理 */
if(window.addEventListener){
    window.addEventListener( "load" , syncerTelephoneLink, false );
}else{
    window.attachEvent( "onload", syncerTelephoneLink );
}

//電話番号にリンクを付ける関数
function syncerTelephoneLink(){
  // 画面幅を取得
  var width = window.innerWidth;

  // 画面幅が768px以上の場合は終了
  if( width>=768 ){ return false ; }

  // [class="syncer-tel"]の要素を取得
  var elms = document.getElementsByClassName( "syncer-tel" ) ;

  // リンクを付けていく
  for( var i=0,l=elms.length; l>i; i++ ){
    // 処理する要素
    var elm = elms[i] ;

    // 電話番号を取得
    var number = elm.getAttribute( "data-number" ) ;

    // [href]属性値を設定する
    if( number!=null ) {
      // Aタグの場合
      if( elm.tagName == "A" ){
        elm.href = "tel:" + number ;
      }else{
        // それ以外のタグの場合
        var text = elm.innerHTML ;
        elm.innerHTML = '<a href="tel:' + number + '">' + text + '</a>' ;
      }
    }
  }
};

jQuery(function($){

  //ページトップへ
  var appear = false;
  var pagetop = $('#page_top');
  $(window).scroll(function () {
    if ($(this).scrollTop() > 100) {  //100pxスクロールしたら
      if (appear == false) {
        appear = true;
        pagetop.stop().animate({
          'bottom': '0' //下からの位置
        }, 300); //0.3秒かけて現れる
      }
    } else {
      if (appear) {
        appear = false;
        pagetop.stop().animate({
          'bottom': '-100%' //表示領域の外（下）へ
        }, 300); //0.3秒かけて隠れる
      }
    }
  });

  //スムーススクロール
  $('a[href^="#"]').click(function () {
    // 移動先の調整
    var adjust = 0;
    // スクロールの速度
    var speed = 400; // ミリ秒
    // アンカーの値取得
    var href= $(this).attr("href");
    // 移動先を取得
    var target = $(href == "#" || href == "" ? 'html' : href);
    // 移動先を調整
    var position = target.offset().top + adjust;
    $('body,html').animate({scrollTop:position}, speed, 'swing');
    return false;
  });

});


jQuery(function($){
  // 置換の対象とするclass属性。
  var $elem = $('.js-image-switch');
  // 置換の対象とするsrc属性の末尾の文字列。
  var sp = '-sp.';
  var pc = '-pc.';
  // 画像を切り替えるウィンドウサイズ。
  //var replaceWidth = 768;

  function imageSwitch() {
    // ウィンドウサイズを取得する。
    var windowWidth = parseInt(window.innerWidth);

    // ページ内にあるすべての`.js-image-switch`に適応される。
    $elem.each(function() {
      var $this = $(this);
      replaceWidth = $(this).data('image-switch');//画像を切り替えるウィンドウサイズ。data-image-switch
      // ウィンドウサイズが768px以上であれば-spを-pcに置換する。
      if(windowWidth >= replaceWidth) {
        $this.attr('src', $this.attr('src').replace(sp, pc));

      // ウィンドウサイズが768px未満であれば-pcを-spに置換する。
      } else {
        $this.attr('src', $this.attr('src').replace(pc, sp));
      }
    });
  }
  imageSwitch();

  // 動的なリサイズは操作後0.2秒経ってから処理を実行する。
  var resizeTimer;
  $(window).on('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
      imageSwitch();
    }, 200);
  });
});
/*
<img src="hoge-pc.png" alt="" class="js-image-switch" data-image-switch="600">
data-image-switchで切り替える幅を指定
*/


/****************************************
    スマホ用：画面下の固定メニュー
    * ヘッダーのメニュー(#headermenu)にあるリンクから主要5ページ分を作ります
    * 各ページへのHTML追記は不要です
****************************************/
jQuery(document).ready(function ($) {
  var labels = {
    'index.html': ['ホーム', 'M3 11l9-8 9 8v10h-6v-6H9v6H3z'],
    'about.html': ['部門紹介', 'M12 12a4 4 0 100-8 4 4 0 000 8zm-8 9c0-4 4-6 8-6s8 2 8 6z'],
    'activity.html': ['活動紹介', 'M17 5H3a2 2 0 0 0-2 2v9h2c0 1.65 1.34 3 3 3s3-1.35 3-3h5.5c0 1.65 1.34 3 3 3s3-1.35 3-3H23v-5l-6-6zM7.35 7h1.3v1.35H10v1.3H8.65V11h-1.3V9.65H6v-1.3h1.35zM6 17.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM17.5 17.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM15 11V7h1l4 4h-5z'],
    'maas.html': ['地域連携', 'M12 2.500a3 3 0 100 6 3 3 0 000-6zM5.500 15a3 3 0 100 6 3 3 0 000-6zM18.500 15a3 3 0 100 6 3 3 0 000-6zM11.290 5.130L12.710 5.870L6.210 18.370L4.790 17.630zM12.710 5.130L11.290 5.870L17.790 18.370L19.210 17.630zM5.500 17.200h13v1.600h-13z'],
    'list.html': ['お知らせ', 'M12 22a2 2 0 002-2h-4a2 2 0 002 2zm6-6v-5a6 6 0 10-12 0v5l-2 2v1h16v-1z']
  };
  var current = location.pathname.split('/').pop() || 'index.html';
  var html = '';
  $('#headermenu .headermenu-list > li:not(.sp) > a').each(function () {
    var href = $(this).attr('href');
    var d = labels[href];
    if (!d) return;
    var cls = (href === current || (current === 'patient.html' && href === 'maas.html')) ? ' class="current"' : '';
    html += '<a href="' + href + '"' + cls + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d[1] + '"/></svg><span>' + d[0] + '</span></a>';
  });
  if (html) {
    $('body').append('<nav id="tabbar" aria-label="主要メニュー">' + html + '</nav>');
  }
});
