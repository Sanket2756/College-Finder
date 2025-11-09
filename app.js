// let url2 = "https://dog.ceo/api/breeds/image/random";
let btn = document.querySelector("button");
// document.body.append(btn);
// btn.innerText = "Click me";


// btn.addEventListener("click",async()=>{
//     let res = await GetImage();
//     let img = document.querySelector("#imggg");
//     img.src = res.data.message;
//     console.log(res.data.message);
// })

// async function GetImage() {
//     let res = await axios.get(url2);
//     return res;
// }


// //joke API 
// let url3 = "https://official-joke-api.appspot.com/random_joke";
// let p = document.querySelector("p");
// // let btn = document.querySelector("button"); 

// btn.addEventListener("click", async () => {
//     try {
//         let res = await GetJoke();
//         console.log(res.data.setup,res.data.punchline); 
//         let joke = `${res.data.setup} 😄 ${res.data.punchline}`;
//         p.innerText = joke; 
//     } catch (e) {
//         console.log("There is an Error", e);
//         p.innerText = "Oops! Couldn't fetch a joke right now 😅";
//     }
// });

// async function GetJoke() {
//     let res = await axios.get(url3);
//     return res;
// }

// How to Add own
let url = "https://api.codetabs.com/v1/proxy/?quest=https://universities.hipolabs.com/search?country=";
let p = document.querySelector("p");

btn.addEventListener("click", async () => {
    let country = document.querySelector("input").value;
    let res = await GetColleges(country);
    // console.log(res);
    Show(res);
});

function Show(res){
    let list = document.querySelector("#result");
    list.innerText = "";
    for(col of res){
        console.log(col.name);
        let li = document.createElement("li");
        li.innerText = col.name;
        list.appendChild(li);
    }
}

// let btn = document.createElement("button");
// let p = document.createElement("p");
// btn.innerText = "Click me";
// document.body.append(btn);
// document.body.append(p);

// let url = "https://catfact.ninja/fact";


// btn.addEventListener("click",async(data)=>{
//         p.innerText = await GetFact();
// })


async function GetColleges(country) {
    try {
        let res = await axios.get(url + country);
        return res.data;
    } catch (e) {
        console.log("Error:", e);
    }
}














// async function GetFact() {
//     try{
//         let res = await fetch(url);
//         let data = await res.json();
//         console.log(data.fact);
//     }
//     catch(e){
//         console.log("error");
//     }
// }

// GetFact();