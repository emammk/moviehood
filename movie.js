// api


let API_KEY = 'a3024bf0fdcd93393a2a233cd5388ad8'
let API_URL = 'https://api.themoviedb.org/3/movie/popular?api_key=a3024bf0fdcd93393a2a233cd5388ad8&language=en-US&page=1'
let IMG_URL = 'https://image.tmdb.org/t/p/w500'
let search_URL = 'https://api.themoviedb.org/3/search/movie?api_key=a3024bf0fdcd93393a2a233cd5388ad8&query='
let API_GENRE ='https://api.themoviedb.org/3/genre/movie/list?api_key=a3024bf0fdcd93393a2a233cd5388ad8&language=en-US'


const genres={
  "genres": [
    { "id": 28, "name": "Action" },
    { "id": 12, "name": "Adventure" },
    { "id": 16, "name": "Animation" },
    { "id": 35, "name": "Comedy" },
    { "id": 80, "name": "Crime" },
    { "id": 99, "name": "Documentary" },
    { "id": 18, "name": "Drama" },
    { "id": 10751, "name": "Family" },
    { "id": 14, "name": "Fantasy" },
    { "id": 36, "name": "History" },
    { "id": 27, "name": "Horror" },
    { "id": 10402, "name": "Music" },
    { "id": 9648, "name": "Mystery" },
    { "id": 10749, "name": "Romance" },
    { "id": 878, "name": "Science Fiction" },
    { "id": 10770, "name": "TV Movie" },
    { "id": 53, "name": "Thriller" },
    { "id": 10752, "name": "War" },
    { "id": 37, "name": "Western" }
  ]
}

let selectedGenre=[]






const main = document.getElementById("main")

const tagsEl=document.getElementById("tags")

// pagination
const prev=document.getElementById("prev")
const next=document.getElementById("next")
const current=document.getElementById("current")


let currentPage=1;
let nextPage=2;
let prevPage=3;
let lastUrl="";
let totalPage=100;

// serch bar

const form = document.getElementById("form");
const search = document.getElementById("search")





getMovies(API_URL)

// fecthing

function getMovies(url) {
    lastUrl=url;  // pagination
    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data.results);
            showMovies(data.results)


             currentPage=data.page;//pagination
             nextPage=currentPage+1;
             prevPage=currentPage-1;
             totalPage=data.total_pages;

             current.innerText=currentPage;

            if(currentPage <= 1){
                prev.classList.add("disabled");
                next.classList.remove("disabled");
            }else if(currentPage>=totalPage)
            {
                 prev.classList.remove("disabled");
                next.classList.add("disabled");
            }else{
                 prev.classList.remove("disabled");
                next.classList.remove("disabled");
            }
            tagsEl.scrollIntoView({behavior : "smooth"})

        })
}


function showMovies(data) {
    main.innerHTML = "";
    data.forEach(movie => {
        let { title, poster_path, vote_average, overview, release_date } = movie;
        // release date

        let year = release_date ? release_date.slice(0, 4) : "N/A"
        let movieEl = document.createElement('div')
        movieEl.classList.add('movie');
        movieEl.innerHTML = `
        <img class="w-100"
                src="${poster_path?IMG_URL + poster_path:"https://images.unsplash.com/photo-1760509811587-c15b8dbd069f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500"}
                alt="${title}">
            <div class="movie-title pt-2 ps-3 pe-3">
                <h3>${title}<span class="fs-6 p-0 m-2 ">(${year})</span></h3>
                <span class="${getcolor(vote_average)}">${vote_average.toFixed(1)}</span>
            </div>
            <div class="overview">
                <h4>${title} ${year}</h4>
                <p>${overview}</p>
            </div>`

        main.appendChild(movieEl)
    });

}

// rating

function getcolor(vote) {
    if (vote >= 8) {
        return "green"

    }
    else if (vote >= 5) {
        return "orange"
    }
    else {
        return "red"
    }
}


// search function

form.addEventListener('submit', (event) => {
    event.preventDefault()

    const searchTerm = search.value;
    selectedGenre=[];
    setGenre();

    if (searchTerm) {
        getMovies(search_URL + searchTerm)
    }
    else {
        getMovies(API_URL)
    }

})


// genres

setGenre()

function setGenre(){
    tagsEl.innerHTML="";
    genres.genres.forEach(genre => {
        const tg =document.createElement("div");
        tg.classList.add("tag");
        tg.id=genre.id;
        tg.innerText=genre.name;
        tg.addEventListener("click",()=>{
            if(selectedGenre.length==0){
                selectedGenre.push(genre.id)
            }else{
                if(selectedGenre.includes(genre.id)){
                    selectedGenre.forEach((id,idx) => {
                        if(id== genre.id){
                            selectedGenre.splice(idx,1);
                        }

                    })
                }else{
                    selectedGenre.push(genre.id)
                }
            }
            console.log(selectedGenre);
            getMovies(`https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genre.id}`)
            selection()

        })
        tagsEl.append(tg);
    })

}


