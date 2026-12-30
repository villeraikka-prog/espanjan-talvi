// A campaign total is an independent control, never a page-level click.
import assert from "node:assert/strict";
import {cleared,resolver} from "./channel-quality.mjs";

export function summary(from,to,tp,events,detail,visible,controls=[]) {
  const match=resolver(events);
  const key=(day,slot)=>[day,...slot].join("|");
  const signals=rows=>new Set((rows||[]).filter(r=>r.hits>0).map(r=>key(r.day,[r.page,r.partner,r.placement])));
  const clicks=signals(detail), views=signals(visible);
  const result={open:0,view:0,absent:0,unknown:0,bots:0};
  for(const r of tp){
    if(r.date<from||r.date>to||r.type!=="redirect")continue;
    assert.equal(Number(r.traffic_source),617588);
    if(!cleared(r)){result[Number(r.is_bot)===1?"bots":"unknown"]++;continue;}
    const slot=match(r.sub_id);
    if(!slot || r.date<"2026-12-27" || !visible){result.unknown++;continue;}
    const id=key(r.date,slot);
    result[clicks.has(id)?"open":views.has(id)?"view":"absent"]++;
  }
  const names=new Set();
  for(const row of controls){
    assert.ok(["Interhome","Expedia","Campcation","Peruutetut Lennot"].includes(row.partner) && !names.has(row.partner));
    assert.ok(row.site==="espanjaopas.fi" && row.from===from && row.to===to);
    const count=n=>Number.isSafeInteger(n)&&n>=0;
    assert.ok((row.unique==null)!==(row.clicks==null));
    assert.ok(count(row.unique??row.clicks));
    assert.ok(row.sales==null||count(row.sales));
    names.add(row.partner);
  }
  return result;
}
