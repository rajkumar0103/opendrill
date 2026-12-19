export const newsPanel=`<section id="industry-news" aria-labelledby="news-title">
<div class="news-head"><h2 id="news-title">Oil &amp; gas news</h2><span role="status" aria-live="polite">Checking publisher feeds…</span></div>
<div class="news-controls"><select name="news-topic" aria-label="News topic" disabled><option value="">All topics</option></select><select name="news-source" aria-label="News publisher" disabled><option value="">All publishers</option></select><button type="button" data-refresh>Refresh</button></div>
<ul aria-label="Latest articles"></ul><div class="news-foot"><span data-count></span><button type="button" data-more hidden>Show more articles</button></div>
<p>Feed checks are scheduled twice an hour and may be delayed. Refresh loads the latest published list. Times are local. Articles open on the publisher’s site.</p>
<p>Browse directly · <a href="https://oilprice.com/">OilPrice.com</a> · <a href="https://www.oedigital.com/">Offshore Engineer</a> · <a href="https://lngprime.com/">LNG Prime</a> · <a href="https://www.eia.gov/todayinenergy/">U.S. EIA</a> · <a href="https://www.offshore-energy.biz/">Offshore Energy</a></p>
<noscript>Enable JavaScript for the live list or use the publisher links above.</noscript></section><script type="module" src="./news.mjs"></script>`;
