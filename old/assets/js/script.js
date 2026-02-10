
// Random BG-Color
document.addEventListener('DOMContentLoaded', () => {
    const colors = ['#6D8DB8', '#000000', '#191919'];
    document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]; s
});


// let it snow
document.addEventListener('DOMContentLoaded', () => {
    var year = new Date().getFullYear().toString();
    var today = new Date();
    if(today > new Date("Dec 1,"+ year || today < new Date("Jan 3,"+ year))){
        for(let i = 0; i < 10 ; i++){
            document.getElementById("snowflakes").innerHTML += '<div class="snowflake"><div class="inner">❅</div></div>'
        }
    }


});


//Copy Discord username to clipboard
function copyToClipboard(text) {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    alert('Copied Name to Clipboard: ' + text);
}


//B-Day Timer:----------





//--------------------------
