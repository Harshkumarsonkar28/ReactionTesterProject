//  time starts

 let starttime = new Date().getTime();  

//  for generating random color we use hexacode 
function randomcolor(){
    let hexa = "0123456789ABCDEF";
    let color = "#"
    for(let i = 0 ; i < 6 ; i++){
        color += hexa[Math.floor(Math.random()*16)];
    }
    // after generating color return back to the function
    return color;
}

 function movebox(){
    // declaring  the variables for all the positions
    let left ;
    let top;
    let right ;
    let wh ;
    // generating the random number for shape positions
    left = Math.random()*400;
    right = Math.random()*400;
    top = Math.random()*400;
    wh = ((Math.random()*300)+100);
    let shape = document.getElementById("shape");
    // conconates pixcels for positions
    shape.style.left = left + "px";
    shape.style.left = right + "px";
    shape.style.top = top + "px";
    shape.style.width = wh + "px";
    shape.style.height = wh + "px";

    // using randomcolor function in the shape background style
    shape.style.backgroundColor = randomcolor();
    shape.style.display = "block";
    starttime = new Date().getTime();  

 }
//  calling the movebox function
movebox()


document.getElementById("shape").addEventListener('click',function(){
    document.getElementById("shape").style.display= "none";
    let endtime  = new Date().getTime();
    let totaltime = (endtime-starttime)/1000 ;
    alert(totaltime +"s");
    movebox()
})