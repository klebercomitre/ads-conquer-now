import { useEffect } from "react";
import { useContent } from "@/contexts/ContentContext";

// Só mede no site que está no ar. Prévia e teste no computador não entram na conta.
const LIVE_HOSTS = ["aceleraadsumuarama.com.br", "www.aceleraadsumuarama.com.br"];

let started = false;

const addScript = (code: string) => {
  const script = document.createElement("script");
  script.innerHTML = code;
  document.head.appendChild(script);
};

/** Google Tag Manager e Meta Pixel, com os códigos salvos no painel. */
export const Tracking = () => {
  const { content, status } = useContent();
  const { gtmId, metaPixelId } = content;

  useEffect(() => {
    if (status === "loading" || started || !LIVE_HOSTS.includes(window.location.hostname)) return;
    started = true;

    if (gtmId && gtmId !== "GTM-XXXXXXX") {
      addScript(`
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${gtmId}');
      `);
    }

    if (metaPixelId && metaPixelId !== "000000000000000") {
      addScript(`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${metaPixelId}');
        fbq('track', 'PageView');
      `);
    }
  }, [status, gtmId, metaPixelId]);

  return null;
};
