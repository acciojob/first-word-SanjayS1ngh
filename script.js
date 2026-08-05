function firstWord(s) {

	// your code here
	if(s=="")return "";
	s=s.trimStart();
	let i=s.indexOf(" ");
	return s.slice(0,i);
	
}

// Do not change the code below

// const s = prompt("Enter String:");
// alert(firstWord(s));
