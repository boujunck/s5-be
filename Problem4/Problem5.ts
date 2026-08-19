function sum_to_n_a(n: number): number {
    let res = 0;
	let i = n;
    while (i > 0) {
        res += i;
        i--;
    }
    return res;
}

function sum_to_n_b(n: number): number {
	const arr: number[] = Array.from({ length: n }, (_, i) => i + 1);
    return arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}

function sum_to_n_c(n: number): number {
	return (n * (n+1)) / 2;
}