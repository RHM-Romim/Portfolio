import { seasonsConfig } from "@content";

/**
 * Tiny blocking <head> script that sets data-season, data-theme, and data-festival
 * in Asia/Dhaka time BEFORE first paint so static GitHub Pages loads with zero color flash.
 */
export function SeasonScript() {
  const mode = JSON.stringify(seasonsConfig.mode);
  const festivalsEnabled = seasonsConfig.festivalsEnabled ? "true" : "false";
  const eidDates = JSON.stringify(seasonsConfig.eidDates);

  const code = `(function(){try{
    var d=document.documentElement;
    var p=new URLSearchParams(location.search);
    var saved=localStorage.getItem('theme');
    if(saved==='night'||saved==='day') d.dataset.theme=saved;
    var valid=['grishma','barsha','sharat','hemanta','sheet','basanta'];
    var q=p.get('season');
    var mode=${mode};
    var parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    var y=+(parts.find(function(x){return x.type==='year'})||{}).value||2026;
    var m=+(parts.find(function(x){return x.type==='month'})||{}).value||1;
    var day=+(parts.find(function(x){return x.type==='day'})||{}).value||1;
    var md=m*100+day;
    var s='sheet';
    if(md>=414&&md<=614) s='grishma';
    else if(md>=615&&md<=815) s='barsha';
    else if(md>=816&&md<=1016) s='sharat';
    else if(md>=1017&&md<=1215) s='hemanta';
    else if(md>=214&&md<=413) s='basanta';
    var chosen=valid.indexOf(q)>=0?q:(mode!=='auto'&&valid.indexOf(mode)>=0?mode:s);
    d.dataset.season=chosen;
    if(${festivalsEnabled}){
      var iso=y+'-'+String(m).padStart(2,'0')+'-'+String(day).padStart(2,'0');
      var eids=${eidDates};
      var f=null;
      if(eids.indexOf(iso)>=0) f='eid';
      else if(md===414) f='boishakh';
      else if(md===221) f='ekushey';
      else if(md===326) f='independence';
      else if(md===1216) f='victory';
      var qf=p.get('festival');
      if(qf&&['boishakh','ekushey','independence','victory','eid'].indexOf(qf)>=0) f=qf;
      if(f) d.dataset.festival=f;
    }
  }catch(e){}})();`;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
