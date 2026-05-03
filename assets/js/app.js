(function(){
  "use strict";
  var WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/L900Zbek15j3tBtkJnpKaI";
  var NEW_LINE = String.fromCharCode(10);
  function getValue(id){var e=document.getElementById(id);return e ? String(e.value || "").trim() : "";}
  function buildNeedMessage(name, profile, need){
    var lines=["Bonjour My Communauté IA,","",name?"Nom : "+name:"Nom : à préciser",profile?"Profil : "+profile:"Profil : à préciser","","Mon besoin IA :",need || "Je souhaite exprimer mon besoin en intelligence artificielle et recevoir une orientation pratique.","","Merci de m'aider à clarifier la meilleure première action."];
    return lines.join(NEW_LINE);
  }
  function buildWhatsAppUrl(message){return WHATSAPP_GROUP_URL + "?text=" + encodeURIComponent(message);}
  function sendNeed(event){if(event && typeof event.preventDefault==="function"){event.preventDefault();} window.open(buildWhatsAppUrl(buildNeedMessage(getValue("name"),getValue("profile"),getValue("need"))),"_blank","noopener,noreferrer");}
  function runSelfTests(){var m=buildNeedMessage("Ali","Enseignant","Créer un support IA");console.assert(m.indexOf("Nom : Ali")!==-1,"Test message nom");console.assert(m.indexOf("Profil : Enseignant")!==-1,"Test message profil");console.assert(m.indexOf("Créer un support IA")!==-1,"Test message besoin");console.assert(m.indexOf(NEW_LINE)!==-1,"Test retours ligne");var e=buildNeedMessage("","","");console.assert(e.indexOf("Nom : à préciser")!==-1,"Test nom vide");console.assert(e.indexOf("Profil : à préciser")!==-1,"Test profil vide");var u=buildWhatsAppUrl(m);console.assert(u.indexOf(WHATSAPP_GROUP_URL)===0,"Test URL groupe");console.assert(u.indexOf("?text=")!==-1,"Test paramètre texte");}
  window.sendNeed=sendNeed; window.buildNeedMessage=buildNeedMessage; window.buildWhatsAppUrl=buildWhatsAppUrl;
  document.addEventListener("DOMContentLoaded",function(){var f=document.getElementById("needForm"); if(f){f.addEventListener("submit",sendNeed);} runSelfTests();});
}());
