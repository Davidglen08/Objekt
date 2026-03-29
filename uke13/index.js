let personer = document.getElementById("personer")
let searc = document.getElementById("searc")
let btn = document.getElementById("btn")

const person1 = {
    firstName: "Martin",
    lastName: "KS",
    age: 16,
    isEmployed: true,
    info: "Jeg liker å henge med barn",
    bilde: "https://www.bing.com/images/search?view=detailV2&ccid=OuhlaDIP&id=3845E51F24A0C46AA376C5A1D3A2AEF0A2BEF7EB&thid=OIP.OuhlaDIPQHxlgEyZs04VYwHaEK&mediaurl=https%3a%2f%2fi.abcnewsfe.com%2fa%2f4fdec20b-181f-4e64-815b-1fcc8104a107%2fjeffrey-epstein-rt-gmh-230602_1685726052800_hpMain_2_16x9t.jpg&cdnurl=https%3a%2f%2fth.bing.com%2fth%2fid%2fR.3ae86568320f407c65804c99b34e1563%3frik%3d6%252fe%252bovCuotOhxQ%26pid%3dImgRaw%26r%3d0&exph=1727&expw=3072&q=epstein&FORM=IRPRST&ck=9E482703F242ECDEC75ACD177F372E9B&selectedIndex=3&itb=0"
}

const person2 = {
    firstName: "Kevin",
    lastName: "RÆGGG",
    age: 18,
    isEmployed: false,
    info: "jeg hater sjokolade",
    bilde: "https://www.bing.com/images/search?view=detailV2&ccid=OuhlaDIP&id=3845E51F24A0C46AA376C5A1D3A2AEF0A2BEF7EB&thid=OIP.OuhlaDIPQHxlgEyZs04VYwHaEK&mediaurl=https%3a%2f%2fi.abcnewsfe.com%2fa%2f4fdec20b-181f-4e64-815b-1fcc8104a107%2fjeffrey-epstein-rt-gmh-230602_1685726052800_hpMain_2_16x9t.jpg&cdnurl=https%3a%2f%2fth.bing.com%2fth%2fid%2fR.3ae86568320f407c65804c99b34e1563%3frik%3d6%252fe%252bovCuotOhxQ%26pid%3dImgRaw%26r%3d0&exph=1727&expw=3072&q=epstein&FORM=IRPRST&ck=9E482703F242ECDEC75ACD177F372E9B&selectedIndex=3&itb=0"
}

btn.addEventListener("click", function () {
  let value = btn.value;
 
  personer.forEach(personer => {
    if (personer.forNavn === value) {
        console.log(personer.forNavn);
       
        document.getElementById("forNavn").innerText = personer.forNavn
        document.getElementById("etterNavn").innerText = personer.etterNavn
        document.getElementById("bildet").src = personer.bildet
        document.getElementById("stilling").innerText = personer.stilling
        document.getElementById("info").innerText = personer.info
        console.log(document.getElementById("bildet"));
    }
  });
})