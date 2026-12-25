/* ---------- 23. Seasons ---------- */
const SEASONS=['','autumn','winter','spring'], SEASONSAY={'':'Summer',autumn:'Autumn',winter:'Winter',spring:'Spring'};
function seasonName(){const b=$('season'),n=SEASONSAY[town.season||''];b.textContent=n;b.setAttribute('aria-label','Season: '+n+'. Press for the next one');b.title='Season'}
$('season').onclick=()=>{mark();town.season=SEASONS[(SEASONS.indexOf(town.season||'')+1)%4];busy('Turning the year…',()=>{quiet=true;rebuild(true);quiet=false;plop(true);notice({'':'Summer. Everything is green again.',autumn:'Autumn. The trees turn, and leaves lie on the grass.',winter:'Winter. Snow on the roofs and ice along the banks.',spring:'Spring. Trees in blossom and flowers in the grass.'}[town.season])})};
