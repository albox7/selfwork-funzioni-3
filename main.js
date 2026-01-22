


function contaCifre(n) {

	// Converto il numero in stringa
	let stringa = n.toString();

	// Splitto la stringa e inserisco i caratteri in un array
	let caratteri_arr = stringa.split('');

	// Calcolo la lunghezza dell'array
	let totale_cifre = caratteri_arr.length;


	// Verifico le condizioni
	if (totale_cifre == 1) {
		console.log("1 cifra");
	} else if (totale_cifre == 2) {
		console.log("2 cifre");
	} else if (totale_cifre == 3) {
		console.log("3 cifre");
	} else if (totale_cifre == 4) {
		console.log("4 cifre");
	} else if (totale_cifre > 4) {
		console.log("Numero troppo grande");
	}
}

contaCifre(111);

