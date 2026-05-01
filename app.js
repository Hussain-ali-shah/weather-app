let input = document.querySelector(".input-box");
let searchBtn = document.querySelector(".search-button");
let morebox1 = document.querySelector(".waether-box");
let morebox = document.createElement("div");
morebox.className = "moreBox";
morebox1.append(morebox)
let left = document.querySelector(".left");
let right = document.querySelector(".right");
let liningContainer = document.querySelector(".con-box1");
let lineboxing = document.querySelector(".con-box-child")
let timeContainer = document.querySelector(".timecontainer");
let NewmothContainer = document.querySelector(".previous")
let mothContainer = document.querySelector(".month-container");
let fourMain = document.querySelector(".four-main");
let timerCon = document.querySelector(".timerContainer");
let container2 = document.querySelector(".container2");
let container3 = document.querySelector(".container3");
 const weatherfun = async (city)=>{
 let cityResponse = await fetch(
     `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
  );
  
 let citydata = await cityResponse.json()
 if(!citydata.results || citydata.results.length === 0){
    console.log("not found")
 }
// latitude longitude
 let lat = citydata.results[0].latitude;
 let lon = citydata.results[0].longitude;
 let weatherURL =  
`https://api.open-meteo.com/v1/forecast?
latitude=${lat}
&longitude=${lon}
&current=temperature_2m,weathercode,relative_humidity_2m,wind_speed_10m,wind_direction_10m,visibility
&hourly=temperature_2m,weathercode,is_day
&daily=temperature_2m_max,temperature_2m_min
,weathercode,sunrise,sunset,sunshine_duration
&timezone=auto`
// start and end 
let today = new Date ();
let year = today.getFullYear();
let month = today.getMonth()-1;
let startMonth = new Date(year,month,1);
let endMonth =new Date (year,month+1,0)
if (endMonth > today) {
  endMonth = today;
}
let start = formate (startMonth);
let end = formate(endMonth);
console.log(start,end);

// onemonth url 
let oneUrl = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${start}&end_date=${end}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`;
let response1 = await fetch(oneUrl);
let monthData = await response1.json();
console.log(monthData);
// current weather 
 let response = await fetch(weatherURL);
 let weatherData = await response.json()
 console.log(weatherData);
 // this logic is difficulty hard so i use chatgpt
let now = new Date(weatherData.current.time);
let hourlyTimes = weatherData.hourly.time;
let date = hourlyTimes.findIndex(t => {
    let hourTime = new Date(t);
    return hourTime.getHours() === now.getHours() &&
           hourTime.getDate() === now.getDate();
});
if (date === -1) date = 0;
// daily weather forest 
let current = weatherData.current
console.log(`your city : ${city} , temperature : ${current.temperature_2m} , windspeed : ${current.wind_speed_10m}`);
let dayAraay = weatherData.hourly.is_day;
console.log(dayAraay);
boxes(city,current,dayAraay[date])
//  6 hours weather
let nextText = document.createElement("div");
nextText.className = "Text";
nextText.innerText = "next six hours"
morebox.append(nextText);
let nextSix = weatherData.hourly.weathercode.slice(date , date+6)
console.log(nextSix);
let time = weatherData.hourly.time; 
let tamp = weatherData.hourly.temperature_2m;
 sixBOX(nextSix,dayAraay,date)
let upMain1 = document.createElement("div");
let upMain2 = document.createElement("div");
upMain1.className = "up-main1";
 upMain2.className = "up-main2";
for( let i = date; i<date + 6; i++){
let d = new Date(time[i]); // ISO string from API
    let neww = d.toLocaleTimeString("en-US", {
        hour: "numeric",
        hour12: true
    });
    let upBox1 = document.createElement("div");
   upBox1.className = "upBOx1";
   upBox1.innerText = neww
   let upBox2 = document.createElement("div");
   upBox2.className = "upBOx2";
   upBox2.innerText = tamp[i] + "°C" 
     upMain1.append(upBox1);
      upMain2.append(upBox2);
    console.log(`${neww} → ${tamp[i]}°C`);
}
    morebox.append(upMain1);
    morebox.append(upMain2);
   //  next week data 
  let Text2 = document.createElement("div");
 Text2.className = "Text2";
Text2.innerText = "weekly"
 morebox.append(Text2);
   let maximum = weatherData.daily.temperature_2m_max;
   let minimum = weatherData.daily.temperature_2m_min;
   let weekcode = weatherData.daily.weathercode
   console.log(weekcode);
   
   let weekTime = weatherData.daily.time;
   weekly(weekTime,weekcode,dayAraay,maximum,minimum)
   // for humadity 
   humadityer(current);
   // for wind drection
   windderection(current)
   visability (current)
    twentyFour (weatherData)
     timer (weatherData)
    monthInfo(monthData)
     daysConditions (monthData)
}
function boxes (city, current, dayAraay){
   let boxgent = document.createElement("div");
   boxgent.className = "box-gent";
   let  code = current.weathercode
   for(let i = 0; i<2; i++){
     let  tempBox = document.createElement("div")
      tempBox.className = "temp-box";
      if(i===0){
         tempBox.innerText = city
         tempBox.className = "city"
      }
      else if(i===1){
      tempBox.className = "hello"
       tempBox.style.backgroundSize = "cover";
      tempBox.style.backgroundPosition = "center";
       twoBox(tempBox,current,code, dayAraay)
      changeCalimate(tempBox,null,code,dayAraay)
}   
   boxgent.append(tempBox)
   }
   morebox.append(boxgent)
}
function twoBox (tempBox ,current, code, dayAraay){
   for(let i =0; i<3; i++){
   let  morebox = document.createElement("div");
   morebox.className = "more-box"
   if(i===0){
      morebox.innerText =  `${current.temperature_2m}°C`
   }
   else if(i===1){
      morebox.innerText = `${current.wind_speed_10m}Kmh`
   }
   else {
      changeCalimate(tempBox,morebox,code,dayAraay)
   }
   tempBox.append(morebox)
   }
}
function changeCalimate(tempBox,morebox,code,dayAraay){
   if(dayAraay === 1){
       if(code === 0){
        tempBox.style.backgroundImage = "url('img/R.png')"
       if(morebox)morebox.innerText = "sunny day"
   }
   else if(code === 1 || code === 2){
       tempBox.style.backgroundImage = "url('img/pretty.webp')"
         if(morebox) morebox.innerText = "pretty cloudy"
   }
   else if(code===3){
      tempBox.style.backgroundImage = "url('img/cloudyremover.png')"
          if(morebox) morebox.innerText = "cloudy day"
   }else if(code===45){
      tempBox.style.backgroundImage = "url('img/foggyday.png')"
          if(morebox) morebox.innerText = "fogy day"
   }
   else if(code>=51 && code<=67){
      tempBox.style.backgroundImage = "url('img/rain.png')"
   if(morebox) morebox.innerText = "rain"
   }
   else if(code>=80 && code<=82){
      tempBox.style.backgroundImage = "url('img/removesunshowert.png')"
        if(morebox)  morebox.innerText = "sun shower"
   }
   else if(code>=95){
       tempBox.style.backgroundImage = "url('img/thunderstrom.png')"
          if(morebox) morebox.innerText = "Thunderstorm"
   }
   }
   else{
       if(code === 0){
        tempBox.style.backgroundImage = "url('img/R.png')"
       if(morebox)morebox.innerText = "pretty Night"
   }
   else if(code === 1 || code === 2){
       tempBox.style.backgroundImage = "url('img/pretty.webp')"
         if(morebox) morebox.innerText = "party cloudy"
   }
   else if(code===3){
      tempBox.style.backgroundImage = "url('img/cloudyremover.png')"
          if(morebox) morebox.innerText = "cloudy night"
   }
   else if(code===45){
      tempBox.style.backgroundImage = "url('img/fogynight.png')"
          if(morebox) morebox.innerText = "fogy day"
   }else if(code>=51 && code<=67){
      tempBox.style.backgroundImage = "url('img/rain.png')"
   if(morebox) morebox.innerText = "rain"
   }
   else if(code>=80 && code<=82){
      tempBox.style.backgroundImage = "url('img/removesunshowert.png')"
        if(morebox)  morebox.innerText = "moon shower"
   }
   else if(code>=95){
       tempBox.style.backgroundImage = "url('img/thunderstrom.png')"
          if(morebox) morebox.innerText = "Thunderstorm"
   }
   }
}
function sixBOX (nextSix,dayAraay ,starthour){
   
let upMain = document.createElement("div");
 upMain.className = "up-main";
    nextSix.forEach((code,index) => {
    let upBox = document.createElement("div");
   upBox.className = "upBOx";
      let isday = dayAraay[starthour +index]
      changeCalimate(upBox, null, code, isday);
      upMain.append(upBox);
   });
    morebox.append(upMain);

}
function weekly(weekTime,weekcode,dayAraay,maximum, minimum){
   let weekname = document.createElement("div");
   weekname.className = "weekName";
   let weeklyBox = document.createElement("div");
   weeklyBox.className = "weekBox";
    let weeklyBox2 = document.createElement("div");
   weeklyBox2.className = "weekBox2";
   let weeklyBox3 = document.createElement("div");
   weeklyBox3.className = "weekBox3";
   let today = new Date(weekTime[0])
   today.setHours(0,0,0,0)
   let dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
   for(let i = 0; i<6;i++){
      let weatherDay = document.createElement("div");
      weatherDay.className = "weatherDay"
      let weatherImg = document.createElement("div");
      weatherImg.className = "img-weather";
      let maxbox = document.createElement("div");
      maxbox.className = "maxBox";
      let minBox = document.createElement("div");
      minBox.className = "minBox";
      changeCalimate(weatherImg,null,weekcode[i],1)
      let day = new Date(weekTime[i]);
      day.setHours(0,0,0,0);
      let differentDay = (day-today)/(1000*60*60*24);
      if(differentDay===0){
       weatherDay.innerText = "today"
      }else if(differentDay===1){
         weatherDay.innerText = "Tomorrow";
      }else{
         weatherDay.innerText = dayNames[day.getDay()];
      }
      maxbox.innerText = `max ${maximum[i]}°C`;
      minBox.innerText = `min ${minimum[i]}°C`;
      weekname.append(weatherDay);
      weeklyBox.append(weatherImg)
      weeklyBox2.append(maxbox)
    weeklyBox3.append(minBox)
   }
   morebox.append(weekname)
   morebox.append(weeklyBox)
   morebox.append(weeklyBox2)
    morebox.append(weeklyBox3)
}
searchBtn.addEventListener("click",()=>{
    weatherfun(input.value);
   input.value = ""
   morebox.innerHTML = "" 
   right.innerHTML = ""
   left.innerHTML = ""
   timeContainer.innerHTML = ""
   liningContainer.innerHTML = ""
   timerCon.innerHTML = ""
   mothContainer.innerHTML = ""
   fourMain.innerHTML = ""
})
function humadityer(current){
   let humadity = current.relative_humidity_2m;
   let humadityBox = document.createElement("div");
   let img = document.createElement("div");
   let text = document.createElement("div");
  humadityBox.className = "humadity-box";
  img.className = "img-box";
  text.className = "text-box";
  text.innerHTML = `<span>hummdity</span> ${humadity}%`;
  right.append(humadityBox);
  humadityBox.append(img);
  humadityBox.append(text);
  
}
let windderection = (current)=>{
   let windMain = document.createElement("div");
   windMain.className = "wind-main";
   let mainBox1 = document.createElement("div");
   mainBox1.className = "main-box-1";
   let mainBox2 = document.createElement("div");
    mainBox2.className = "main-box-2";
   let mainBox3 = document.createElement("div");
    mainBox3.className = "main-box-3";
   windMain.append(mainBox1);
   windMain.append(mainBox2);
   windMain.append(mainBox3);
   right.append(windMain);
   createBox(mainBox1,mainBox3)
   windNeedel(mainBox2, current);
}
function createBox (mainBox1,mainBox3){
for(let i = 0; i<=3; i++){
   let decBox = document.createElement("div");
   decBox.className = "AirDec";
   if(i==0){
      decBox.innerHTML = "<span>N</span>";
      mainBox1.append(decBox);
   } else  if(i==1){
      decBox.innerHTML = "<span>E</span>";
       mainBox3.append(decBox);
   }
   else  if(i==2){
      decBox.innerHTML = "<span>W</span>";
       mainBox1.append(decBox);
   }else  if(i==3){
     decBox.innerHTML = "<span>S</span>";
       mainBox3.append(decBox);
   }
}
}
function windNeedel (mainBox2, current){
let degree = current.wind_direction_10m;
let maincenter = document.createElement("div");
let radiusBox = document.createElement("div");
let arrowBox = document.createElement("div");
let arrow = document.createElement("div");
let  needel = document.createElement("div");
radiusBox.style.transform = `translate(-0%, 10%) rotate(${degree}deg)`
maincenter.className = "main-center";
radiusBox.className = "radius";
arrow.className = "arrow";
arrowBox.className = "arrowbox";
needel.className = "needel";
mainBox2.append(maincenter);
maincenter.append(radiusBox)
radiusBox.append(arrowBox);
arrowBox.append(arrow)
arrowBox.append(needel)
};
function visability (current){
   let mainleft = document.createElement("div");
   let h1box = document.createElement("div");
   let vasBox = document.createElement("div");
   let showBox = document.createElement("div");
   let scoreShow = document.createElement("div");
   let vaslineBox = document.createElement("div");
   mainleft.className = "mainLeft";
   h1box.className = "h1box";
   vasBox.className = "vasbox";
   showBox.className = "showBox";
   scoreShow.className = "scoreShow";
   vaslineBox.className = "vasiableBox";
   h1box.innerHTML = `<span> vesability</span>`;
   scoreShow.innerHTML = `<span>vesability</span>: ${100}`;
   left.append(mainleft);
   mainleft.append(h1box);
   mainleft.append(vasBox);
   vasBox.append(showBox);
   showBox.append(scoreShow);
   vasBox.append(vaslineBox);
   vaslineCreate (current,vaslineBox,scoreShow)
};
function vaslineCreate (current,vaslineBox,scoreShow){
  for (let index = 0; index < 13; index++) {
   let vasibile = document.createElement("div");
   vaslineBox.append(vasibile);
    backgroundVas (current,vasibile ,scoreShow)
   if(index == 0 ){
      vasibile.className = "vas1"
   }
   else if(index == 1 ){
      vasibile.className = "vas1"
   } 
    else if(index == 2 ){
      vasibile.className = "vas2"
   } 
    else if(index == 3 ){
      vasibile.className = "vas3"
   } 
   else if(index == 4 ){
      vasibile.className = "vas4"
   } 
   else if(index == 5 ){
      vasibile.className = "vas5"
   } 
   else if(index == 6 ){
      vasibile.className = "vas6"
   } 
   else if(index == 7 ){
      vasibile.className = "vas7"
   } 
    else if(index == 8 ){
      vasibile.className = "vas8"
   } 
    else if(index == 9 ){
      vasibile.className = "vas9"
   } 
    else if(index == 10){
      vasibile.className = "vas10"
   } 
    else if(index == 11 ){
      vasibile.className = "vas11"
   } 
    else if(index == 12 ){
      vasibile.className = "vas12"
   } 
  }
   }
   function  backgroundVas (current,vasibile ,scoreShow){
      let newcode = current.visibility;
      let km =  (newcode / 1000).toFixed(1);
      if(km >= 10){
         if(vasibile) vasibile.style.background = "linear-gradient(to bottom, black, green ,green, green)";
         if(scoreShow) scoreShow.innerText = `clear : ${km}`;
      }
      else if(km >= 5){
         if(vasibile) vasibile.style.background = "linear-gradient(to bottom,black, black, green, green)";
         if(scoreShow) scoreShow.innerText = `modrate : ${km}`;
      }
      else{
         if(vasibile) vasibile.style.background = "linear-gradient(to bottom, black ,black, black ,green)";
         if(scoreShow) scoreShow.innerText = `low : ${km}`;
      }
   }
   function twentyFour (weatherData){
        let time = weatherData.hourly.time; 
        let tamp = weatherData.hourly.temperature_2m;
        let newDate = new Date().toLocaleDateString("en-CA");
        let todayDate = [];
        for(let i = 0; i<time.length; i++){
         if(time[i].startsWith(newDate)){
            todayDate.push({
               times : time[i],
               tamps : tamp[i]
            })
         }
        }
         lineGraph(todayDate);
        twentyarr (todayDate)
   };
   const twentyarr = (todayDate)=>{
   todayDate.forEach(item=>{
    let date = new Date (item.times)
    let hour = date.getHours();
   let convert = date.toLocaleTimeString("en-US",{
      hour: "numeric",
      hour12: true
   })
   let timebox = document.createElement("div");
   timebox.className = "time-box";
   timebox.innerText = convert
   timeContainer.append(timebox)
   })
   }
   function lineGraph(todayDate){
   let newTamp = []
   todayDate.forEach(t=>{
      newTamp.push(t.tamps)
   })
    let canvas = document.createElement("canvas");
     liningContainer.append(canvas);
   let parent = liningContainer
   let ctx = canvas.getContext("2d")
   canvas.width = parent.clientWidth;
   canvas.height = parent.clientHeight;
   let maxTamp = Math.max(...newTamp);
   let minTamp = Math.min(...newTamp);
   let height = canvas.height;
   let width = canvas.width;
   let gapX = width /(24-1);
   let range = maxTamp - minTamp ||1;
   let padding = 30;
   ctx.beginPath()
    newTamp.forEach((t,i)=>{
     let x = i * gapX;
     let y = height - padding -((t-minTamp)/range) * (height -padding *2)
     if(i==0){
      ctx.moveTo(x,y)
     }else{
      ctx.lineTo(x,y)
     }
   })
   ctx.strokeStyle = " black";
     ctx.lineWidth =2;
     ctx.fillStyle = "black";
  ctx.font = "10px Arial";
  ctx.textAlign = "center";
   ctx.stroke()
    newTamp.forEach((t,i)=>{
      let x = i* gapX;
      let y = height - padding - ((t-minTamp)/range) * (height-padding *2)
      ctx.beginPath();
      ctx.arc(x,y,3,0,Math.PI*2);
      ctx.fill();
      ctx.fillText(t+"*",x,y-10);
      ctx.stroke()
    })
    hieghtForLine (newTamp)
   }
   function hieghtForLine (newTamp){
   let ix = 1 + 3.2;
   let count;
      newTamp.forEach((agTamp)=>{
    let lines = document.createElement("div");
   let maxTemp = Math.max(...newTamp);
   let containerHeight = 200;
    lines.style.position = "absolute";
   let height = (agTamp / maxTemp) * containerHeight;
   lines.style.height = `${height}px`
   let width =20
   let gap = 27.2;
   lines.className = "lines";
    count = ix++
   lines.style.left = `${count*(gap + width)}px`
   lineboxing.append(lines)
      })
   }
   function timer (weatherData){
      let RiseTiming = weatherData.daily.sunrise;
      let RestTiming = weatherData.daily.sunset;
      let mainTimer1 = document.createElement("div");
      let mainTimer2 = document.createElement("div");
      let sunrise = document.createElement("div");
      let sunset = document.createElement("div");
      mainTimer1.className = "timer1";
      mainTimer2.className = "timer1";
      sunrise.className = "cuteBox"
       sunset.className = "cuteBox"
      timerCon.append(mainTimer1,mainTimer2);
      let date = new Date().toLocaleDateString("en-CA");
      for(let i = 0; i<RiseTiming.length; i++){
       let wow = RiseTiming[i]
      let xx = wow.toLocaleString()
      if(xx.startsWith(date)){
        let d = new Date (xx)
         let sunRiseTime = d.toLocaleTimeString([],{
            hour : "numeric",
            minute:"2-digit"
         })
         sunrise.innerHTML = `<span> sun rise : ${sunRiseTime}</span>`
         
      }
      let wow2 = RestTiming[i]
      let xx2 = wow2.toLocaleString()
      if(xx2.startsWith(date)){
        let d = new Date (xx2)
         let sunSetTime = d.toLocaleTimeString([],{
            hour : "numeric",
            minute:"2-digit"
         })
         sunset.innerHTML = `<span> sun set : ${sunSetTime}</span>`
         
      }
      
      }
      mainTimer1.append(sunrise)
       mainTimer2.append(sunset);
   }
   function formate (date){
      return date.toISOString().split("T")[0];
   }
   function monthInfo(monthData){
      let previousContainer = document.createElement("div");
      previousContainer.className = "xyz"
      previousContainer.innerHTML = "<span>previous month </span>"
      let mainBox = document.createElement("div");
      mainBox.className = "month-main"
      let monthMax = monthData.daily.temperature_2m_max;
      let monthMin = monthData.daily.temperature_2m_min;
      let time = monthData.daily.time;
      let code = monthData.daily.weathercode;
      for(let i = 0 ; i<time.length; i++){
    let newday = new Date (time[i]);
     let newdate = newday.toLocaleString('en-GB',{
      day : 'numeric',
      month : 'long'
     })
     let box = document.createElement("div");
     box.className = "boxer"
     let boxes = document.createElement("div");
     boxes.className = "monthBox"
     let date = document.createElement("div");
     date.className = "date";
     date.innerHTML = `<span>${newdate}</span>`
     let max = document.createElement("div");
     let maxminContainer = document.createElement("div");
     maxminContainer.className = "maxminContainer"
     max.className = "monthMax";
     max.innerHTML = `<span> max : ${monthMax[i]}</span>`
     let min = document.createElement("div");
     min.className = "monthMax";
     min.innerHTML = `<span>min : ${monthMin[i]}</span>`
     mainBox.append(box)
     box.append(date);
      box.append(boxes);
     box.append(maxminContainer);
      maxminContainer.append(max);
      maxminContainer.append(min);
     changeCalimate(boxes,null,code[i],1)
   }
    NewmothContainer.append(previousContainer)
   mothContainer.append(mainBox)
}
function daysConditions (monthData){
   let monthMax = monthData.daily.temperature_2m_max;
   let code = monthData.daily.weathercode
   let box1 = document.createElement("div");
   box1.className = "domBox";
   let box2 = document.createElement("div");
   box2.className = "domBox";
   let box3 = document.createElement("div");
   box3.className = "domBox";
   let box4 = document.createElement("div");
   box4.className = "domBox";
   fourMain.append(box1 ,box2,box3,box4);
   let couldcount =0;
   let hotcount = 0;
   let normalcount = 0;
   let rainycount = 0;
   let array = [];
   for(let i = 0; i<monthMax.length; i++){
      array.push({
         tamp : monthMax[i],
         codes : code[i]
      })
   }
   console.log(array);
   
    let fourCondition = array.forEach((t)=>{
      if(t.codes >= 51 && t.codes <=67){
       rainycount++
      if(box1) box1.innerHTML = `<span>rain's days = ${rainycount}</span>`;
      }
      // tamp
      if(t.tamp <= 20){
      couldcount++
     if(box2)  box2.innerHTML = `<span>cold days = ${couldcount}</span>`
      }
      else if(t.tamp <= 30){
      normalcount++
       if(box3)box3.innerHTML = `<span>pleasant days = ${normalcount}</span>`
      }
       else if(t.tamp >= 31){
       hotcount++
      if(box4)box4.innerHTML = `<span>hot days = ${hotcount}</span>`
      }
 box1.innerHTML = box1.innerHTML === "" ?`rain's days 0` : box1.innerHTML;
box2.innerHTML = box2.innerHTML === "" ? `cold days 0`: box2.innerHTML;
box3.innerHTML = box3.innerHTML === "" ? `pleasant days 0` : box3.innerHTML;
box4.innerHTML = box4.innerHTML === "" ? `hot days 0` : box4.innerHTML;
   
   })
}
   
   // console.log(`this is hieght : ${height}, this is width : ${width},
   //    this max = ${maxTamp} , min tamp = ${minTamp}
   //    gapX = ${gapX} range${range} new tamp arry ${newTamp}`);
