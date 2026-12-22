function volume_sphere() {
    //Write your code here
	let radius=parseFloat(document.getElementById("radius").value);
	let volume=document.getElementById("voume");
	if(isNaN(radius)||radius<0){
		volume.value="NaN";
	}
	else{
		let result=(4/3)*Math.PI*Math.pow(radius,3);
		volume.value=result.toFixed(4);
	}
	return false;
  
} 

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
