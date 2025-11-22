let cakesList = [
    ["cake16.png", "cake17.png", "cake18.png", "cake19.png","cake20.png"],

    ["cake11.png", "cake12.png", "cake13.png", "cake14.png","cake15.png"],

    ["cake6.png", "cake7.png", "cake8.png", "cake9.png","cake10.png"],

    ["cake1.png", "cake2.png", "cake3.png", "cake4.png","cake5.png"]

];
let name3; 
let summitFirst3=17;
let summitFirst3Name;
let summitScond3=17;
let summitScond3Name;
let summitThird3=17;
let summitThird3Name;
name3=localStorage.getItem("name");
if (localStorage.getItem("savedValueFirst3") !== null) {
    summitFirst3 = localStorage.getItem("savedValueFirst3");//savedValue1;
    summitFirst3Name = localStorage.getItem("savedValueFirst3Name");
}
if (localStorage.getItem("savedValueScond3") !== null) {
    summitScond3 = localStorage.getItem("savedValueScond3");//savedValue1;
    summitScond3Name = localStorage.getItem("savedValueScond3Name");
}
if (localStorage.getItem("savedValueThird3") !== null) {
    summitThird3 = localStorage.getItem("savedValueThird3");//savedValue1;
    summitThird3Name = localStorage.getItem("savedValueThird3Name");
}
if(null === localStorage.getItem("isRefresh3"))
{
localStorage.setItem("isRefresh3", true);
localStorage.setItem("name", name3);

localStorage.setItem("savedValueFirst3", summitFirst3);
localStorage.setItem("savedValueFirst3Name", summitFirst3Name)

localStorage.setItem("savedValueScond3", summitScond3);
localStorage.setItem("savedValueScond3Name", summitScond3Name);

localStorage.setItem("savedValueThird3", summitThird3);
localStorage.setItem("savedValueThird3Name", summitThird3Name);

location.reload();
}


let existNer=false;
let existCake1=false;
let existCake2=false;
let existCake3=false;
let srcNer;
let srcCake1;
let srcCake2;
let srcCake3;
let isNer=false
let isCake1=false
let isCake2=false
let isCake3=false
 
 let nerj=Math.floor(Math.random() * 5);

 let cake1j=Math.floor(Math.random() * 5);
 
 let cake2j=Math.floor(Math.random() * 5);

 let cake3j=Math.floor(Math.random() * 5);
 

function chooseNer(img) {
    var sound = document.getElementById("sound2");
    sound.play();
    existNer=true;
    if(existCake1&&existCake2&&existCake3&&existNer){
        enableButton()
    }
    let ner = document.getElementById("ner");
    let existingImgNer = ner.querySelector('img');
    if (existingImgNer) {
        existingImgNer.setAttribute("src", img.src);
        existingImgNer.style.width = "70%";
        existingImgNer.style.height = "70%";
    } else {
        let nerp = document.createElement('img');
        nerp.setAttribute("src", img.src);
        nerp.style.width = "70%";
        nerp.style.height = "70%";
        ner.appendChild(nerp);
         
    } 
    srcNer="."+img.src.split('t').pop()
    let fileName = img.src.split('/').pop();
        
    if(fileName ==cakesList[0][nerj]){
        isNer=true
    }
    else{
        isNer=false
    }
   
    
}
function chooseCake1(img) {
    var sound = document.getElementById("sound2");
    sound.play();
    existCake1=true;
    if(existCake1&&existCake2&&existCake3&&existNer){
        enableButton()
    }
    let cake1 = document.getElementById("cake1");
    let existingImgCake1 = cake1.querySelector('img');
    if (existingImgCake1) {
        existingImgCake1.setAttribute("src", img.src);
        existingImgCake1.style.width = "70%";
        existingImgCake1.style.height = "70%";
    } else {
        let cake1p = document.createElement('img');
        cake1p.setAttribute("src", img.src);
        cake1p.style.width = "70%";
        cake1p.style.height = "70%";
        cake1.appendChild(cake1p);
    }
    let fileName = img.src.split('/').pop();
    srcCake1="."+img.src.split('t').pop()
    if(fileName ==cakesList[1][cake1j]){
        isCake1=true
    }
    else{
        isCake1=false
    }
}
function chooseCake2(img) {
    var sound = document.getElementById("sound2");
    sound.play();
    existCake2=true;
    if(existCake1&&existCake2&&existCake3&&existNer){
        enableButton()
    }
    let cake2 = document.getElementById("cake2");
    let existingImgCake2 = cake2.querySelector('img');
    if (existingImgCake2) {
        existingImgCake2.setAttribute("src", img.src);
        existingImgCake2.style.width = "70%";
        existingImgCake2.style.height = "70%";
    } else {
        let cake2p = document.createElement('img');
        cake2p.setAttribute("src", img.src);
        cake2p.style.width = "70%";
        cake2p.style.height = "70%";
        cake2.appendChild(cake2p);
    }
    let fileName = img.src.split('/').pop();
    srcCake2="."+img.src.split('t').pop() 
    if(fileName ==cakesList[2][cake2j]){
        isCake2=true
    }
    else{
        isCake2=false
    }
}
function chooseCake3(img) {
    var sound = document.getElementById("sound2");
    sound.play();
    existCake3=true;
    if(existCake1&&existCake2&&existCake3&&existNer){
        enableButton()
    }
    let cake3 = document.getElementById("cake3");
    let existingImgCake3 = cake3.querySelector('img');
    if (existingImgCake3) {
        existingImgCake3.setAttribute("src", img.src);
        existingImgCake3.style.width = "70%";
        existingImgCake3.style.height = "70%";
        
    } else {
        let cake3p = document.createElement('img');
        cake3p.setAttribute("src", img.src);
        cake3p.style.width = "70%";
        cake3p.style.height = "70%";
        cake3.appendChild(cake3p);
    }
    let fileName = img.src.split('/').pop();
    srcCake3="."+img.src.split('t').pop()
    
    if(fileName ==cakesList[3][cake3j]){
        isCake3=true
    }
    else{
        isCake3=false
    }
}
let containerCount = 0;
let topOffset = 0; // Initial offset from the top


