import Document, { Html, Head, Main, NextScript } from "next/document";

export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="en">
        <Head>
          <meta httpEquiv="X-UA-Compatible" content="IE=edge,chrome=1" />
          <meta name="viewport" content="user-scalable=no, initial-scale=1, minimum-scale=1, maximum-scale=1, width=device-width" />
          <meta name="keywords" content="citrix, red bull, red bull racing, mobile workforce, virtualization, technology, data, collaboration, teamwork" />
          <meta name="description" content="Citrix and Red Bull Racing are reimagining how they work at the track, the garage, the factory and everywhere in between." />

          <link rel="preload" href="/assets/fonts/NettoOffc-Black.woff" as="font" type="font/woff" crossOrigin="anonymous" />
          <link rel="preload" href="/assets/fonts/TheinhardtReg.woff" as="font" type="font/woff" crossOrigin="anonymous" />
          <link rel="preload" href="/assets/fonts/TheinhardtMed.woff" as="font" type="font/woff" crossOrigin="anonymous" />
          <link rel="preload" href="/assets/fonts/NettoOT.woff" as="font" type="font/woff" crossOrigin="anonymous" />

          <meta property="og:title" content="Red Bull Racing + Citrix" />
          <meta property="og:description" content="Citrix and Red Bull Racing are reimagining how they work at the track, the garage, the factory and everywhere in between." />
          <meta property="og:url" content="https://thenewmobileworkforce.com/" />
          <meta property="og:type" content="website" />
          <meta property="og:image" content="/assets/medias/images/share/twitter.png" />
          <meta property="og:locale" content="en_EN" />

          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@citrix" />
          <meta name="twitter:title" content="Red Bull Racing + Citrix" />
          <meta name="twitter:description" content="Citrix and Red Bull Racing are reimagining how they work at the track, the garage, the factory and everywhere in between." />
          <meta name="twitter:image:src" content="/assets/medias/images/share/facebook.png" />

          <link rel="apple-touch-icon" sizes="180x180" href="/assets/medias/images/favicon/apple-touch-icon.png" />
          <link rel="icon" type="image/png" sizes="32x32" href="/assets/medias/images/favicon/favicon-32x32.png" />
          <link rel="icon" type="image/png" sizes="16x16" href="/assets/medias/images/favicon/favicon-16x16.png" />
          <link rel="manifest" href="/assets/medias/images/favicon/manifest.json" />
          <link rel="mask-icon" href="/assets/medias/images/favicon/safari-pinned-tab.svg" color="#5bbad5" />
          <meta name="theme-color" content="#ffffff" />

          <link rel="stylesheet" href="/build.css" />
        </Head>
        <body className="u-bg--brand-dark">
          <div id="application"></div>
          <NextScript />
          <script src="/build.js"></script>
          <img src="https://ml314.com/utsync.ashx?eid=50023&et=0&dc=citrixrbrmicrosite&cb=CACHE_BUSTER"/>
          <script dangerouslySetInnerHTML={{__html: `
            var ft_onetag_8430 = {
                ft_vars:
                {
                    ftXRef: '',
                    ftXValue: '',
                    ftXType: '',
                    ftXName: '',
                    ftXNumItems: '',
                    ftXCurrency: '',
                    U1: '',
                    U2: '',
                    U3: '',
                    U4: '',
                    U5: '',
                    U6: '',
                    U7: '',
                    U8: '',
                    U9: '',
                    U10: '',
                    U11: '',
                    U12: '',
                    U13: '',
                    U14: '',
                    U15: '',
                    U16: '',
                    U17: '',
                    U18: '',
                    U19: '',
                    U20: ''
                },
                ot_dom: document.location.protocol + '//servedby.flashtalking.com',
                ot_path:'/container/8373;81478;8430;iframe/?',
                ot_href:'ft_referrer=' + escape(document.location.href),
                ot_rand: Math.random() * 1000000,
                ot_ref: document.referrer,
                ot_init:function()
                {
                    var o = this;
                    var qs = '';
                    var count = 0;
                    var ns = '';

                    for(var key in o.ft_vars)
                    {
                        qs += (o.ft_vars[key] =='' ? '' : key + '=' + o.ft_vars[key] + '&');
                    }

                    count = o.ot_path.length + qs.length + o.ot_href + escape(o.ot_ref).length;
                    ns = o.ot_ns(count - 2000);
                    document.write('<iframe style=\"position:absolute; visibility:hidden; width:1px; height:1px;\" src=\"' + o.ot_dom + o.ot_path + qs + o.ot_href + '&ns=' + ns + '&cb=' + o.ot_rand + '\"></iframe>');
                },
                ot_ns:function(diff)
                {
                    if(diff > 0)
                    {
                        var o = this;
                        var qo= {};

                        var sp = /(?:^|&)([^&=]*)=?([^&]*)/g;
                        var fp = /^(http[s]?):\\/\\/?([^:\/\\s]+)\\/([\\w\\.]+[^#?\\s]+)(.*)?/.exec(o.ot_ref);
                        var ro = {h:fp[2],p:fp[3],qs:fp[4].replace(sp,function(p1,p2,p3){if(p2)qo[p2]=[p3]})};

                        return escape(ro.h + ro.p.substring(0,10) + (qo.q ? '?q=' + unescape(qo.q) : '?p=' + unescape(qo.p)));
                    }
                    else
                    {
                        var o = this;
                        return escape(unescape(o.ot_ref));
                    }
                }
            }
            ft_onetag_8430.ot_init();

            var ftRandom = Math.random()*1000000;
            document.write('<iframe style=\"position:absolute; visibility:hidden; width:1px; height:1px;\" src=\"https://servedby.flashtalking.com/container/8373;81587;8081;iframe/?spotName=JM_Citrix_RBR_Microsite&cachebuster=' + ftRandom + '\"></iframe>');
          `}} />
        </body>
      </Html>
    );
  }
}
