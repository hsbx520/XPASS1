let toastTimer;
const toast = (t)=>{const el=document.getElementById("toast");clearTimeout(toastTimer);el.textContent=t;el.classList.add("show");toastTimer=setTimeout(()=>el.classList.remove("show"),1600);};
const addrEl = () => document.getElementById("presaleAddress") || { textContent: "0xYourPresaleAddressHere..." };

export function presaleUI(){
  const min={ETH:0.05,USDC:100,USDT:100,BNB:0.3}, rate={ETH:565000,USDC:125,USDT:125,BNB:105000};
  const amount=document.getElementById("amountInput"), err=document.getElementById("errorMsg"), recv=document.getElementById("receiveBox");
  let token="ETH";
  const fmtUsd=n=>`$${n.toLocaleString()}`, setRecv=()=>{const v=parseFloat(amount.value||"0");const out=isNaN(v)?0:v*rate[token];recv.textContent=`You will receive: ${out.toLocaleString()} XPASS`;};
  const tabs=[...document.querySelectorAll(".token__btn")];
  tabs.forEach(b=>b.addEventListener("click",()=>{tabs.forEach(x=>x.classList.remove("is-active"));b.classList.add("is-active");token=b.dataset.token;validate();}));
  function validate(){const v=parseFloat(amount.value||"0");const ok=v>=min[token];err.textContent= ok||!amount.value? "":`Minimum amount: ${min[token]} ${token}`;setRecv();return ok;}
  amount.addEventListener("input",validate);
  document.getElementById("copyAddress")?.addEventListener("click",async()=>{await navigator.clipboard.writeText(addrEl().textContent);toast("Copied ");});
  document.getElementById("howBtn").addEventListener("click",()=>toggleModal("modalHow",true));
  document.getElementById("buyBtn").addEventListener("click",()=>{
    if(!amount.value.trim()){
      err.textContent = "Please enter the amount you wish to purchase.";
      amount.focus(); return;
    }
    if(!validate()) return;
    openConfirm(amount.value,token);
  });
  const raised=500000, goal=1000000, pct=Math.min(100,Math.round((raised/goal)*100));
  document.getElementById("raisedNow").textContent=fmtUsd(raised);
  document.getElementById("raiseGoal").textContent=fmtUsd(goal);
  document.getElementById("progressPct").textContent=pct;
  document.getElementById("progressFill").style.width=pct+"%";
}

function toggleModal(id,show){const m=document.getElementById(id);m.setAttribute("aria-hidden",show?"false":"true");}
function openConfirm(val,token){
  document.getElementById("confirmAmount").textContent=val;
  document.getElementById("confirmToken").textContent=token;
  document.getElementById("confirmAddress").textContent=(document.getElementById("presaleAddress")?.textContent)||"0xYourPresaleAddressHere...";
  toggleModal("modalConfirm",true);
}

document.addEventListener("click",(e)=>{if(e.target.matches("[data-close], .modal__backdrop")){toggleModal("modalConfirm",false);toggleModal("modalHow",false);}});
document.getElementById("confirmBuy")?.addEventListener("click",async()=>{await navigator.clipboard.writeText((document.getElementById("presaleAddress")?.textContent)||"0xYourPresaleAddressHere...");const el=document.getElementById("toast");el.textContent="Presale address copied";el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1600);toggleModal("modalConfirm",false);});
document.getElementById("coinbaseBtn")?.addEventListener("click",()=>{const el=document.getElementById("toast");el.textContent="Opening Coinbase Commerce";el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1600);});
document.getElementById("coinbaseCta")?.addEventListener("click",()=>{const el=document.getElementById("toast");el.textContent="Opening Coinbase Commerce";el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1600);});