function displayImages() {
    containerCount++;
    document.getElementById("geuss").textContent = 16-containerCount;
    disableButton();
    var sound = document.getElementById("sound2");
    sound.play();
    existNer=false;
    existCake1=false;
    existCake2=false;
    existCake3=false;
    let cntRight=0
    if (isNer == true)
        cntRight++;
    if (isCake1 == true)
        cntRight++;
    if (isCake2 == true)
        cntRight++;
    if (isCake3 == true)
        cntRight++;
    if (cntRight == 4) {
        localStorage.setItem("isRefresh3", null);
        var sound = document.getElementById("win");
        sound.play();
        
         if(summitFirst3>containerCount) {
       
         localStorage.setItem("savedValueThird3",summitScond3);
         localStorage.setItem("savedValueThird3Name",summitScond3Name);

         localStorage.setItem("savedValueScond3",summitFirst3);
         localStorage.setItem("savedValueScond3Name",summitFirst3Name);

         localStorage.setItem("savedValueFirst3",containerCount);
         localStorage.setItem("savedValueFirst3Name",name3);
         
        var overlay = document.getElementById("overlay");
         var popup = document.getElementById("popupSummit");
         var newParagraph = document.createElement("p");
        newParagraph.textContent = "record: "+(15-containerCount)*10;
        var contentSummitDiv = document.getElementById("contentSummit");
        contentSummitDiv.appendChild(newParagraph);
        popupSummit.style.display = 'block';
         overlay.style.display = 'block';   
        }
        else{
            if(containerCount<summitScond3){
                localStorage.setItem("savedValueThird3",summitScond3);
                localStorage.setItem("savedValueThird3Name",summitScond3Name);

                localStorage.setItem("savedValueScond3",containerCount);
                localStorage.setItem("savedValueScond3Name",name3);
       
            }
            else if(containerCount<summitThird3){
                localStorage.setItem("savedValueThird3",containerCount);
                localStorage.setItem("savedValueThird3Name",name3);
            }
            var sound = document.getElementById("win");
            sound.play();
            var overlay = document.getElementById("overlay");
              var popup = document.getElementById("popup");
            var paragraph = document.createElement("p");
            paragraph.textContent = "score: "+(15-containerCount)*10;
             var contentDiv = document.getElementById("content");
            contentDiv.appendChild(paragraph);
           popup.style.display = 'block';
            overlay.style.display = 'block';   
        }
       }
    else if(containerCount==16){
        var sound = document.getElementById("fail");
        sound.play();
        localStorage.setItem("isRefresh2", null);
       if(null !== localStorage.getItem("savedValueFirst2"))
        {
            summitFirst2 = localStorage.getItem("savedValueFirst2");
            summitFirst2Name = localStorage.getItem("savedValueFirst2Name");

        }
        var overlay = document.getElementById("overlay");
        var popup = document.getElementById("popupFailed");
        popup.style.display = 'block';
        overlay.style.display = 'block';   

    }
    else {
        if(containerCount<=5){
            var container = document.createElement('div');
            container.id = 'imageContainer_' + containerCount;
            container.classList.add('imageContainer');
            container.style.top = topOffset + '1px'; // Set the top position dynamically
    
            // Create and append images to the container
            var nerImage = createNer(srcNer);
            var cake1Image = createCake1(srcCake1);
            var cake2Image = createCake2(srcCake2);
            var cake3Image = createCake3(srcCake3);
    
            container.appendChild(nerImage);
            container.appendChild(cake1Image);
            container.appendChild(cake2Image);
            container.appendChild(cake3Image);
    
            // Create paragraph element to display cntRight
            var cntRightParagraph = document.createElement('p');
            cntRightParagraph.textContent =cntRight+' :ניחושים נכונים';
    
    
            // Append the paragraph to the container
            container.appendChild(cntRightParagraph);
    
            // Update topOffset for the next container
            topOffset += container.clientHeight + 20; // Adding 20px for margin
    
            // Append the container to the body
            document.body.appendChild(container);
    
            let ner = document.getElementById("ner");
            let cake1 = document.getElementById("cake1");
            let cake2 = document.getElementById("cake2");
            let cake3 = document.getElementById("cake3");
    
            // Clear the contents of the divs
            ner.innerHTML = '';
            cake1.innerHTML = '';
            cake2.innerHTML = '';
            cake3.innerHTML = '';
            }
    
            else if(containerCount<=10){
            if(containerCount===6){
                topOffset = 0;
    
            }
            let t = 0;
            var container = document.createElement('div');
            container.id = 'imageContainer_' + containerCount;
            container.classList.add('imageContainer');
            container.style.top = topOffset + '1px'; // Set the top position dynamically
            container.style.right = t + '7.5%';
    
            // Create and append images to the container
            var nerImage = createNer(srcNer);
            var cake1Image = createCake1(srcCake1);
            var cake2Image = createCake2(srcCake2);
            var cake3Image = createCake3(srcCake3);
    
            container.appendChild(nerImage);
            container.appendChild(cake1Image);
            container.appendChild(cake2Image);
            container.appendChild(cake3Image);
    
            // Create paragraph element to display cntRight
            var cntRightParagraph = document.createElement('p');
            cntRightParagraph.textContent =cntRight+' :ניחושים נכונים';
    
    
            // Append the paragraph to the container
            container.appendChild(cntRightParagraph);
    
            // Update topOffset for the next container
            topOffset += container.clientHeight + 20; // Adding 20px for margin
    
            // Append the container to the body
            document.body.appendChild(container);
    
            let ner = document.getElementById("ner");
            let cake1 = document.getElementById("cake1");
            let cake2 = document.getElementById("cake2");
            let cake3 = document.getElementById("cake3");
    
            // Clear the contents of the divs
            ner.innerHTML = '';
            cake1.innerHTML = '';
            cake2.innerHTML = '';
            cake3.innerHTML = '';
            }
            else{
                if(containerCount===11){
                    topOffset = 0;
        
                }
                let t = 0;
                var container = document.createElement('div');
                container.id = 'imageContainer_' + containerCount;
                container.classList.add('imageContainer');
                container.style.top = topOffset + '1px'; // Set the top position dynamically
                container.style.right = t + '15%';
        
                // Create and append images to the container
                var nerImage = createNer(srcNer);
                var cake1Image = createCake1(srcCake1);
                var cake2Image = createCake2(srcCake2);
                var cake3Image = createCake3(srcCake3);
        
                container.appendChild(nerImage);
                container.appendChild(cake1Image);
                container.appendChild(cake2Image);
                container.appendChild(cake3Image);
        
                // Create paragraph element to display cntRight
                var cntRightParagraph = document.createElement('p');
                cntRightParagraph.textContent =cntRight+' :ניחושים נכונים';
        
        
                // Append the paragraph to the container
                container.appendChild(cntRightParagraph);
        
                // Update topOffset for the next container
                topOffset += container.clientHeight + 20; // Adding 20px for margin
        
                // Append the container to the body
                document.body.appendChild(container);
        
                let ner = document.getElementById("ner");
                let cake1 = document.getElementById("cake1");
                let cake2 = document.getElementById("cake2");
                let cake3 = document.getElementById("cake3");
        
                // Clear the contents of the divs
                ner.innerHTML = '';
                cake1.innerHTML = '';
                cake2.innerHTML = '';
                cake3.innerHTML = '';
                }
    }
}
function createNer(src) {
  var img = document.createElement('img');
  img.src = src;
  img.classList.add('nerImage');
  return img;
}
function createCake1(src) {
    var img = document.createElement('img');
    img.src = src;
    img.classList.add('cake1Image');
    return img;
  }function createCake2(src) {
    var img = document.createElement('img');
    img.src = src;
    img.classList.add('cake2Image');
    return img;
  }function createCake3(src) {
    var img = document.createElement('img');
    img.src = src;
    img.classList.add('cake3Image');
    return img;
  }
  function enableButton() {
    var button = document.getElementById("displayButton");
    button.disabled = false;
  }
  
  function disableButton() {
    var button = document.getElementById("displayButton");
    button.disabled = true;
  }
  
  function sound1() {
    var sound = document.getElementById("s");
    sound.play();
}
