let currentTeb = "all";

const tebActive = ["bg-blue-950", "border-blue-950", "text-white"];
const tebInactive = ["bg-transparent", "text-slate-700","border-state-200"];

const allContainer = document.getElementById("all-container");
const interviewContainer = document.getElementById("interview-container");
const rejectedContainer = document.getElementById("reject-container");
const emptyState = document.getElementById("empty-state");


function switchTeb(teb){
    console.log(teb);
    const tebs = ["all", "interview", "rejected"];
    currentTeb = teb;

    for (const t of tebs) {
        const tebName = document.getElementById("teb-" + t);
        if (t === teb) {
            tebName.classList.remove(...tebInactive);
            tebName.classList.add(...tebActive);
        } else {
            tebName.classList.remove(...tebActive)
            tebName.classList.add(...tebInactive);
        }
    }

    const pages = [allContainer, interviewContainer, rejectedContainer];

    for (const section of pages) {
        section.classList.add("hidden");
        
    }

   emptyState.classList.add("hidden");

    if (teb === "all") {
        allContainer.classList.remove("hidden");
        if (allContainer.children.length < 1){
            emptyState.classList.remove("hidden");
        }
    }else if (teb === "interview") {
        interviewContainer.classList.remove("hidden");
        if (interviewContainer.children.length < 1){
             emptyState.classList.remove("hidden");
        }
    } else {
        rejectedContainer.classList.remove("hidden");
        if (rejectedContainer.children.length < 1){
             emptyState.classList.remove("hidden");
        }
    }
    updateStat();
}


// stat

const totalStat = document.getElementById("stat-total");
const interviewStat = document.getElementById("stat-interview");
const rejectedStat = document.getElementById("stat-rejected");
const availableStat = document.getElementById("available");
 
totalStat.innerText = allContainer.children.length;


switchTeb(currentTeb);

document.getElementById("jobs-container").addEventListener("click", function(event){
    const clickedElement = event.target;
    const card = clickedElement.closest(".card");
    const parent = card.parentNode;
    const status = card.querySelector(".status");

    if (clickedElement.classList.contains("interview")) {
        status.innerText = "Interviewed";
        interviewContainer.appendChild(card);
        updateStat();
    }
    if (clickedElement.classList.contains("rejected")) {
        status.innerText = "Rejected";
        rejectedContainer.appendChild(card);
        updateStat();
    }
    if (clickedElement.classList.contains("delete")) {
        // console.log("parent");
        parent.removeChild(card);
        updateStat();

    }
});

function updateStat(){
    // totalStat.innerText = allContainer.children.length;
    // interviewStat.innerText = interviewContainer.children.length;
    // rejectedStat.innerText = rejectedContainer.children.length;

    const counts = {
        all: allContainer.children.length,
        interview: interviewContainer.children.length,
        rejected: rejectedContainer.children.length,

    };
    totalStat.innerText = counts["all"];
    interviewStat.innerText = counts["interview"];
    rejectedStat.innerText = counts["rejected"];

    availableStat.innerText = counts[currentTeb];

    if(counts[currentTeb]<1){
        emptyState.classList.remove("hidden");
    }else{
        emptyState.classList.add("hidden");
    }
}

updateStat();