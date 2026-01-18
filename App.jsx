const { useState } = React;

function isPrime(n) {
	if (!Number.isInteger(n) || n < 2) return false;
	if (n % 2 === 0) return n === 2;
	const limit = Math.floor(Math.sqrt(n));
	for (let i = 3; i <= limit; i += 2) {
		if (n % i === 0) return false;
	}
	return true;
}

function factorial(n) {
	if (!Number.isInteger(n) || n < 0) return null;
	let result = 1;
	for (let i = 2; i <= n; i++) result *= i;
	return result;
}

function fibonacci(length) {
	if (!Number.isInteger(length) || length < 0) return null;
	if (length === 0) return [];
	if (length === 1) return [0];
	const seq = [0, 1];
	for (let i = 2; i < length; i++) seq.push(seq[i - 1] + seq[i - 2]);
	return seq;
}

function Section({ title, children }) {
	return (
		<section className="card">
			<h2 className="card-title">{title}</h2>
			{children}
		</section>
	);
}

function App() {
	const [primeInput, setPrimeInput] = useState(13);
	const [factorialInput, setFactorialInput] = useState(5);
	const [fibLength, setFibLength] = useState(10);

	const primeIsValid = Number.isFinite(primeInput) && primeInput >= 0;
	const primeResult = primeIsValid ? isPrime(primeInput) : null;

	const factorialIsValid = Number.isFinite(factorialInput) && factorialInput >= 0;
	const factorialResult = factorialIsValid ? factorial(factorialInput) : null;

	const fibIsValid = Number.isFinite(fibLength) && fibLength >= 0;
	const fibResult = fibIsValid ? fibonacci(fibLength) : null;

	return (
		<div className="app">
			<header className="header">
				<h1>React Math Checker</h1>
				<p className="subtitle">Prime, Factorial, and Fibonacci</p>
			</header>

			<div className="grid">
				<Section title="Prime Number Checker">
					<label className="label" htmlFor="prime">Enter a number</label>
					<input
						id="prime"
						className="input"
						type="number"
						min="0"
						value={primeInput}
						onChange={(e) => setPrimeInput(Number(e.target.value))}
						placeholder="e.g., 13"
					/>
					<div className="result">
						{primeIsValid ? (
							<span className={primeResult ? "ok" : "bad"}>
								{primeInput} is {primeResult ? "Prime" : "Not Prime"}
							</span>
						) : (
							<span className="bad">Enter a valid non-negative integer.</span>
						)}
					</div>
				</Section>

				<Section title="Factorial Calculator">
					<label className="label" htmlFor="factorial">Enter a number</label>
					<input
						id="factorial"
						className="input"
						type="number"
						min="0"
						value={factorialInput}
						onChange={(e) => setFactorialInput(Number(e.target.value))}
						placeholder="e.g., 5"
					/>
					<div className="result">
						{factorialIsValid ? (
							<span className="ok">
								{factorialInput}! = {factorialResult}
							</span>
						) : (
							<span className="bad">Enter a valid non-negative integer.</span>
						)}
					</div>
					<p className="hint">Note: Large inputs may exceed normal number precision.</p>
				</Section>

				<Section title="Fibonacci Sequence Generator">
					<label className="label" htmlFor="fibonacci">Enter length</label>
					<input
						id="fibonacci"
						className="input"
						type="number"
						min="0"
						value={fibLength}
						onChange={(e) => setFibLength(Number(e.target.value))}
						placeholder="e.g., 10"
					/>
					<div className="result">
						{fibIsValid ? (
							<span className="ok">
								[{(fibResult || []).join(", ")}] 
							</span>
						) : (
							<span className="bad">Enter a valid non-negative integer.</span>
						)}
					</div>
					<p className="hint">Sequence starts at 0, 1.</p>
				</Section>
			</div>

			<footer className="footer">Built with React 18</footer>
		</div>
	);
}

// Expose App globally for the entry script
window.App = App;
