let texts =[
    "Javascript makes web page interactive",
    "Hard work is the key of success",
    "Good things takes time",
    "A person who never made a mistake never tried anything new.",
    "The secret of getting ahead is getting started",
    "We suffer more often in imagination than in reality",
    "Debugging is the part of programming"
    
];

document.addEventListener('copy', (e)=>{
    e.preventDefault();
    alert('chori karna buri bat hai 💢')
})

let start , txt = texts[Math.floor(Math.random()*texts.length)];
document.getElementById('text').innerText = txt;

function startTimer(){
    if(!start) start = Date.now();
}

function checkSpeed(){
    let types = document.getElementById('input').value.trim();
    if (types !== txt) return alert('Text does not match!');
    let sec = (Date.now() - start) /1000;
    let wpm = Math.round((types.split("").length / sec)*60);
    document.getElementById('result').innerText = `⌚ ${sec.toFixed(1)}s | ⚡ ${wpm} WPM `

} 
