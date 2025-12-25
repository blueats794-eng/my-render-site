function addNumbers() {
	var num1 = parseFloat(document.getElementById('num1').value);
	var num2 = parseFloat(document.getElementById('num2').value);
	var sum = num1 + num2;
	document.getElementById('result').innerHTML = '結果: ' + sum;
}

function convertHexToDecimal() {
	const selectElement = document.getElementById('numberSelect');
	const selectedValue = selectElement.value;
	const hexInput = document.getElementById('hexInput').value;
	const decimalOutput = parseInt(hexInput, selectedValue);
	if (isNaN(decimalOutput)) {
		document.getElementById('result').innerText = `エラー: 有効な${selectedValue}進数を入力してください。`;
	} else {
		document.getElementById('result').innerText = `10進数: ${decimalOutput}`;
	}
}
