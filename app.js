const projects=[
['AI architecture','Design concept','Where did the payment stop?','An incident response agent for a remittance company with five providers.','The sender has been debited, but the beneficiary is still waiting. Five providers handle compliance, funding, conversion, off-ramping and payout. Each sees only part of the transaction.','I designed a read-only investigation flow that matches provider references to an internal transfer ID. The agent compares timestamps, callbacks and error rates to identify the last confirmed step and the first missing confirmation.','I’d test the agent against incidents with known causes and measure how quickly it identifies the affected provider. An unanswered request stays unresolved. The agent has no permission to retry or reroute funds.'],
['Payments','OneDosh','A wallet across two currencies','Launching US–Nigeria remittances with 15+ partners in eight months.','A sender wants to know how much will arrive in naira before committing dollars. If the rate changes between the quote and settlement, even a successful transfer can break that promise.','I pushed for a time-limited FX quote and clear transaction status updates. My team mapped the handoffs among identity checks, funding, conversion and payout across fiat and stablecoin partners.','We launched in eight months. In month one, 387 users completed verification and about 30% of them transacted. That gave us a concrete starting point for improving activation.'],
['Product strategy','Giverise','Why people left checkout','Two changes helped bring checkout drop-off from 45% to 28%.','Almost half of customers who entered checkout left before finishing. I wanted to understand what they had to do between choosing to pay and confirming the transaction.','I focused on two steps. We surfaced a familiar payment method for each market and removed a redundant prompt that asked people to authenticate again in the middle of checkout.','Drop-off fell by 17 percentage points. The lesson I took from this work was to study the decisions we ask people to make at each step before adding new payment options.'],
['Payments','Interswitch · Verve','Fewer failed card payments','Improving authorization routing on a network processing 3B+ transactions annually.','At card network scale, a failed authorization can reflect an issuer decision or a problem in the path to the issuer. Those cases need different responses.','I led work on authorization and routing with engineering and operations. We focused on reducing technical failures while respecting issuer decisions.','Failed transactions decreased by 18%. The annual volume describes the scale of the network, while the reduction measures the improvement in reliability.'],
['AI architecture','Design concept','Who can move the money?','Designing approval boundaries for an AI treasury agent.','A payout partner is running low on local currency over the weekend. Another account holds excess dollars. A fast transfer still depends on whether a local partner can convert and disburse the funds.','I’d have the agent compare balances, payout forecasts, conversion costs and provider availability. It would submit a proposed route with the evidence behind it. A separate policy service would check permitted accounts, limits and approval requirements.','I’d start by comparing recommendations with treasury decisions on historical cases. I’d track missed shortfalls, unnecessary transfers and policy violations before considering execution permissions.'],
['Product strategy','Vantar','One checkout, five currencies','Defining a common merchant experience across local payment methods.','Merchants want to integrate once, even when funding instructions and confirmation times vary across markets.','I defined hosted checkout and SDK requirements across USD, GBP, CAD, EUR and NGN. I separated the information every merchant needs from method-specific instructions for ACH, Interac and Faster Payments.','The specification gives teams a common way to describe what happens after checkout, including when to wait for confirmation and when to show the customer a next step.']
];
const $=s=>document.querySelector(s), modal=$('dialog');
const filters=['All work','Product strategy','Platform & architecture','Leadership & teams'];
const cases=[
 [1,1,'M12 24h24m-6-6 6 6-6 6M24 7a17 17 0 1 0 0 34 17 17 0 1 0 0-34M24 2a22 22 0 1 0 0 44 22 22 0 1 0 0-44',
 "Scoped an exhaustive vision into a 12-feature MVP roadmap as sole PM. The unlock wasn't capacity — it was framing. Once I stopped managing three products and started orchestrating one platform, the complexity collapsed.",
 ['12','Features','1','PM','10','Partners']],
 [2,1,'M6 8h36L28 26v11l-8 5V26Z M14 15h20','I wanted to know what happened in the few seconds between choosing a payment method and leaving checkout.',
 ['45%','Initial drop-off','28%','Final drop-off','17 pts','Reduction']],
 [5,1,'M24 4a20 20 0 1 0 0 40 20 20 0 1 0 0-40 M4 24h40M24 4q-20 20 0 40 20-20 0-40M8 13h32M8 35h32','I started with what every merchant needs to know when a customer pays. Then I looked at where local payment methods change the answer.',
 ['5','Currencies','1','Hosted checkout','1','SDK specification']],
 [3,2,'M4 10h40v28H4Z M4 18h40M4 22h40M10 31h10','Before changing how we routed payments, we needed to distinguish a technical failure from an issuer declining a transaction.',
 ['18%','Fewer failures','3B+','Annual transactions','$24B','Annual volume']],
 [0,2,'M3 24h10l6-14 10 28 6-14h10M24 3a21 21 0 1 0 0 42 21 21 0 1 0 0-42','I’d start with the last step we can prove succeeded. A missing callback alone tells us very little about where the money is.',
 ['5','Providers','1','Transfer ID','0','Write permissions']],
 [4,2,'M24 4 41 10v11q0 14-17 23Q7 35 7 21V10Z M16 23l6 6 11-12','I’d let an agent recommend how to cover a shortfall. A separate service would decide whether the transfer is authorized.',
 ['Design','Concept','Policy','Approval check','0','Execution rights']],
 [6,3,'M24 4a6 6 0 1 0 0 12 6 6 0 1 0 0-12M24 16v9M9 32v-7h30v7M3 32h12v11H3ZM33 32h12v11H33Z','I wanted new engineers to be able to follow a payment across modules without waiting for someone to walk them through every handoff.',
 ['13','Modules','400+','User stories','50%','Less onboarding time']]
];
projects.push(['Leadership','Vantar','Getting engineers up to speed','How I cut developer onboarding time in half across 13 product modules.','A single payment could touch identity checks, account funding and settlement. New engineers needed to understand how those pieces fit together.','I mapped onboarding and payment flows into more than 400 user stories across 13 modules. I organized the handover around 80 items so the team could trace requirements across the platform.','Developer onboarding time fell by half.']);
projects[1][2]='Orchestrating a Cross-Border Multi-currency Remittance Platform';
projects[1][3]='Took a regulated platform from concept to market in 8 months as founding and sole PM in H2 2025.';
projects[1][4]='At OneDosh, I had eight months to launch a US–Nigeria remittance platform. Funding a wallet, converting currencies and paying out to a recipient all depended on different partners. A sender needed one clear answer. How much would arrive in naira?';
projects[1][5]='I scoped the first release around one complete transfer. I mapped the handoffs across fiat and stablecoin rails, pushed for a time-limited FX quote and gave senders a way to track each transfer through payout.';
const bar=$('#filters'), grid=$('#cards');
function show([id,group,,quote,stats]){
 const [,name,title,,problem,decision,result]=projects[id];
 const concept=name==='Design concept';
 const metrics=stats.map((v,i)=>i%2?'':'<div><b>'+v+'</b>'+stats[i+1]+'</div>').join('');
 $('article').innerHTML=`<div class="casehead"><div class="label">${filters[group]} · ${name}</div><h2 id="title">${title}${id===1?' on Fiat & Stablecoins Rails':''}</h2></div>
 <div class="story"><blockquote>${quote}</blockquote>
 <h3>The situation</h3><p>${problem}</p><h3>The decisions</h3><p>${decision}</p>
 <h3>${concept?'How I’d evaluate it':'The outcome'}</h3><div class="metrics">${metrics}</div>
 <ul>${result.split(/(?<=\.) /).map(t=>'<li>'+t+'</li>').join('')}</ul></div>`;
 modal.showModal();modal.scrollTop=0;
}
modal.onclick=e=>{if(e.target===modal)modal.close()};
function positionLine(){
 const active=bar.querySelector('[aria-pressed=true]');
 bar.style.setProperty('--x',active.offsetLeft+'px');
 bar.style.setProperty('--y',active.offsetTop+active.offsetHeight-2+'px');
 bar.style.setProperty('--w',active.offsetWidth+'px');
}
function select(index){
 grid.replaceChildren();
 [...bar.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
 positionLine();
 for(const entry of cases){
 const [id,group,path,,stats]=entry;
 if(index&&group!==index)continue;
 const [,name,title,desc]=projects[id];
 const b=document.createElement('button');
 b.dataset.group=group;b.setAttribute('aria-haspopup','dialog');
 const metric=id===1?'12 features · 1 PM · 10 Partners':name==='Design concept'?'Design concept · '+stats[0]+' '+stats[1].toLowerCase():stats[0]+' '+stats[1].toLowerCase()+' · '+stats[2]+' '+stats[3].toLowerCase();
 b.innerHTML=`<span class="theme"><svg aria-hidden="true" viewBox="0 0 48 48"><path d="${path}"/></svg>${filters[group]}</span><b>${title}</b><span>${desc}</span><small>— ${metric}</small>`;
 b.onclick=()=>show(entry);grid.append(b);
 }
}
filters.forEach((key,i)=>{
 const button=document.createElement('button');button.textContent=key;button.onclick=()=>select(i);bar.append(button)
});
select(0);
new ResizeObserver(positionLine).observe(bar);
document.fonts.ready.then(positionLine);
function toggle(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'Close ×':'Menu ☰'}
$('#menu').onclick=()=>toggle(!$('#nav').classList.contains('open'));
$('header').addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function highlight(){const links=[...document.querySelectorAll('nav a')];const active=innerHeight+scrollY>=document.documentElement.scrollHeight-3?links.at(-1):links.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.35).at(-1);links.forEach(a=>a.classList.toggle('active',active===a))}
addEventListener('scroll',highlight,{passive:true});highlight();
const belt=$('#belt');
const copy=belt.cloneNode(true);
copy.removeAttribute('id');
copy.setAttribute('aria-hidden','true');
belt.after(copy);
