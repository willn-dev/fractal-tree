var angleA = (PI/4);
var slider;


function setup(){
  createCanvas(400,400);
  slider = createSlider(0, TWO_PI, PI/4, 0.25);
}


function draw(){
  background(50);
  var len = 80;
  stroke(200);
  

  translate(width/2, height);  //set origin to bottom center

  branch(len);
}

function branch(len){
  line(0, 0, 0, -len);
  let angle = slider.value();

  translate(0, -len); //translate and draw new line at a 45º

  if(len >= 1){
    push();
    rotate(angle); 
    branch(len * (2/3));
    pop();

    push();
    rotate(-angle);
    branch( len *(2/3));
    pop();
  }
}