const http = require('http')
const url = require('url')

const server = http.createServer((req, res) => {
	const parsedURL = url.parse(req.url, true)
	const queryParams = parsedURL.query
	let x = queryParams.x
	let y = queryParams.y

	let result = ''

	const isNat = str => /^[1-9]\d*$/.test(str)

	if (!isNat(x) || !isNat(y)) {
		result = 'NaN'
	} else {
		x = BigInt(x)
		y = BigInt(y)

		function gcd(x, y) {
			return y === 0n ? x : gcd(y, x % y)
		}

		const lcm = (x * y) / gcd(x, y)
		result = lcm.toString()
	}

	res.writeHead(200, { 'content-type': 'text/plain' })
	res.end(result)
})

const PORT = process.env.PORT
server.listen(PORT, () => {
	console.log('server running')
})
