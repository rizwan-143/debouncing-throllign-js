// function trackResize() {
//   return {
//     width: window.innerWidth,
//     height: window.innerHeight
//   }
// }

// window.addEventListener('resize', () => {
//   let resize = trackResize()
//   console.log(resize)
// })


let input = document.getElementById('input');
let userTyping = input.value;
function getData(){
    console.log("fetching data ...");
    
}

let handleCalling = (fn, d) => {
  let timer; // <-- outer scope me timer track karo
  return function () {
    let context = this, arg = arguments;
    clearTimeout(timer); // <-- purana timeout cancel
    timer = setTimeout(() => {
      fn.apply(context, arg);  // <-- sirf last wali call chalegi
    }, d);
  };
};

function getData() {
  console.log('Fetching data...', new Date().toLocaleTimeString());
}

let handleCallingApi = handleCalling(getData, 300);
