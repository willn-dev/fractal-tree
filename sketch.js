function setup(){
  createCanvas(400,400);
}


function draw(){
  background(50);
  var len = 80;
  stroke(200);
  
  //set origin to bottom center
  translate(width/2, height);

  branch(len);
}

function branch(len){
  line(0, 0, 0, -len);

  translate(0, -len);
  rotate(PI / 4);       //translate and draw new line at a 45degrees
  if(len >= 1){
    branch(len * (2/3));
  }
}