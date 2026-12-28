const fs = require('fs')
const file = fs.readdirSync('/input')[0]
const data = fs.readFileSync('/input/' + file)
fs.writeFileSync('/output/' + file.replace('.in', '.out'), data.map(c => (c | 32) >= 97 && (c | 32) <= 122 ? c ^ 32 : c))
