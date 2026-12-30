const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
context.beginPath();
context.moveTo(25, 150)
context.lineTo(50, 150)
context.strokeStyle = "#381b00";
context.lineWidth = 10;
context.lineJoin = "round";
context.lineTo(75, 100);
context.lineTo(425, 100);
context.lineTo(450, 150);
context.lineTo(475, 150);
context.lineTo(50, 150);
context.lineTo(75, 50);
context.lineTo(425, 50);
context.lineTo(450, 150);
context.lineTo(425, 200);
context.lineTo(75, 200);
context.lineTo(50, 150);
context.lineTo(75, 250);
context.lineTo(425, 250);
context.lineTo(450, 150);
context.moveTo(50, 150);
context.lineTo(25, 150);
context.lineTo(50, 150);
context.stroke();

const routes = [
    {
        points: [
            {x: }
        ]
    }
]