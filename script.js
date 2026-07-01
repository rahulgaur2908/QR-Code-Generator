const qrText = document.getElementById("qr-text");
const sizes = document.getElementById("sizes");
const generateBtn = document.getElementById("generateBtn");
const downloadBtn= document.getElementById("downloadBtn");

const qrContainer = document.querySelector('.qr-body');
let size = 100;

generateBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    if(qrText.value.length > 0){
       generateQRCode();
    }
      else{
        alert("Enter the Text or URL to generate your QRCode");
    }
});

sizes.addEventListener('change', (e)=>{
    size = e.target.value;
    isEmptyInput();
});

downloadBtn.addEventListener('click', () =>{
    let img = document.querySelector('.qr-body img');
    if(img !== null){
        let imgAtrr = img.getAttribute('src');
        downloadBtn.setAttribute("href", imgAtrr);
    }
    else{
        downloadBtn.setAttribute("href", $(document.querySelector('canvas').toDataURL()));
    }
})

function isEmptyInput(){
    if(qrText.value.length > 0){
        generateQRCode();
    }
    else{
        alert("Enter the Text or URL to generate your QRCode");  //(By If-Else)
    }

    //qrText.value.length > 0 ? generateQRCode : alert("Enter the Text or URL to generate your QRCode");(By Ternery opreator)
}

function generateQRCode(){
    qrContainer.innerHTML = "";
    new QRCode(qrContainer, {
        text: qrText.value,
        height: size,
        width: size,
        colorlight: "#ffffff",
        colorDark: "#000000",

    });
}