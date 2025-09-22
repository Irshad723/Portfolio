let cvbtn = document.querySelector(".cv-button");

cvbtn.addEventListener("click",()=>{
    window.open("https://drive.google.com/file/d/18OUA9r4u0_n781f-T4u1_15KIwwxV-_V/view")
})

let househunt_code_btn=document.querySelector("#p1code");

househunt_code_btn.addEventListener("click",()=>{
    window.open("https://github.com/Irshad723/HouseHunt");
})

// let househunt_try = document.querySelector("#p1try-it");

// househunt_try.addEventListener("click",()=>{
//     window.open("https://github.com/Irshad723/HouseHunt");
// })

let encryption_code_btn=document.querySelector("#p2code");

encryption_code_btn.addEventListener("click",()=>{
    window.open("https://github.com/Irshad723/ENCRYPTIT");
})

let encryption_try = document.querySelector("#p2try-it");

encryption_try.addEventListener("click",()=>{
    window.open("https://irshad723.github.io/ENCRYPTIT/");
})

let python_certificate=document.querySelector("#python-certificate");

python_certificate.addEventListener("click",()=>{
    window.open("https://drive.google.com/file/d/1hqBsU4PH1DOtiVRSmWjfpFf0Y0omM1Ua/view");
})

let ai_certificate=document.querySelector("#ai-certificate");

ai_certificate.addEventListener("click",()=>{
    window.open("https://drive.google.com/file/d/1YNf_4dtn_o6bm9xq6_XwnrQoHzxBvsUc/view");
})

let tcs_certificate=document.querySelector("#tcs-certificate");

tcs_certificate.addEventListener("click",()=>{
    window.open("https://drive.google.com/file/d/1YLq9BEsbcz-Vaa-gwh4BxQqrhJnUcF5w/view");
})

let genai_certificate = document.querySelector("#genai-certificate")
    genai_certificate.addEventListener("click",()=>{
    window.open("https://drive.google.com/file/d/1KWnXWR5qkHNgOWbb4DTBWJpEckmahRo4/view");
})

// email sending

function sendMaii(){
    let parameters={
        name : document.getElementById("name").value,
        email : document.getElementById("email").value,
        message : document.getElementById("message").value,
    }

    emailjs.send("service_ckywdyp","template_apqw5u9",parameters)
    .then(()=> {alert("Email sent")}).catch((error)=>{console.error("Email not sent",error);
        alert("Email not sent")})
}

let email_submit_btn= document.querySelector("#form-submit")
email_submit_btn.addEventListener("click",function(e){
    e.preventDefault();
    sendMaii();
});


let insta_logo=document.querySelector("#insta");
insta_logo.addEventListener("click",()=>{
    window.open("https://www.instagram.com/_.irshad.ahmed._?igsh=MXIzNXY3M2gzMng4aA==");
})

let linkedin_logo=document.querySelector("#linkedin");
linkedin_logo.addEventListener("onclick",()=>{
    window.open("https://www.linkedin.com/in/kalyandurg-irshad-723492s/");
})

let github_logo=document.querySelector("#github");
github_logo.addEventListener("click",()=>{
    window.open("https://github.com/Irshad723");
})


// voice assistant