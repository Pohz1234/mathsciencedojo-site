/* Meta Pixel for MathScienceDojo */
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','1626355858587347');
fbq('track','PageView');

document.addEventListener('click',function(e){
  var a=e.target.closest && e.target.closest('a[href]'); if(!a) return;
  if(a.href.indexOf('https://wa.me/')===0) fbq('track','Contact');
  else if(a.href.indexOf('https://buy.stripe.com/')===0) fbq('track','InitiateCheckout');
},true);
