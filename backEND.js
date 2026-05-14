$("#addHtmlt").html("<h1>New Element</h1>");

$(".hideDiv").hide();

$("section").remove();

$("#magicDiv").addClass("addClass").text("Lumos Maxima");

$("#rectangleBtn").on("click", function(){
  $(".box").stop(true);
  $(".box")
    .animate({
        left: "500px"
    }, 1000)
    .animate({
        top: "250px"
    }, 1000)
    .animate({
        left: "0px"
    }, 1000)
    .animate({
        top: "0px"
    }, 1000);
});

$("#triangleBtn").on( "click", function(){
  $(".box").stop(true);
  $(".box")
    .animate({
        left: "500px",
        top: "0px"
    }, 1000)
    .animate({
        left: "250px",
        top: "300px"
    }, 1000)
    .animate({
        left: "0px",
        top: "0px"
    }, 1000);
});

let isBig = false;
$("#scaleBtn").on("click", function(){
    $(".box").stop(true);
    if(!isBig){
      $(".box").animate({
          width: "400px",
          height: "400px",
          opacity: "1"
      }, 1200);
      isBig = true;
    }

    else{
      $(".box").animate({
        width: "100px",
        height: "100px",
        opacity: "0.7"
      }, 1200);
      isBig = false;
    }
});


let expanded = false;
$("#scaleBtn").on("click", function () {
  if (!expanded) {
    $(".box").animate({
      width: "400px",
      height: "400px",
      opacity: "1"
    }, 1000);
    expanded = true;

  } else {
    $(".box").animate({
      width: "100px",
      height: "100px",
      opacity: "0.7"
    }, 1000);
    expanded = false;
  }

});