// selection

function selection(){
    const tags=document.querySelectorAll(".tag");
    tags.forEach(tag=>{
        tag.classList.remove("highlight")
    })
    clearbtn()
    if(selectedGenre.length!=0){
    selectedGenre.forEach(id=> {
    const highlight=document.getElementById(id);
    highlight.classList.add("highlight")

    })
    }
    
}

// clearbtn
function clearbtn(){
    let clearbtn=document.getElementById("clear")
    if(clearbtn){
        clearbtn.classList.add("highlight")

    }else{
    let clear=document.createElement("div");
    clear.classList.add("tag","highlight");
    clear.id="clear";
    clear.innerText="clear X";
    clear.addEventListener("click", ()=>{
        selectedGenre=[];
        setGenre();
       getMovies(API_URL);
    })
    tagsEl.append(clear)
    }
}


// pagination

next.addEventListener("click",() =>{
    if(nextPage<=totalPage){
        pageCall(nextPage);
    }
})

prev.addEventListener("click",()=>{
    if(prevPage>=0){
        pageCall(prevPage);
    }
})

function pageCall(page){
   let urlSplit=lastUrl.split("?");
   let query=urlSplit[1].split("&");
   let key=query[query.length-1].split("=");
   
   if (key[0] !="page"){
    let Url=lastUrl+"&page="+page;
    getMovies(Url)

   }else{
    key[1]=page.toString();
    key[1] = page.toString();
    query[query.length - 1] = key.join("=");
    let joinedQuery = query.join("&");
    let url = urlSplit[0] + "?" + joinedQuery;
    getMovies(url)
   }

}
















// form validation;

document.getElementById("mail").addEventListener("submit", function (event) {
    event.preventDefault();

    let name= document.getElementById("name").value.trim();
    let number= document.getElementById("number").value.trim();
    let email= document.getElementById("e-mail").value.trim();
    let message= document.getElementById("message").value.trim();

    let nameError=document.getElementById("nameerror");
    let numberError=document.getElementById("numbererror");
    let emailError=document.getElementById("emailerror");

    nameError.textContent="";
    numberError.textContent="";
    emailError.textContent="";

    let isvalid =true;

// name

    if(name===""){
        nameError.textContent="name is required";
        isvalid=false;
    }else if (!/^[A-Za-z\s]+$/.test(name)){
        nameError.textContent="only letters allowed"
        isvalid=false;
    }
    // number

    if(number===""){
        numberError.textContent="number is required"
        isvalid=false;
    }else if(!/^\d{10}$/.test(number)){
        numberError.textContent="only numbers allowed"
        isvalid=false;
    }
    // email
    let emailpattern= /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(email===""){
        emailError.textContent="email is required"
        isvalid=false;
    }else if(!emailpattern.test(email)){
        emailError.textContent="invalid format"
        isvalid=false;
    }

    if(!isvalid){
        return;
    }



// EMAIL JS


    let data={name,number,email,message};



     emailjs
        .send("service_lj459iy", "template_cwpyqol", data)
        .then((res) => {
            alert("success");
            document.getElementById("mail").reset();
        })
        .catch((error) => {
            alert("failed" + error);

        })

    
})




// function sendEmail(event) {
//     event.preventDefault()
//     // let data={
//     //     name :document.getElementById("name").value,
//     //     number:document.getElementById("number").value,
//     //     email:document.getElementById("e-mail").value,
//     //     message:document.getElementById("message").value,

//     // };
   
// }






// testing



// // Select all navbar links
// const navLinks = document.querySelectorAll('.navbar a');
// const sections = document.querySelectorAll('main section');

// // Scroll spy function
// window.addEventListener('scroll', () => {
//     let current = '';

//     sections.forEach(section => {
//         const sectionTop = section.offsetTop - 100; // adjust for navbar height
//         const sectionHeight = section.offsetHeight;
//         if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
//             current = section.getAttribute('id');
//         }
//     });

//     navLinks.forEach(link => {
//         link.classList.remove('active');
//         if (link.getAttribute('href') === `#${current}`) {
//             link.classList.add('active');
//         }
//     });
// });

// // Optional: Smooth scroll on click (not needed if using CSS scroll-behavior)
// navLinks.forEach(link => {
//     link.addEventListener('click', e => {
//         e.preventDefault();
//         const targetId = link.getAttribute('href').substring(1);
//         const targetSection = document.getElementById(targetId);
//         window.scrollTo({
//             top: targetSection.offsetTop - 70, // offset for fixed navbar
//             behavior: 'smooth'
//         });
//     });
// });





