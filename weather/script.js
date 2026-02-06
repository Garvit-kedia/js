let inp = document.getElementById('search')
let button=document.getElementById('butt')
let city=document.getElementById('city')
let temp=document.getElementById('temp')
let time=document.getElementById('time')

async function getData(cityname) {
let result=await fetch(`https://api.weatherapi.com/v1/current.json?key=48e2bb497c004a2d91c23445260602&q=${cityname}&aqi=no`)
return await result.json()
    
}

button.addEventListener('click', async()=>{
    const value=inp.value;
    const res=await getData(value)
    console.log(res);
    
    city.innerText=`${res.location.name}`
    time.innerText=`${res.location.localtime},${res.location.name}`
    // temp.innerText=`${res.current_temp.temp_c}`


    


})
let username=document.getElementById('username')
let see=document.getElementById('see')
see.addEventListener('click',()=>{
    const val=username.value;
    localStorage.setItem('name',val)
    location.reload()
})
window.addEventListener("load",()=>{
    const v=localStorage.getItem('name')
    city.innerText=v;

})

