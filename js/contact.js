(function(){
  // Theme & Navigation toggle
  var rt = document.documentElement, nv = document.getElementById("nv");
  document.getElementById("th").onclick = function() {
    rt.dataset.theme = rt.dataset.theme === "dark" ? "light" : "dark";
  };
  document.getElementById("bg").onclick = function() {
    nv.classList.toggle("open");
  };
  nv.onclick = function() {
    nv.classList.remove("open");
  };
  document.getElementById("up").onclick = function() {
    scrollTo({top: 0, behavior: "smooth"});
  };
})();
