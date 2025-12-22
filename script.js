let colors = document.querySelectorAll(".parent div");

colors.forEach((e) => {
  e.addEventListener("click", () => {
    colors.forEach((element) => {
      element.style.cssText = ``;
    });

    let color = e.className;
    if (e.className === "yellow") {
      e.style.cssText = `background-color:${color} ; 
   width:50%;
  color: black ;`;
    } else {
      e.style.cssText = `background-color:${color} ; 
   width:50%;
  color: white ;`;
    }
  });
});
