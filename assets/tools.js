(function(){
"use strict";
function $(id){return document.getElementById(id);}
function num(id,fallback){var el=$(id);var v=el?parseFloat(el.value):NaN;return isFinite(v)&&v>0?v:fallback;}
function val(id){var el=$(id);return el?String(el.value):"";}
function money(n){return "$"+Math.round(n).toLocaleString("en-US");}
function range(lo,hi){return money(lo)+" – "+money(hi);}
function ceil(n){return Math.ceil(n);}
function setHTML(id,html){var el=$(id);if(el)el.innerHTML=html;}
function bind(fn){var f=document.querySelectorAll("input,select,textarea");f.forEach(function(el){el.addEventListener("input",fn);el.addEventListener("change",fn);});fn();}

/* ---------- 1. Tub to shower ---------- */
function tubToShower(){
  if(!$("tub-length"))return;
  function update(){
    var L=num("tub-length",60), W=num("tub-width",32);
    var layout=val("tub-layout"), drain=val("tub-drain"), wp=val("tub-waterproofing"), mat=val("tub-material");
    var base={kit:[3200,6500],tile:[5500,9500],curbless:[7000,12000]}[mat]||[3200,6500];
    var lo=base[0],hi=base[1];
    if(drain==="near"){lo+=250;hi+=500;}
    if(drain==="far"){lo+=900;hi+=1600;}
    if(layout==="bench"){lo+=300;hi+=700;}
    if(wp==="unknown"){lo+=400;hi+=800;}
    if(wp==="damaged"){lo+=800;hi+=1500;}
    var floor=L*W/144;
    var wall=((L+2*W)*96)/144; /* back + 2 sides, 96in high */
    var sheets=ceil(wall/32);
    var verdict,feasible;
    if(L<54||W<30){verdict="Tight — check your measurements before committing";feasible="A shower under 54×30 in will feel cramped and may not meet comfortable minimums (36×36 in at least, 36×48 in preferred). Measure the inside of the tub, not just the outside apron, and confirm whether a corner layout gives you a longer side.";}
    else if(W<32){verdict="Workable, but narrow — an alcove shower fits the footprint";feasible="A standard alcove shower can reuse a "+Math.round(L)+"×"+Math.round(W)+" in footprint, but "+Math.round(W)+" in deep is on the narrow side for a shower. Favor a glass panel over a swinging door, keep controls reachable, and avoid a bench unless the length compensates.";}
    else{verdict="Good fit — your tub can be replaced with a standard alcove shower";feasible="A "+Math.round(L)+"×"+Math.round(W)+" in tub is a conventional alcove footprint. A prefab kit or a tiled alcove shower of the same size is the straightforward replacement, provided the drain position and wall condition behind the tub are usable.";}
    var items=[];
    items.push("Backer board / cement board: about "+sheets+" sheet(s) of 4×8 ft for "+Math.round(wall)+" sq ft of shower wall (96 in high, three walls).");
    items.push("Waterproofing for about "+Math.round(wall+floor)+" sq ft (walls + floor) — sheet membrane or liquid membrane, plus corner and seam tape.");
    items.push("Shower floor: "+floor.toFixed(1)+" sq ft before slope cuts"+(mat==="curbless"?" — for a curbless entry the whole shower floor must slope to the drain, so budget a linear or correctly pre-sloped base.":"."));
    if(drain==="same")items.push("Drain: reuse the existing tub drain position if the trap arm and venting check out — usually the lowest-cost option.");
    if(drain==="near")items.push("Drain kit: offset/extension kit for a move within 3 ft — add roughly "+range(250,500)+" for parts and labor.");
    if(drain==="far")items.push("Drain relocation (more than 3 ft): new trap arm, slope at 1/4 in per foot, and possible joist work — add roughly "+range(900,1600)+". Confirm joist direction before demo.");
    if(wp==="damaged")items.push("Substrate repair: budget "+range(800,1500)+" to replace water-damaged studs, sill plate, or subfloor found behind the old tub.");
    if(wp==="unknown")items.push("Inspection allowance: budget "+range(400,800)+" for opening the wall and repairing whatever is found behind the tub surround.");
    if(layout==="bench")items.push("Bench: preformed bench kit or framed-and-tiled bench in the alcove (adds "+range(300,700)+").");
    if(mat==="kit")items.push("Prefab alcove kit sized "+Math.round(L)+"×"+Math.round(W)+" in, plus a pressure-balance valve trim and showerhead riser.");
    if(mat==="tile")items.push("Wall tile for about "+Math.round(wall)+" sq ft plus 10–15% waste, set with a waterproofing membrane — see the tile calculator for counts.");
    if(mat==="curbless")items.push("Curbless kit: pre-sloped pan or linear drain, extended waterproofing into the bathroom floor, and threshold transition strip.");
    setHTML("tub-result","<p class='verdict'>"+verdict+"</p><p class='budget'>"+range(lo,hi)+"</p><p><strong>Planning range for this configuration</strong> — not a quote. Local labor and whether the drain moves account for most of the spread.</p><h3>Shopping list for your footprint</h3><ul><li>"+items.join("</li><li>")+"</li></ul>");
    var interp=$("tub-interpretation-text");
    if(interp){interp.textContent=feasible+" "+(drain==="far"?"Because your drain must move more than 3 ft, drain relocation is the line item most likely to surprise you in a contractor quote — get it itemized.":"Keeping the drain in place (or within 3 ft) is what keeps this conversion at the lower end of the range.")+" Waterproofing repair hidden behind the old tub is the other big variable: ask any quote to list demo findings, subfloor/stud repair, and the waterproofing system separately so you can compare apples to apples.";}
  }
  bind(update);
}

/* ---------- 2. Walk-in shower size ---------- */
function walkIn(){
  if(!$("walk-width"))return;
  function update(){
    var W=num("walk-width",48), L=num("walk-length",60);
    var entry=val("walk-entry");
    var bench=$("walk-bench")&&$("walk-bench").checked;
    var sprays=$("walk-sprays")&&$("walk-sprays").checked;
    var grab=$("walk-grab")&&$("walk-grab").checked;
    var access=val("walk-access");
    var area=W*L/144;
    var wall=(2*(W+L)*78)/144; /* ~78in effective wall height above curb */
    var verdict,detail;
    if(W<30||L<30){verdict="Below comfortable minimums — do not build this size";detail="Shower stalls need at least 30×30 in by plumbing codes (IPC/UPC), and even 32×32 in feels tight for an adult. If your space is smaller, consider a corner layout that borrows length from an adjacent wall, or keep a tub elsewhere in the home for resale.";}
    else if(W<36&&L<48){verdict="Minimum workable — fine for one person, tight with a bench";detail="A size like "+Math.round(W)+"×"+Math.round(L)+" in works for one person showering, but a bench or large body sprays will crowd it. Keep the entry as wide as possible, use a glass panel instead of a door swing, and put the showerhead on the long wall.";}
    else if(W>=60||L>=60){verdict="Spacious — 60 in in one direction opens up real options";detail="Reaching 60 in in one direction lets you fit a bench across the short end, use two showerheads, or — with a curbless entry — turn a wheelchair (a 60-in turning circle is the accessibility guideline). "+Math.round(W)+"×"+Math.round(L)+" in is a two-person or aging-in-place size, not an oversized luxury.";}
    else{verdict="Comfortable single-shower size — the 36×48 class";detail=Math.round(W)+"×"+Math.round(L)+" in is in the comfortable class: enough room to shave legs, bend, and step around a bench if the long wall carries the plumbing. This is the size most tub-to-shower conversions in a 60×32 alcove cannot reach without stealing depth from the room — see the tub converter.";}
    var lo,hi;
    if(area<4){lo=4500;hi=8500;}else if(area<8.5){lo=6500;hi=12000;}else if(area<=12){lo=9000;hi=17000;}else{lo=12000;hi=22000;}
    if(entry==="curbless"){lo+=1200;hi+=2500;}
    if(entry==="low"){lo+=400;hi+=800;}
    if(bench){lo+=300;hi+=800;}
    if(sprays){lo+=600;hi+=1800;}
    if(grab){lo+=200;hi+=500;}
    var items=[];
    items.push("Floor area "+area.toFixed(1)+" sq ft — order +15% tile for slope cuts to the drain (often "+ceil(area*1.15)+" sq ft).");
    items.push("Wall tile/backer for about "+Math.round(wall)+" sq ft plus waste, and waterproofing membrane for floor + walls ("+Math.round(wall+area)+" sq ft).");
    if(entry==="curbless")items.push("Curbless entry: pre-sloped pan or linear drain concealed at the entry, waterproofing wrapped onto the bathroom floor, and a flush transition — budget the "+range(1200,2500)+" premium over a standard curb.");
    if(entry==="low")items.push("Low-threshold entry (2–4 in step-over): smaller threshold block, standard center drain usually still works.");
    if(entry==="curb")items.push("Standard curb (about 4–6 in step-over): simplest waterproofing detail at the entry; confirm the curb meets local code for your layout.");
    if(bench)items.push("Bench: preformed foam bench or framed bench — confirm it still leaves at least 30 in of standing depth in front of it.");
    if(grab)items.push("Grab bars: block walls during framing so bars anchor into structure, not tile alone; add an L-shaped bar if aging in place.");
    if(sprays)items.push("Body sprays: add a thermostatic valve and roughly "+range(150,450)+" per spray head in parts, plus plumbing labor.");
    if(access==="wheelchair")items.push("Wheelchair access: aim for 60 in clear turning space, a curbless entry, a fold-down or transfer bench, and lever/thermostatic controls within reach range.");
    setHTML("walk-result","<p class='verdict'>"+verdict+"</p><p class='budget'>"+range(lo,hi)+"</p><p><strong>Planning range</strong> for a tiled "+Math.round(W)+"×"+Math.round(L)+" in shower — glass, tile level, and local labor move the total.</p><h3>What this size needs</h3><ul><li>"+items.join("</li><li>")+"</li></ul>");
    var interp=$("walk-interpretation-text");
    if(interp)interp.textContent=detail+" Size interacts with entry type: a curbless shower needs the whole floor sloped, which is easiest in larger rectangular footprints and with a linear drain along the entry. If you are converting a 60×32 tub, "+(W*L<=1920?"your chosen shower is within roughly that footprint, so no room expansion is needed.":"your chosen shower is larger than a typical 60×32 tub footprint, so budget for wall relocation, subfloor extension, and possibly moving the toilet or vanity.");
  }
  bind(update);
}

/* ---------- 3. Tile calculator ---------- */
function tileCalc(){
  if(!$("tile-floor-l"))return;
  var presets={"12x24":[12,24],"12x12":[12,12],"8x8":[8,8],"6x6":[6,6],"3x6":[3,6],"mosaic":[2,2]};
  var wasteByPattern={straight:10,staggered:12,diagonal:15,herringbone:20,mosaic:10};
  function update(){
    var fl=num("tile-floor-l",5)*num("tile-floor-w",4);
    var sw=num("tile-shower-w",4),sd=num("tile-shower-d",3),sh=num("tile-shower-h",8);
    var walls=(sw+2*sd)*sh;
    var total=fl+walls;
    var tl=num("tile-l",12),tw=num("tile-w",24);
    var pat=val("tile-pattern");
    var waste=wasteByPattern[pat]||10;
    var buy=total*(1+waste/100);
    var boxCov=num("tile-box",15);
    var boxes=ceil(buy/boxCov);
    var tiles=ceil(boxes*boxCov*144/(tl*tw));
    var thinset=ceil(buy/45);
    var grout=ceil(buy/60);
    var backer=ceil(total/32);
    setHTML("tile-result","<p class='verdict'>Buy for "+buy.toFixed(1)+" sq ft — "+boxes+" box(es) at your box coverage</p><p class='budget'>"+tiles.toLocaleString("en-US")+" tiles</p><p><strong>"+waste+"% waste included</strong> for a "+pat.replace("-"," ")+" pattern ("+Math.round(total)+" sq ft net × "+(1+waste/100).toFixed(2)+"). Tile counts use your "+tl+"×"+tw+" in tile size.</p><ul><li>Floors: "+fl.toFixed(1)+" sq ft &nbsp;•&nbsp; Shower walls (3 walls, full height): "+Math.round(walls)+" sq ft — no door/window deduction, which is a deliberate safety margin.</li><li>Thinset: about "+thinset+" × 50 lb bag(s) at roughly 45 sq ft per bag.</li><li>Grout: about "+grout+" × 25 lb bag(s) at roughly 60 sq ft per bag (mosaic and small joints use more).</li><li>Backer board under floor/wall tile: about "+backer+" sheet(s) of 4×8 ft, plus screws, tape, and waterproofing membrane in wet areas.</li><li>Spares: keep a few tiles from the same dye lot for future repairs — part of why waste is not optional.</li></ul>");
    var interp=$("tile-interpretation-text");
    if(interp)interp.textContent="Waste is not padding: cuts at walls and the drain, broken pieces, and spares for later repairs consume the margin, and diagonal or herringbone patterns consume more. Order all your tile at once from one dye lot — tiles from different batches can differ visibly in shade and caliber — and store a labeled spare box where it will not get damp.";
  }
  var preset=$("tile-preset");
  if(preset)preset.addEventListener("change",function(){var p=presets[preset.value];if(p){$("tile-l").value=p[1];$("tile-w").value=p[0];}update();});
  bind(update);
}

/* ---------- 4. Cost estimator (aggregation) ---------- */
function estimator(){
  if(!$("est-l"))return;
  function update(){
    var room=num("est-l",8)*num("est-w",5);
    var scope=val("est-scope"), finish=val("est-finish"), drain=val("est-drain"), fix=val("est-fixtures");
    var perSqft={tub:[0,0],tile:45,shower:170,full:240}[scope]||45;
    var base=room*perSqft;
    var lo,hi;
    if(scope==="tub"){lo=3200;hi=6500;}
    else{lo=base*0.85;hi=base*1.25;}
    var mult={standard:1,premium:1.35,luxury:1.9}[finish]||1;
    lo*=mult;hi*=mult;
    if(drain==="far"){lo+=900;hi+=1600;}
    if(drain==="near"){lo+=250;hi+=500;}
    if(scope==="full"&&fix==="replace"){lo+=1500;hi+=4000;}
    if(scope==="shower"&&fix==="replace"){lo+=800;hi+=2000;}
    var parts=[
      ["Demolition, disposal &amp; rough plumbing",0.12],
      ["Waterproofing &amp; substrate repair",0.16],
      ["Tile, materials &amp; setting labor",0.34],
      ["Fixtures, valve, glass &amp; trim",0.18],
      ["Contingency for behind-wall findings (10–15% practice)",0.12]
    ];
    var rows=parts.map(function(p){return "<tr><td>"+p[0]+"</td><td>"+range(lo*p[1],hi*p[1])+"</td></tr>";}).join("");
    var items=[];
    if(scope==="tub")items.push("Start with the <a href='/tub-to-shower-conversion-calculator'>tub-to-shower converter</a> for a footprint-specific shopping list, then get the drain and waterproofing lines itemized in quotes.");
    if(scope==="shower"||scope==="full")items.push("Size the shower first with the <a href='/walk-in-shower-size-calculator'>walk-in shower size calculator</a> — 36×48 in is the comfortable minimum, 60 in in one direction unlocks benches and two-person use.");
    if(scope==="tile"||scope==="shower"||scope==="full")items.push("Count tile with the <a href='/bathroom-tile-calculator'>tile calculator</a> using pattern waste (10% straight to 20% herringbone) so material quotes match what you actually buy.");
    items.push("Get 2–3 itemized quotes that separate demo findings, drain work, waterproofing, and tile labor — lump-sum quotes are where hidden costs hide.");
    setHTML("est-result","<p class='verdict'>"+(scope==="tub"?"Tub-to-shower conversion estimate":scope==="tile"?"Tile refresh estimate":scope==="shower"?"Shower remodel estimate":"Full bathroom remodel estimate")+" for a "+Math.round(room)+" sq ft room</p><p class='budget'>"+range(lo,hi)+"</p><p><strong>Planning range, "+finish+" finish, tax excluded.</strong> This estimator aggregates the three focused calculators on this site — use it for budgeting, then confirm with the specific tools and local quotes.</p><table><thead><tr><th>Budget bucket</th><th>Share of range*</th></tr></thead><tbody>"+rows+"</tbody></table><p class='small'>*Bucket ranges overlap and will not sum exactly to the total; they show where money typically goes so a quote missing a bucket is easy to spot.</p><h3>Next steps for this scope</h3><ul><li>"+items.join("</li><li>")+"</li></ul>");
    var interp=$("est-interpretation-text");
    if(interp)interp.textContent="A single national average hides the three variables that actually decide your budget: whether the drain moves, what the waterproofing and framing look like behind the old tub or tile, and local labor rates. That is why this page is an entry point that routes you to the footprint-specific tools above — a converted 60×32 alcove and a curbless 48×60 shower are both &ldquo;bathroom remodels&rdquo; with very different bills.";
  }
  bind(update);
}

/* ---------- Lead / contact forms: build a pre-filled email (no fake backend) ---------- */
document.querySelectorAll("form[data-mailto]").forEach(function(form){
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var fd=new FormData(form);
    var lines=[];
    fd.forEach(function(v,k){if(v)lines.push(k+": "+v);});
    var subject=encodeURIComponent(form.getAttribute("data-subject")||"Request from BathPlan Calculators");
    var body=encodeURIComponent(lines.join("\n"));
    var to=form.getAttribute("data-mailto");
    window.location.href="mailto:"+to+"?subject="+subject+"&body="+body;
    var msg=form.querySelector(".form-note");
    if(msg)msg.textContent="Your email app should open with the details filled in — press send there to deliver your request. If nothing opens, email "+to+" directly.";
  });
});

document.addEventListener("DOMContentLoaded",function(){tubToShower();walkIn();tileCalc();estimator();});
})();
